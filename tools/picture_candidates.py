#!/usr/bin/env python3
"""
Build contact sheets of candidate pictures for children's pages, for a person to review.

Input: tools/picture-queries.json
  { "story-id": [ {"line": "Page sentence", "queries": ["commons search words", "File:Exact.jpg", ...]}, ... ] }

For each page, it searches Wikimedia Commons (all freely licensed) with each query, keeps up to
SIX candidates, downloads small previews, and writes:
  candidates/<story-id>.jpg   one row per page, candidates numbered 1-6
  candidates/<story-id>.json  the file name and description behind each number

Run by the "Picture candidates" workflow on the picture-candidates branch.
"""

import io
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

from PIL import Image, ImageDraw, ImageFont

API = "https://commons.wikimedia.org/w/api.php"
HEADERS = {"User-Agent": "RealStoriesPictures/1.0 (https://github.com/igor0/real-stories)"}
PER_PAGE = 6
CELL_W, CELL_H, LABEL_H, ROW_HEAD = 300, 225, 26, 34
OK_MIME = {"image/jpeg", "image/png", "image/gif", "image/tiff", "image/webp", "image/svg+xml"}


def get(url, binary=False):
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=60) as resp:
                data = resp.read()
                return data if binary else json.loads(data.decode("utf-8"))
        except Exception as exc:
            if attempt == 3:
                print(f"  failed: {url[:120]} ({exc})", file=sys.stderr)
                return None
            time.sleep(4 * (attempt + 1))


def api(params):
    params = {"format": "json", "formatversion": "2", **params}
    return get(f"{API}?{urllib.parse.urlencode(params)}")


def strip_html(value):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", value or "")).strip()


def info_params():
    return {"prop": "imageinfo", "iiprop": "url|size|mime|extmetadata", "iiurlwidth": str(CELL_W * 2)}


def describe(page):
    info = (page.get("imageinfo") or [None])[0]
    if not info or info.get("mime") not in OK_MIME:
        return None
    meta = info.get("extmetadata", {})
    return {
        "file": page["title"].split(":", 1)[1],
        "thumb": info.get("thumburl") or info["url"],
        "width": info.get("width"),
        "height": info.get("height"),
        "description": strip_html(meta.get("ImageDescription", {}).get("value"))[:160],
        "license": strip_html(meta.get("LicenseShortName", {}).get("value")),
    }


def search(query, limit):
    if query.startswith("File:"):
        res = api({"action": "query", "titles": query, **info_params()})
    else:
        res = api({"action": "query", "generator": "search", "gsrsearch": query + " filetype:bitmap",
                   "gsrnamespace": "6", "gsrlimit": str(limit), **info_params()})
    pages = (res or {}).get("query", {}).get("pages", [])
    pages.sort(key=lambda p: p.get("index", 0))
    return [d for d in (describe(p) for p in pages) if d]


def candidates_for(queries):
    """Up to PER_PAGE candidates, taking turns between the queries so each one is represented."""
    lists, seen = [], set()
    for q in queries:
        found = []
        for d in search(q, 8):
            if d["file"] not in seen:
                seen.add(d["file"])
                d["query"] = q
                found.append(d)
        lists.append(found)
        time.sleep(0.5)
    out = []
    while len(out) < PER_PAGE and any(lists):
        for found in lists:
            if found and len(out) < PER_PAGE:
                out.append(found.pop(0))
    return out


def font(size):
    for path in ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/dejavu/DejaVuSans.ttf"):
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def sheet(story_id, pages):
    rows = len(pages)
    img = Image.new("RGB", (CELL_W * PER_PAGE, rows * (ROW_HEAD + CELL_H + LABEL_H)), "white")
    draw = ImageDraw.Draw(img)
    f_head, f_label = font(20), font(18)
    for r, page in enumerate(pages):
        y0 = r * (ROW_HEAD + CELL_H + LABEL_H)
        draw.rectangle([0, y0, img.width, y0 + ROW_HEAD], fill="#222")
        draw.text((8, y0 + 6), f"Page {r + 1}: {page['line']}"[:150], fill="white", font=f_head)
        for c, cand in enumerate(page["candidates"]):
            x0, y1 = c * CELL_W, y0 + ROW_HEAD
            data = get(cand["thumb"], binary=True)
            if data:
                try:
                    th = Image.open(io.BytesIO(data)).convert("RGB")
                    th.thumbnail((CELL_W - 6, CELL_H - 6))
                    img.paste(th, (x0 + (CELL_W - th.width) // 2, y1 + (CELL_H - th.height) // 2))
                except Exception:
                    pass
            draw.rectangle([x0, y1 + CELL_H, x0 + CELL_W, y1 + CELL_H + LABEL_H], fill="#eee")
            draw.text((x0 + 6, y1 + CELL_H + 3), f"{r + 1}.{c + 1}  {cand['file']}"[:30], fill="black", font=f_label)
            time.sleep(0.2)
    os.makedirs("candidates", exist_ok=True)
    img.save(f"candidates/{story_id}.jpg", quality=82)


def main():
    queries = json.load(open("tools/picture-queries.json", encoding="utf-8"))
    only = set(sys.argv[1:])
    for story_id, pages in queries.items():
        if only and story_id not in only:
            continue
        print(f"{story_id}: {len(pages)} pages")
        result = []
        for page in pages:
            result.append({"line": page["line"], "candidates": candidates_for(page["queries"])})
        sheet(story_id, result)
        with open(f"candidates/{story_id}.json", "w", encoding="utf-8") as f:
            json.dump(result, f, indent=2, ensure_ascii=False)


if __name__ == "__main__":
    main()
