// The zoom viewer loads from a CDN. It is loaded lazily so the site still works if the CDN is unreachable
// (pictures then open full-size in a new tab instead).
const PHOTOSWIPE_BASE = 'https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/';
let PhotoSwipeLightbox = null;
import(`${PHOTOSWIPE_BASE}photoswipe-lightbox.esm.js`)
  .then((mod) => { PhotoSwipeLightbox = mod.default; initLightbox(); })
  .catch(() => { /* fall back to plain links */ });

const STORAGE_KEY = 'real_stories_told_v2';
const THEME_KEY = 'real_stories_theme_v1';
const FILTER_KEY = 'real_stories_filters_v1';
const IMAGE_CACHE_PREFIX = 'real_stories_img_v1:';
const IMAGE_CACHE_DAYS = 30;

const stories = Array.isArray(window.STORIES) ? window.STORIES : [];
const categoryOrder = Array.isArray(window.CATEGORY_ORDER) ? window.CATEGORY_ORDER : [];
const storyById = new Map(stories.map((s) => [s.id, s]));

const appEl = document.getElementById('app');
const categoryFilterEl = document.getElementById('categoryFilter');
const searchEl = document.getElementById('searchInput');
const untoldOnlyEl = document.getElementById('untoldOnly');
const resetViewBtn = document.getElementById('resetViewBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const progressCountEl = document.getElementById('progressCount');
const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const importFileInput = document.getElementById('importFileInput');

let lightbox = null;
let listScrollY = 0;
let renderToken = 0;

// ---------- Storage helpers (storage can be unavailable or cleared) ----------
function storageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function storageSet(key, value) {
  try { localStorage.setItem(key, value); } catch { /* ignore */ }
}

// ---------- Told progress ----------
function loadTold() {
  const raw = storageGet(STORAGE_KEY) ?? storageGet('real_stories_told_v1');
  if (raw) {
    try { return new Set(JSON.parse(raw)); } catch { /* fall through */ }
  }
  // First visit: start with the stories already told before the site existed.
  return new Set(stories.filter((s) => s.alreadyTold).map((s) => s.id));
}
let toldSet = loadTold();

function saveTold() {
  storageSet(STORAGE_KEY, JSON.stringify([...toldSet]));
}

function toggleTold(id) {
  if (toldSet.has(id)) toldSet.delete(id);
  else toldSet.add(id);
  saveTold();
  render({ keepScroll: true });
}

// ---------- Theme ----------
function isDarkNow() {
  const current = document.documentElement.getAttribute('data-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return current === 'dark' || (!current && prefersDark);
}
function updateThemeButton() {
  themeToggleBtn.textContent = isDarkNow() ? 'Light' : 'Dark';
}
function initTheme() {
  const saved = storageGet(THEME_KEY);
  if (saved === 'dark' || saved === 'light') document.documentElement.setAttribute('data-theme', saved);
  updateThemeButton();
}
themeToggleBtn.addEventListener('click', () => {
  const next = isDarkNow() ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  storageSet(THEME_KEY, next);
  updateThemeButton();
});

// ---------- Filters ----------
function populateCategories() {
  const present = new Set(stories.map((s) => s.category));
  const ordered = [...categoryOrder.filter((c) => present.has(c)), ...[...present].filter((c) => !categoryOrder.includes(c))];
  for (const cat of ordered) {
    const count = stories.filter((s) => s.category === cat).length;
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = `${cat} (${count})`;
    categoryFilterEl.appendChild(opt);
  }
}

function loadFilters() {
  try {
    const saved = JSON.parse(storageGet(FILTER_KEY) || '{}');
    if (saved.category && [...categoryFilterEl.options].some((o) => o.value === saved.category)) {
      categoryFilterEl.value = saved.category;
    }
    untoldOnlyEl.checked = Boolean(saved.untoldOnly);
  } catch { /* ignore */ }
}
function saveFilters() {
  storageSet(FILTER_KEY, JSON.stringify({ category: categoryFilterEl.value, untoldOnly: untoldOnlyEl.checked }));
}

function normalise(str) {
  return String(str ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function matchesFilters(s, { ignoreTold = false } = {}) {
  const cat = categoryFilterEl.value;
  if (cat !== 'ALL' && s.category !== cat) return false;
  if (!ignoreTold && untoldOnlyEl.checked && toldSet.has(s.id)) return false;
  const q = normalise(searchEl.value.trim());
  if (q) {
    const hay = normalise([s.title, s.category, ...(s.summary || []), ...(s.story || [])].join(' '));
    if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
  }
  return true;
}

function byPlaylist(a, b) {
  return (a.playlistOrder ?? 9999) - (b.playlistOrder ?? 9999);
}

function getFilteredStories() {
  return stories.filter((s) => matchesFilters(s)).sort(byPlaylist);
}

// Previous/Next follow the current filters, and keep working after the open story is marked as told.
function getNavList(currentId) {
  const list = stories.filter((s) => s.id === currentId || matchesFilters(s)).sort(byPlaylist);
  return list.some((s) => s.id === currentId) ? list : [...stories].sort(byPlaylist);
}

// ---------- Routing (hash = #story=<id>) ----------
function getHashStoryId() {
  const hash = window.location.hash || '';
  return hash.startsWith('#story=') ? decodeURIComponent(hash.slice('#story='.length)) : null;
}

// From the list: push, so the phone's Back button returns to the list.
function openStoryFromList(id) {
  listScrollY = window.scrollY;
  history.pushState({ fromList: true }, '', `#story=${encodeURIComponent(id)}`);
  render();
}

// Previous/Next: replace, so Back still returns to the list instead of stepping through stories.
function switchStory(id) {
  const fromList = Boolean(history.state && history.state.fromList);
  history.replaceState({ fromList }, '', `#story=${encodeURIComponent(id)}`);
  render();
}

// Connected story: push, so Back returns to the story you came from.
function openConnectedStory(id) {
  history.pushState({ fromList: false }, '', `#story=${encodeURIComponent(id)}`);
  render();
}

function closeStory() {
  if (!getHashStoryId()) return;
  if (history.state && history.state.fromList) {
    history.back(); // popstate re-renders the list
  } else {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    render();
  }
}

// popstate also fires for hash changes (typed URLs, Back/Forward), so one listener covers both.
window.addEventListener('popstate', () => render());

// ---------- HTML helpers ----------
function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function teaser(story) {
  const text = (story.summary && story.summary[0]) || (story.story && story.story[0]) || '';
  return text.length > 150 ? `${text.slice(0, 147).replace(/\s+\S*$/, '')}…` : text;
}

function updateProgressDisplay() {
  const toldCount = stories.filter((s) => toldSet.has(s.id)).length;
  progressCountEl.textContent = `${toldCount} of ${stories.length} told`;
}

// ---------- List ----------
function renderList({ keepScroll = false } = {}) {
  const filtered = getFilteredStories();

  if (filtered.length === 0) {
    appEl.innerHTML = `
      <div class="empty-state">
        <p>No stories match those filters.</p>
        <button type="button" id="clearFiltersEmpty" class="btn-primary">Show all stories</button>
      </div>`;
    document.getElementById('clearFiltersEmpty')?.addEventListener('click', resetFilters);
    return;
  }

  const cardsHtml = filtered.map((story) => {
    const isTold = toldSet.has(story.id);
    return `
      <article class="story-card ${isTold ? 'is-told' : ''}">
        <div class="story-card-top">
          <button type="button" class="story-title" data-open-id="${escapeHtml(story.id)}">
            <span class="order-tag">#${escapeHtml(story.playlistOrder)}</span> ${escapeHtml(story.title)}
          </button>
          <span class="badge ${isTold ? 'badge-told' : ''}">${isTold ? 'Told' : 'Untold'}</span>
        </div>
        <p class="card-teaser">${escapeHtml(teaser(story))}</p>
        <div class="card-bottom">
          <span class="badge">${escapeHtml(story.category)}</span>
          <button type="button" class="btn-small" data-toggle-id="${escapeHtml(story.id)}">
            ${isTold ? 'Mark untold' : 'Mark as told'}
          </button>
        </div>
      </article>`;
  }).join('');

  appEl.innerHTML = `<p class="list-count">${filtered.length} ${filtered.length === 1 ? 'story' : 'stories'}</p><div class="story-list">${cardsHtml}</div>`;

  appEl.querySelectorAll('[data-open-id]').forEach((btn) => {
    btn.addEventListener('click', () => openStoryFromList(btn.getAttribute('data-open-id')));
  });
  appEl.querySelectorAll('[data-toggle-id]').forEach((btn) => {
    btn.addEventListener('click', () => toggleTold(btn.getAttribute('data-toggle-id')));
  });

  if (!keepScroll) window.scrollTo({ top: listScrollY, behavior: 'auto' });
}

// ---------- Reader ----------
function figureHtml(img, index) {
  const credit = img.credit || img.sourceUrl
    ? `<div class="thumb-credit">${escapeHtml(img.credit || '')}
         ${img.sourceUrl ? `<a href="${escapeHtml(img.sourceUrl)}" target="_blank" rel="noopener noreferrer">Source</a>` : ''}
       </div>`
    : '';
  return `
    <div class="figure-card">
      <button type="button" class="thumb-btn" data-pswp-index="${index}"
        data-pswp-src="${escapeHtml(img.url)}"
        data-pswp-w="${escapeHtml(img.width || 1200)}"
        data-pswp-h="${escapeHtml(img.height || 800)}">
        <img src="${escapeHtml(img.thumbUrl || img.url)}" alt="${escapeHtml(img.alt || img.caption || '')}" loading="lazy" />
      </button>
      ${img.caption ? `<div class="thumb-caption">${escapeHtml(img.caption)}</div>` : ''}
      ${credit}
    </div>`;
}

function renderReader(story) {
  const token = ++renderToken;
  const isTold = toldSet.has(story.id);
  const navList = getNavList(story.id);
  const idx = navList.findIndex((s) => s.id === story.id);
  const prevStory = idx > 0 ? navList[idx - 1] : null;
  const nextStory = idx >= 0 && idx < navList.length - 1 ? navList[idx + 1] : null;

  const summaryItems = (story.summary || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('');
  const paragraphs = (story.story || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');

  const staticImages = story.images || [];
  const wantsWikiImages = (story.imageArticles || []).length > 0;
  const galleryHtml = staticImages.length || wantsWikiImages
    ? `
      <section class="meta-section" aria-label="Story pictures" id="picturesSection" ${staticImages.length ? '' : 'hidden'}>
        <h3>Pictures (tap to zoom)</h3>
        <div class="gallery-grid" id="pswp-gallery">${staticImages.map(figureHtml).join('')}</div>
      </section>`
    : '';

  const connected = (story.connectsTo || []).map((id) => storyById.get(id)).filter(Boolean);
  const connectsHtml = connected.length
    ? `
      <section class="meta-section" aria-label="Connected stories">
        <h3>Connects to</h3>
        <div class="connect-list">
          ${connected.map((c) => `<button type="button" class="connect-btn ${toldSet.has(c.id) ? 'is-told' : ''}" data-connect-id="${escapeHtml(c.id)}">${escapeHtml(c.title)}${toldSet.has(c.id) ? ' ✓' : ''} →</button>`).join('')}
        </div>
      </section>`
    : '';

  const sources = story.sources || [];
  const sourcesHtml = sources.length
    ? `
      <section class="meta-section" aria-label="Reference sources">
        <h3>Sources</h3>
        <ul class="sources-list">
          ${sources.map((src) => `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.label || src.url)}</a></li>`).join('')}
        </ul>
      </section>`
    : '';

  appEl.innerHTML = `
    <div class="reader-nav">
      <button type="button" id="backToListBtn">← All stories</button>
      <button type="button" class="${isTold ? '' : 'btn-primary'}" id="readerToggleToldBtn">
        ${isTold ? 'Marked as told ✓' : 'Mark as told'}
      </button>
    </div>

    <article class="reader-article">
      <span class="badge">${escapeHtml(story.category)}</span>
      <h2>${escapeHtml(story.title)}</h2>

      <details class="summary-box">
        <summary>Summary</summary>
        <ul>${summaryItems}</ul>
      </details>

      <div class="story-body">${paragraphs}</div>
      ${galleryHtml}
      ${connectsHtml}
      ${sourcesHtml}
    </article>

    <div class="reader-footer-nav">
      <button type="button" id="prevStoryBtn" ${prevStory ? '' : 'disabled'}>${prevStory ? '← Previous' : 'Start'}</button>
      <button type="button" id="nextStoryBtn" ${nextStory ? '' : 'disabled'}>${nextStory ? 'Next story →' : 'End'}</button>
    </div>`;

  document.getElementById('backToListBtn').addEventListener('click', closeStory);
  document.getElementById('readerToggleToldBtn').addEventListener('click', () => toggleTold(story.id));
  appEl.querySelectorAll('[data-connect-id]').forEach((btn) => {
    btn.addEventListener('click', () => openConnectedStory(btn.getAttribute('data-connect-id')));
  });
  if (prevStory) document.getElementById('prevStoryBtn').addEventListener('click', () => switchStory(prevStory.id));
  if (nextStory) document.getElementById('nextStoryBtn').addEventListener('click', () => switchStory(nextStory.id));

  initLightbox();

  if (wantsWikiImages) {
    loadWikiImages(story).then((wikiImages) => {
      if (token !== renderToken || wikiImages.length === 0) return; // user moved on, or nothing found
      const section = document.getElementById('picturesSection');
      const grid = document.getElementById('pswp-gallery');
      if (!section || !grid) return;
      const start = staticImages.length;
      grid.insertAdjacentHTML('beforeend', wikiImages.map((img, i) => figureHtml(img, start + i)).join(''));
      section.hidden = false;
      initLightbox();
    });
  }
}

// ---------- Pictures from Wikipedia (free Commons images only) ----------
function stripHtml(html) {
  const div = document.createElement('div');
  div.innerHTML = html || '';
  return (div.textContent || '').replace(/\s+/g, ' ').trim();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchWikiImage(title) {
  const cacheKey = IMAGE_CACHE_PREFIX + title;
  try {
    const cached = JSON.parse(storageGet(cacheKey) || 'null');
    if (cached && Date.now() - cached.savedAt < IMAGE_CACHE_DAYS * 86400000) return cached.image;
  } catch { /* ignore */ }

  let image = null;
  try {
    const summary = await fetchJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
    const original = summary.originalimage;
    // Only use freely licensed pictures hosted on Wikimedia Commons (skips non-free "fair use" files).
    if (original && original.source && original.source.includes('/wikipedia/commons/')) {
      const fileName = decodeURIComponent(original.source.split('/').pop());
      let thumbUrl = summary.thumbnail ? summary.thumbnail.source : original.source;
      if (original.width > 640) thumbUrl = thumbUrl.replace(/\/\d+px-/, '/640px-');

      let credit = '';
      try {
        const info = await fetchJson(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=${encodeURIComponent('File:' + fileName)}`);
        const page = Object.values(info.query?.pages || {})[0];
        const meta = page?.imageinfo?.[0]?.extmetadata || {};
        const artist = stripHtml(meta.Artist?.value);
        const license = stripHtml(meta.LicenseShortName?.value);
        credit = [artist, license].filter(Boolean).join(' · ');
      } catch { /* credit is optional; the Source link still points to the file page */ }

      image = {
        url: original.source,
        thumbUrl,
        width: original.width,
        height: original.height,
        alt: summary.description ? `${summary.title}: ${summary.description}` : summary.title,
        caption: `From Wikipedia: ${summary.title}`,
        credit,
        sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName.replace(/ /g, '_'))}`,
      };
    }
  } catch {
    return null; // offline or article missing: don't cache, try again next time
  }

  storageSet(cacheKey, JSON.stringify({ savedAt: Date.now(), image }));
  return image;
}

async function loadWikiImages(story) {
  // Use the first article in the list that has a free lead picture.
  for (const title of story.imageArticles || []) {
    const img = await fetchWikiImage(title);
    if (img) return [img];
  }
  return [];
}

function initLightbox() {
  if (lightbox) {
    lightbox.destroy();
    lightbox = null;
  }
  const buttons = [...document.querySelectorAll('#pswp-gallery .thumb-btn')];
  if (buttons.length === 0) return;

  if (!PhotoSwipeLightbox) {
    buttons.forEach((btn) => {
      btn.onclick = () => window.open(btn.getAttribute('data-pswp-src'), '_blank', 'noopener');
    });
    return;
  }

  const dataSource = buttons.map((btn) => ({
    src: btn.getAttribute('data-pswp-src'),
    w: Number(btn.getAttribute('data-pswp-w')) || 1200,
    h: Number(btn.getAttribute('data-pswp-h')) || 800,
    alt: btn.querySelector('img')?.alt || '',
  }));

  lightbox = new PhotoSwipeLightbox({
    dataSource,
    pswpModule: () => import(`${PHOTOSWIPE_BASE}photoswipe.esm.js`),
    pinchToClose: true,
    zoom: true,
    wheelToZoom: true,
  });
  lightbox.init();
  buttons.forEach((btn, index) => { btn.onclick = () => lightbox.loadAndOpen(index); });
}

// ---------- Render ----------
function render({ keepScroll = false } = {}) {
  updateProgressDisplay();
  const activeId = getHashStoryId();
  const story = activeId ? storyById.get(activeId) : null;
  if (story) {
    document.title = `${story.title} · Real Stories`;
    if (!keepScroll) window.scrollTo({ top: 0, behavior: 'auto' });
    renderReader(story);
    return;
  }
  document.title = 'Real Stories';
  renderList({ keepScroll });
}

function onFilterChange() {
  saveFilters();
  listScrollY = 0;
  if (getHashStoryId()) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  render();
}

function resetFilters() {
  categoryFilterEl.value = 'ALL';
  untoldOnlyEl.checked = false;
  searchEl.value = '';
  onFilterChange();
}

categoryFilterEl.addEventListener('change', onFilterChange);
untoldOnlyEl.addEventListener('change', onFilterChange);
resetViewBtn.addEventListener('click', resetFilters);
let searchTimer = null;
searchEl.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(onFilterChange, 150);
});

// ---------- Progress backup ----------
exportBtn.addEventListener('click', () => {
  const payload = { version: 2, exportedAt: new Date().toISOString(), toldIds: [...toldSet] };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `real-stories-progress-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

importBtn.addEventListener('click', () => importFileInput.click());

importFileInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const ids = Array.isArray(parsed) ? parsed : parsed.toldIds;
    if (!Array.isArray(ids)) throw new Error('Invalid format');
    const known = ids.map(String).filter((id) => storyById.has(id));
    toldSet = new Set(known);
    saveTold();
    render({ keepScroll: true });
    alert(`Imported ${known.length} told ${known.length === 1 ? 'story' : 'stories'}.`);
  } catch {
    alert('Could not read that progress file.');
  } finally {
    importFileInput.value = '';
  }
});

// ---------- Start ----------
initTheme();
populateCategories();
loadFilters();
if (getHashStoryId() && !history.state) history.replaceState({ fromList: false }, '', window.location.href);
render();
