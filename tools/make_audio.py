"""Make the narration for the listening version (listen/): one MP3 per page or spoken line, plus word timings.

Uses Kokoro, a free, open voice model that runs on an ordinary computer; no account or key is needed.

    pip install kokoro-onnx onnx soundfile     (ffmpeg and node must be installed too)
    Download kokoro-v1.0.onnx and voices-v1.0.bin into one folder, from
    https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    python tools/make_audio.py <that folder>

Only lines whose text (or voice) changed are made again.
"""
import hashlib, json, re, subprocess, sys, tempfile
from difflib import SequenceMatcher
from pathlib import Path

import numpy as np
import onnx
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx.tokenizer import Tokenizer

ROOT = Path(__file__).resolve().parent.parent
LISTEN = ROOT / 'listen'
RATE = 24000
FRAME = 600  # samples per duration unit in Kokoro
DURATIONS = '/encoder/Clip_output_0'  # how many frames each sound lasts; not normally an output
SPEED = {'k': 0.85, 'g': 0.95}  # children's pages slowest; everything else 0.9

# Written one way, said another. Each entry replaces one whole word.
SAY = {
    '1854': 'eighteen fifty-four', '1747': 'seventeen forty-seven', '1628': 'sixteen twenty-eight',
    '1956': 'nineteen fifty-six', '1961': 'nineteen sixty-one', '1620s': 'sixteen-twenties',
    '1930s': 'nineteen-thirties', '10': 'tenth', '24': 'twenty-fourth', '7': 'seventh',
    '1,300': 'thirteen hundred', '333': 'three hundred thirty-three', 'HMS': 'H.M.S.',
}


def load_book():
    js = ("global.window={};const fs=require('fs');"
          "for(const f of ['stories.js','listen/moments.js'])eval(fs.readFileSync(f,'utf8'));"
          "process.stdout.write(JSON.stringify({stories:window.STORIES,listen:window.LISTEN}))")
    return json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, check=True, capture_output=True, text=True).stdout)


def lines(book):
    """Every spoken line, as (key, text)."""
    by_id = {s['id']: s for s in book['stories']}
    for name, text in book['listen']['ui'].items():
        yield f'ui/{name}', text
    for entry in book['listen']['stories']:
        s = by_id[entry['id']]
        yield f"{s['id']}/title", s['title']
        for i, text in enumerate(s['kids'], 1):
            yield f"{s['id']}/k{i}", text
        for i, text in enumerate(s['grown'], 1):
            yield f"{s['id']}/g{i}", ' '.join(text) if isinstance(text, list) else text
        for n, m in enumerate(entry['moments'], 1):
            for part in ('ask', 'done', 'wrong', 'right'):
                if part in m:
                    yield f"{s['id']}/m{n}-{part}", m[part]
            for j, c in enumerate(m.get('choices', []), 1):
                yield f"{s['id']}/m{n}-c{j}", c['say']


def spoken(word):
    core = re.match(r'^(\W*)(.*?)(\W*)$', word)
    return core[1] + SAY[core[2]] + core[3] if core and core[2] in SAY else word


def fill_gaps(times):
    """A little word such as "a" can sound different alone, so it finds no match: it gets the gap between its neighbours."""
    for i, (start, end) in enumerate(times):
        if start == end and i + 1 < len(times):
            times[i] = [start, max(start, times[i + 1][0])]
    return times


