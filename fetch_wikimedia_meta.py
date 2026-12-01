#!/usr/bin/env python3
"""
Fetch verified Wikimedia Commons image URLs, thumbnail URLs, real pixel dimensions,
and license credits for stories in stories.js.

Usage:
  python3 fetch_wikimedia_meta.py "File:Snow-cholera-map-1.jpg" "File:Apollo_13_damaged_service_module.jpg"
"""

import json
import sys
import urllib.parse
import urllib.request

API_URL = "https://commons.wikimedia.org/w/api.php"
HEADERS = {"User-Agent": "RealStoriesReader/1.0 (https://github.com)"}


def fetch_file_info(file_title: str) -> dict:
    if not file_title.startswith("File:"):
        file_title = f"File:{file_title}"

    params = {
        "action": "query",
        "format": "json",
        "titles": file_title,
        "prop": "imageinfo",
        "iiprop": "url|size|extmetadata",
        "iiurlwidth": 640,
    }
    url = f"{API_URL}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    pages = data.get("query", {}).get("pages", {})
    for page in pages.values():
        info_list = page.get("imageinfo")
        if not info_list:
            return {"file": file_title, "error": "Not found"}
        info = info_list[0]
        meta = info.get("extmetadata", {})
        artist = meta.get("Artist", {}).get("value", "")
        license_name = meta.get("LicenseShortName", {}).get("value", "")
        return {
            "wikimediaFile": file_title,
            "url": info.get("url"),
            "thumbUrl": info.get("thumburl"),
            "width": info.get("width"),
            "height": info.get("height"),
            "credit": f"{artist} ({license_name})".strip(),
            "sourceUrl": info.get("descriptionurl"),
        }
    return {"file": file_title, "error": "No pages returned"}


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Pass one or more Wikimedia File: titles as arguments.")
        sys.exit(1)
    results = [fetch_file_info(arg) for arg in sys.argv[1:]]
    print(json.dumps(results, indent=2))
