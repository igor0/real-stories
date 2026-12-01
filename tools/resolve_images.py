#!/usr/bin/env python3
"""
Find one freely licensed picture per story and write images.js.

For each story without hand-picked `images`, try its `imageArticles` in order and take the
first Wikipedia article whose lead picture is freely licensed. Record the picture's address,
size, author and licence, so the site can show it as an ordinary image with a credit.

Run by the "Update pictures" GitHub Action whenever stories.js changes, or by hand:
  python3 tools/resolve_images.py
"""

import html
import json
import re
import sys
import time
import urllib.parse
import urllib.request

API = "https://en.wikipedia.org/w/api.php"
HEADERS = {"User-Agent": "RealStoriesPictures/1.0 (https://github.com/igor0/real-stories)"}
THUMB_WIDTH = 800


def api(params):
    params = {"format": "json", "formatversion": "2", **params}
    url = f"{API}?{urllib.parse.urlencode(params)}"
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=60) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as exc:  # retry politely on rate limits or hiccups
            if attempt == 3:
                raise
            print(f"  retrying after error: {exc}", file=sys.stderr)
            time.sleep(5 * (attempt + 1))


def chunks(items, n=50):
    for i in range(0, len(items), n):
        yield items[i:i + n]


def load_stories(path="stories.js"):
    text = open(path, encoding="utf-8").read()
    match = re.search(r"window\.STORIES\s*=\s*(\[.*\]);\s*$", text, re.S)
    if not match:
        sys.exit("Could not find window.STORIES in stories.js")
    return json.loads(match.group(1))


def lead_images(titles):
    """title -> free lead image file name (or None)."""
    found = {}
    for batch in chunks(sorted(set(titles))):
        q = api({
            "action": "query", "redirects": "1", "prop": "pageimages",
            "piprop": "name", "pilicense": "free", "titles": "|".join(batch),
        })["query"]
        forward = {s["from"]: s["to"] for s in q.get("normalized", []) + q.get("redirects", [])}
        pages = {p["title"]: p for p in q.get("pages", [])}
        for t in batch:
            final, seen = t, set()
            while final in forward and final not in seen:
                seen.add(final)
                final = forward[final]
            page = pages.get(final, {})
            found[t] = page.get("pageimage") if not page.get("missing") else None
            if page.get("missing"):
                print(f"  article not found: {t}", file=sys.stderr)
        time.sleep(1)
    return found


def strip_html(value):
    text = re.sub(r"<[^>]+>", "", value or "")
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def file_details(file_names):
    """file name -> picture details."""
    details = {}
    for batch in chunks(sorted(set(file_names))):
        q = api({
            "action": "query", "prop": "imageinfo",
            "iiprop": "url|size|extmetadata", "iiurlwidth": str(THUMB_WIDTH),
            "titles": "|".join("File:" + n for n in batch),
        })["query"]
        norm = {s["to"]: s["from"] for s in q.get("normalized", [])}
        for page in q.get("pages", []):
            info = (page.get("imageinfo") or [None])[0]
            if not info:
                continue
            requested = norm.get(page["title"], page["title"])
            name = requested.split(":", 1)[1]
            meta = info.get("extmetadata", {})
            artist = strip_html(meta.get("Artist", {}).get("value"))
            if len(artist) > 80:
                artist = artist[:77].rsplit(" ", 1)[0] + "…"
            details[name] = {
                "url": info["url"],
                "thumbUrl": info.get("thumburl") or info["url"],
                "width": info.get("width"),
                "height": info.get("height"),
                "credit": artist,
                "license": strip_html(meta.get("LicenseShortName", {}).get("value")),
                "sourceUrl": info.get("descriptionurl"),
                "description": strip_html(meta.get("ImageDescription", {}).get("value"))[:200],
            }
        time.sleep(1)
    return details


def main():
    stories = load_stories()
    wanted = [s for s in stories if not s.get("images") and s.get("imageArticles")]
    titles = [t for s in wanted for t in s["imageArticles"]]
    print(f"Looking up pictures for {len(wanted)} stories ({len(set(titles))} articles)")

    leads = lead_images(titles)
    choice = {}
    for s in wanted:
        for t in s["imageArticles"]:
            if leads.get(t):
                choice[s["id"]] = (t, leads[t])
                break

    details = file_details([f for _, f in choice.values()])
    result = {}
    for sid, (article, file_name) in choice.items():
        d = details.get(file_name)
        if d:
            result[sid] = {"article": article, "file": file_name, **d}

    missing = [s["id"] for s in wanted if s["id"] not in result]
    header = (
        "// Generated by tools/resolve_images.py (the \"Update pictures\" GitHub Action).\n"
        "// Do not edit by hand: change a story's imageArticles in stories.js instead.\n"
    )
    body = "window.STORY_IMAGES = " + json.dumps(result, indent=2, ensure_ascii=False, sort_keys=True) + ";\n"
    with open("images.js", "w", encoding="utf-8") as f:
        f.write(header + body)

    print(f"Pictures found for {len(result)} of {len(wanted)} stories.")
    if missing:
        print("No free picture for: " + ", ".join(missing))


if __name__ == "__main__":
    main()