class Voice:
    def __init__(self, folder, name):
        model = onnx.load(str(Path(folder) / 'kokoro-v1.0.onnx'))
        model.graph.output.append(onnx.helper.make_empty_tensor_value_info(DURATIONS))
        self.session = ort.InferenceSession(model.SerializeToString(), providers=['CPUExecutionProvider'])
        self.style = np.load(Path(folder) / 'voices-v1.0.bin')[name]
        self.tok = Tokenizer()
        self.lang = 'en-gb' if name.startswith('b') else 'en-us'

    def phonemes(self, text):
        text = text.replace('’', "'")
        ph = self.tok.phonemize(text, self.lang)
        return ''.join(c for c in ph if c in self.tok.vocab)

    def chunk(self, words, speed):
        """Say some whole sentences. Returns the sound, and (start, end) seconds for each word."""
        said = [spoken(w) for w in words]
        ph = self.phonemes(' '.join(said))
        ids = [self.tok.vocab[c] for c in ph]
        assert len(ids) <= 509, 'too long to say in one go'
        audio, dur = self.session.run(['audio', DURATIONS], {
            'tokens': np.array([[0, *ids, 0]], dtype=np.int64),
            'style': self.style[len(ids)].astype(np.float32).reshape(1, -1),
            'speed': np.array([speed], dtype=np.float32),
        })
        audio, dur = audio.reshape(-1), dur.reshape(-1)
        assert abs(dur.sum() * FRAME - len(audio)) <= FRAME * 2, 'sound lengths do not add up'
        ends = np.cumsum(dur) * FRAME / RATE
        # Match each written word to its stretch of sounds. The voice runs some words together
        # ("of the" becomes one), so compare against each word said alone instead of counting gaps.
        alone, owner = '', []
        for i, w in enumerate(said):
            p = self.phonemes(w).replace(' ', '')
            alone += p
            owner += [i] * len(p)
        flat = [(c, k) for k, c in enumerate(ph) if c != ' ']
        spans = {}
        for a, b, n in SequenceMatcher(None, alone, ''.join(c for c, _ in flat), autojunk=False).get_matching_blocks():
            for x in range(n):
                k = flat[b + x][1] + 1  # +1 for the silent token at the front
                lo, hi = spans.get(owner[a + x], (k, k))
                spans[owner[a + x]] = (min(lo, k), max(hi, k))
        times, t = [], 0.0
        for i in range(len(words)):
            if i in spans:
                lo, hi = spans[i]
                start, end = float(ends[lo - 1]), float(ends[hi])
            else:
                start = end = t  # filled in by fill_gaps
            times.append([max(start, t), max(end, t)])
            t = times[-1][1]
        return audio, times

    def say(self, text, speed):
        words = text.split()
        # Group whole sentences: longer stretches sound more natural, up to the model's limit.
        groups, cur = [], []
        for sentence in re.findall(r'.+?(?:[.!?]["”’]?(?=\s)|$)\s*', ' '.join(words)):
            sentence = sentence.split()
            if cur and len(self.phonemes(' '.join(spoken(w) for w in cur + sentence))) > 330:
                groups.append(cur)
                cur = []
            cur = cur + sentence
        groups.append(cur)
        assert sum(groups, []) == words
        parts, times, t = [], [], 0.0
        for g in groups:
            audio, spans = self.chunk(g, speed)
            times += [[round(a + t, 2), round(b + t, 2)] for a, b in spans]
            parts.append(audio)
            t += len(audio) / RATE
        return np.concatenate(parts), fill_gaps(times)


def main():
    book = load_book()
    name = book['listen']['voice']
    timings_file = LISTEN / 'timings.js'
    old = {}
    if timings_file.exists():
        old = json.loads(timings_file.read_text(encoding='utf8').split('window.TIMINGS = ', 1)[1].rstrip().rstrip(';'))
    voice, new = None, {}
    for key, text in lines(book):
        kind = re.search(r'/([kg])\d+$', key)
        speed = SPEED.get(kind[1], 0.9) if kind else 0.9
        said = ' '.join(spoken(w) for w in text.split())
        sig = hashlib.sha1(f'{name}|{speed}|{said}'.encode()).hexdigest()[:10]
        out = LISTEN / 'audio' / f'{key}.mp3'
        if old.get(key, {}).get('sig') == sig and out.exists():
            new[key] = old[key]
            continue
        voice = voice or Voice(sys.argv[1], name)
        print(key)
        audio, times = voice.say(text, speed)
        out.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(suffix='.wav') as wav:
            sf.write(wav.name, audio, RATE)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav.name, '-af', 'loudnorm=I=-18:TP=-2',
                            '-ar', str(RATE), '-ac', '1', '-b:a', '64k', str(out)], check=True)
        new[key] = {'sig': sig, 'words': times}
    for stale in set(old) - set(new):
        (LISTEN / 'audio' / f'{stale}.mp3').unlink(missing_ok=True)
    body = ',\n'.join(f'{json.dumps(k)}: {json.dumps(v, separators=(",", ":"))}' for k, v in new.items())
    timings_file.write_text('// Generated by tools/make_audio.py: when each word is spoken, in seconds. Do not edit by hand.\n'
                            'window.TIMINGS = {\n' + body + '\n};\n', encoding='utf8')


if __name__ == '__main__':
    main()
