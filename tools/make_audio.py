"""Make the narration for the listening version (listen/): one MP3 per page or spoken line, plus word timings.

Uses Kokoro, a free, open voice model that runs on an ordinary computer; no account or key is needed.

    pip install kokoro-onnx onnx soundfile num2words     (ffmpeg and node must be installed too)
    Download kokoro-v1.0.onnx and voices-v1.0.bin into one folder, from
    https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    python tools/make_audio.py <that folder> [story-id ...]

Only lines whose text (or voice) changed are made again, so it can be stopped and restarted.
"""
import hashlib, json, os, re, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
from difflib import SequenceMatcher
from pathlib import Path

import numpy as np
import onnx
import onnxruntime as ort
import soundfile as sf
from num2words import num2words
from kokoro_onnx.tokenizer import Tokenizer

ROOT = Path(__file__).resolve().parent.parent
LISTEN = ROOT / 'listen'
RATE = 24000
FRAME = 600  # samples per duration unit in Kokoro
DURATIONS = '/encoder/Clip_output_0'  # how many frames each sound lasts; not normally an output
SPEED = {'k': 0.85, 'g': 0.95}  # children's pages slowest; everything else 0.9

# Written one way, said another. Each entry replaces one whole word.
SAY = {
    'HMS': 'H.M.S.', 'A*': 'A-star', 'Amundsen–Scott': 'Amundsen Scott',
}
NAMES = dict(line.split(None, 1) for line in (ROOT / 'tools' / 'names.txt').read_text(encoding='utf8').splitlines()
             if line and line[0] != '#')  # names the voice would get wrong, with their sounds
MONTHS = set('January February March April May June July August September October November December'.split())
ROMAN = {'II': 2, 'III': 3, 'V': 5, 'VI': 6, 'VII': 7, 'VIII': 8, 'XIII': 13, 'XVI': 16}
FIRSTS = {'James', 'Charles', 'Elizabeth', 'Alexander'}  # the only names followed by a plain I


def number(n):
    return num2words(n).replace(' and ', ' ').replace(',', '')


def year(n):
    if n < 1000 or 2000 <= n < 2010 or n % 1000 == 0:
        return number(n) if n >= 1000 or n < 100 or n % 100 == 0 else number(n // 100) + ' ' + (('oh ' if n % 100 < 10 else '') + number(n % 100))
    return number(n // 100) + ' ' + ('hundred' if n % 100 == 0 else ('oh ' if n % 100 < 10 else '') + number(n % 100))


def speakable(words):
    """How to say each written word: dates, years, kings, acronyms. Returns one piece of text per word."""
    out = []
    for i, w in enumerate(words):
        before, core, after = re.match(r'^([^\w$]*)(.*?)([^\w*]*)$', w).groups()
        prev = re.sub(r'\W', '', words[i - 1]) if i else ''
        prev_open = i > 0 and not re.search(r'[,.;:!?]$', words[i - 1])
        nxt = re.sub(r'\W', '', words[i + 1]) if i + 1 < len(words) else ''
        poss = re.search(r"['’]s$", core)
        bare = core[:poss.start()] if poss else core
        say = None
        if bare in SAY:
            say = SAY[bare]
        elif re.fullmatch(r'\d{1,2}', bare) and prev in MONTHS and prev_open:
            say = num2words(int(bare), to='ordinal')
        elif re.fullmatch(r'\d{4}', bare):
            say = year(int(bare))
        elif re.fullmatch(r'\d{3}', bare) and (nxt == 'BC' or prev == 'AD'):
            say = year(int(bare))
        elif m := re.fullmatch(r'(\d{2,4})s', bare):
            n = int(m[1])
            say = 'two thousands' if n == 2000 else year(n) + 's' if n % 100 == 0 else re.sub('y$', 'ies', year(n))
        elif m := re.fullmatch(r'(\$?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?', bare):
            n = m[2].replace(',', '')
            say = number(float(n + m[3]) if m[3] else int(n)) + (' dollars' if m[1] else '')
        elif m := re.fullmatch(r'(\d+):(\d\d)', bare):
            say = number(int(m[1])) + ' ' + number(int(m[2]))
        elif m := re.fullmatch(r'(\d+)(-.+|[A-Z])', bare):
            say = number(int(m[1])) + (m[2] if m[2][0] == '-' else ' ' + m[2])
        elif m := re.fullmatch(r'([A-Z])-?(\d+)', bare):
            say = m[1] + ' ' + number(int(m[2]))
        elif bare in ROMAN and prev[:1].isupper() and prev_open:
            say = number(ROMAN[bare]) if prev in ('War', 'Apple', 'Saturn') else 'the ' + num2words(ROMAN[bare], to='ordinal')
        elif bare == 'I' and prev_open and prev in FIRSTS:
            say = 'the first'
        elif bare == 'I' and prev == 'War':
            say = 'one'
        out.append(w if say is None else before + say + ("'s" if poss else '') + after)
    return out


def load_book():
    js = ("global.window={};const fs=require('fs');"
          "for(const f of ['stories.js','listen/moments.js'])eval(fs.readFileSync(f,'utf8'));"
          "process.stdout.write(JSON.stringify({stories:window.STORIES,shelves:window.SHELVES,listen:window.LISTEN}))")
    return json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, check=True, capture_output=True, text=True).stdout)


