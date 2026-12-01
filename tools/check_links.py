#!/usr/bin/env python3
"""
Check every Wikipedia link and picture article in stories.js.

Run from the site folder:
  python3 tools/check_links.py

It reports:
  - source links whose Wikipedia article does not exist
  - imageArticles that don't exist, or whose article has no free lead picture
    (those stories will simply show no picture until you change the title)
"""

import json
import re
import sys
import urllib.parse
import urllib.request

API = "https://en.wikipedia.org/w/api.php"
HEADERS = {"User-Agent": "RealStoriesLinkCheck/1.0 (personal bedtime-story site)"}


def load_stories(path="stories.js"):
    text = open(path, encoding="utf-8").read()
    match = re.search(r"window\.STORIES\s*=\s*(\[.*\]);\s*$", text, re.S)
    if not match:
        sys.exit("Could not find window.STORIES in stories.js")
    return json.loads(match.group(1))


def query(titles):
    params = {
        "action": "query",
        "format": "json",
        "formatversion": "2",
        "redirects": "1",
        "prop": "pageimages",
        "piprop": "name",
        "pilicense": "free",
        "titles": "|".join(titles),
    }
    req = urllib.request.Request(f"{API}?{urllib.parse.urlencode(params)}", headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))["query"]


def check(titles):
    """Return {title: (exists, has_free_image, final_title)}."""
    results = {}
    titles = sorted(set(titles))
    for i in range(0, len(titles), 50):
        batch = titles[i:i + 50]
        q = query(batch)
        # Map requested title -> normalised -> redirected target
        forward = {}
        for step in q.get("normalized", []) + q.get("redirects", []):
            forward[step["from"]] = step["to"]
        pages = {p["title"]: p for p in q.get("pages", [])}
        for t in batch:
            final = t
            seen = set()
            while final in forward and final not in seen:
                seen.add(final)
                final = forward[final]
            page = pages.get(final, {})
            exists = bool(page) and not page.get("missing") and not page.get("invalid")
            results[t] = (exists, bool(page.get("pageimage")), final)
    return results


def title_from_url(url):
    return urllib.parse.unquote(url.split("/wiki/", 1)[1]).replace("_", " ")


def main():
    stories = load_stories()
    source_refs = []
    image_refs = []
    for s in stories:
        for src in s.get("sources", []):
            if src["url"].startswith("https://en.wikipedia.org/wiki/"):
                source_refs.append((s["id"], title_from_url(src["url"])))
        for t in s.get("imageArticles", []):
            image_refs.append((s["id"], t))

    results = check([t for _, t in source_refs] + [t for _, t in image_refs])

    problems = 0
    print("Source links:")
    for sid, t in source_refs:
        exists, _, _ = results[t]
        if not exists:
            problems += 1
            print(f"  MISSING  {sid}: {t}")

    print("\nPicture articles (first one with a free lead picture is used):")
    by_story = {}
    for sid, t in image_refs:
        by_story.setdefault(sid, []).append(t)
    no_picture = []
    for sid, titles in by_story.items():
        ok = False
        for t in titles:
            exists, has_img, _ = results[t]
            if not exists:
                problems += 1
                print(f"  MISSING  {sid}: {t}")
            elif has_img:
                ok = True
        if not ok:
            no_picture.append(sid)
    for sid in no_picture:
        print(f"  NO FREE PICTURE  {sid}: {', '.join(by_story[sid])}")

    print(f"\nChecked {len(results)} article titles. {problems} missing, {len(no_picture)} stories without a picture.")


if __name__ == "__main__":
    main()
