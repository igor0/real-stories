# Real Stories

A phone-friendly reader of 191 true stories from history, science, and how things work, written to be retold at bedtime. Plain HTML, CSS and JavaScript, with no build step.

## Files
- `index.html`, `style.css`, `app.js`: the site.
- `stories.js`: all stories and the category order.
- `check_links.py`: checks that every Wikipedia link and picture article exists. Run `python3 check_links.py` after editing stories.
- `fetch_wikimedia_meta.py`: looks up exact details for a hand-picked Wikimedia Commons picture (see "Pictures" below).

## Deploy on GitHub Pages
1. Put these files in the root of a GitHub repository.
2. In **Settings → Pages**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, and save.

## How it works
- **Told marks** are saved in the browser. On a first visit, stories marked `alreadyTold` count as told. Use **Export progress** and **Import progress** at the bottom of the page to move them between devices.
- **Links**: each story has its own address (`#story=<id>`), so you can bookmark or share it, and the phone's Back button returns to the list where you left it.
- **Previous / Next** follow the current category, search and "Untold only" filter.
- **Connects to** links related stories. Connections are listed both ways in `stories.js`.

## Pictures
Each story lists `imageArticles`: English Wikipedia article titles. When a story opens, the site shows the lead picture of the first article that has a freely licensed (Wikimedia Commons) one, with the photographer and licence credit. Pictures are cached in the browser for 30 days.

- To change a picture, change the article title. To remove it, set `imageArticles` to `[]`.
- Stories centred on a modern person have no automatic picture, to avoid showing photos of real people.
- For a specific picture, add it to `images`. Hand-picked pictures are shown first. Get the exact URL, size and credit with `python3 fetch_wikimedia_meta.py "File:Name.jpg"`.

Wikipedia can change an article's lead picture at any time, so skim the pictures before telling a story.

## Story fields
| Field | Meaning |
| --- | --- |
| `id` | Stable identifier, used in links and saved progress. Don't rename it. |
| `title`, `category` | Shown in the list. Categories must match `CATEGORY_ORDER`. |
| `playlistOrder` | Order in the list. |
| `alreadyTold` | Optional. Counts as told on a first visit. |
| `connectsTo` | Ids of related stories. |
| `sources` | `{label, url}` reference links. |
| `imageArticles` | Wikipedia titles for the automatic picture. |
| `images` | Optional hand-picked pictures. |
| `summary` | Cue-card bullets. |
| `story` | The story paragraphs. |