def slug(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower().replace('&', 'and')).strip('-')


def lines(book):
    """Every spoken line, as (key, text)."""
    for name, text in book['listen']['ui'].items():
        yield f'ui/{name}', text
    for shelf in book['shelves']:
        yield f"ui/shelf-{slug(shelf['name'])}", shelf['name'] + '!'
        for chapter in shelf['chapters']:
            yield f'ui/chapter-{slug(chapter)}', chapter + '!'
    for s in book['stories']:
        yield f"{s['id']}/title", s['title']
        for i, text in enumerate(s['kids'], 1):
            yield f"{s['id']}/k{i}", text
        for i, text in enumerate(s['grown'], 1):
            yield f"{s['id']}/g{i}", ' '.join(text) if isinstance(text, list) else text
        for n, m in enumerate(book['listen']['moments'].get(s['id'], []), 1):
            for part in ('ask', 'done', 'wrong', 'right'):
                if part in m:
                    yield f"{s['id']}/m{n}-{part}", m[part]
            for j, c in enumerate(m.get('choices', []), 1):
                yield f"{s['id']}/m{n}-c{j}", c['say']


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
        options = ort.SessionOptions()
        options.intra_op_num_threads = options.inter_op_num_threads = 1  # one voice per core is fastest
        self.session = ort.InferenceSession(model.SerializeToString(), options, providers=['CPUExecutionProvider'])
        self.style = np.load(Path(folder) / 'voices-v1.0.bin')[name]
        self.tok = Tokenizer()
        self.lang = 'en-gb' if name.startswith('b') else 'en-us'

    def phonemes(self, text):
        # Say everything in one go, except names with their own spelling, which split the text.
        parts, run = [], []

        def flush():
            if run:
                parts.append(self.tok.phonemize(' '.join(run).replace('’', "'"), self.lang))
                run.clear()

        prev = ''
        for word in text.split():
            before, core, poss, after = re.match(r"^([^\w$]*)(.*?)((?:['’]s)?)([^\w*]*)$", word).groups()
            sound = 'hˈʌ' if core == 'He' and prev == 'Zheng' else NAMES.get(core.replace("'", '’'))
            prev = core
            if sound is None:
                run.append(word)
                continue
            flush()
            if poss:
                sound += 'ɪz' if sound[-1] in 'szʃʒ' else 's' if sound[-1] in 'ptkf' else 'z'
            parts.append(before + sound + after)
        flush()
        return ''.join(c for c in ' '.join(p.strip() for p in parts) if c in self.tok.vocab)

    def chunk(self, words, speed):
        """Say some whole sentences. Returns the sound, and (start, end) seconds for each word."""
        said = speakable(words)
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
            if cur and len(self.phonemes(' '.join(speakable(cur + sentence)))) > 330:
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


def speed_of(key):
    kind = re.search(r'/([kg])\d+$', key)
    return SPEED.get(kind[1], 0.9) if kind else 0.9


def make_group(folder, name, group, items):
    """Make one story's lines, and save its timings next to the sound: listen/audio/<group>/words.json."""
    global voice
    out = LISTEN / 'audio' / group
    out.mkdir(parents=True, exist_ok=True)
    words_file = out / 'words.json'
    old = json.loads(words_file.read_text(encoding='utf8')) if words_file.exists() else {}
    new, made = {}, 0
    for line, text in items:
        said = ' '.join(f'{w}/{NAMES[w]}' if w in NAMES else w for w in speakable(text.split()))
        speed = speed_of(f'{group}/{line}')
        sig = hashlib.sha1(f'{name}|{speed}|{said}'.encode()).hexdigest()[:10]
        mp3 = out / f'{line}.mp3'
        if old.get(line, {}).get('sig') == sig and mp3.exists():
            new[line] = old[line]
            continue
        voice = voice or Voice(folder, name)
        audio, times = voice.say(text, speed)
        with tempfile.NamedTemporaryFile(suffix='.wav') as wav:
            sf.write(wav.name, audio, RATE)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav.name, '-af', 'loudnorm=I=-18:TP=-2',
                            '-ar', str(RATE), '-ac', '1', '-b:a', '40k', str(mp3)], check=True)
        new[line] = {'sig': sig, 'words': times}
        made += 1
    for mp3 in out.glob('*.mp3'):
        if mp3.stem not in new:
            mp3.unlink()
    if new != old:
        body = ',\n'.join(f'{json.dumps(k)}: {json.dumps(v, separators=(",", ":"))}' for k, v in new.items())
        words_file.write_text('{\n' + body + '\n}\n', encoding='utf8')
    return f'{group}: {made} made, {len(new) - made} kept'


voice = None  # each worker process loads its own


def main():
    folder, only = sys.argv[1], set(sys.argv[2:])
    book = load_book()
    groups = {}
    for key, text in lines(book):
        group, line = key.split('/')
        if not only or group in only:
            groups.setdefault(group, []).append((line, text))
    with ProcessPoolExecutor(os.cpu_count()) as pool:
        jobs = [pool.submit(make_group, folder, book['listen']['voice'], g, items) for g, items in groups.items()]
        for job in jobs:
            print(job.result(), flush=True)


if __name__ == '__main__':
    main()
