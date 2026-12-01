// Real Stories: a small book of true stories.
// Pages: contents (#/), a chapter (#/chapter/<slug>), a story (#/story/<id>).
(function () {
  'use strict';

  var stories = window.STORIES || [];
  var chapters = window.CHAPTERS || [];
  var pictures = window.STORY_IMAGES || {};
  var pagePictures = window.PAGE_IMAGES || {};
  var app = document.getElementById('app');

  var byId = {};
  stories.forEach(function (s) { byId[s.id] = s; });

  function slugify(text) {
    return String(text).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  var chapterList = chapters
    .map(function (name, i) {
      return {
        number: i + 1,
        name: name,
        slug: slugify(name),
        stories: stories.filter(function (s) { return s.chapter === name; }),
      };
    })
    .filter(function (c) { return c.stories.length > 0; });

  var chapterBySlug = {};
  var chapterByName = {};
  chapterList.forEach(function (c) { chapterBySlug[c.slug] = c; chapterByName[c.name] = c; });

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function storyLink(s) { return '#/story/' + encodeURIComponent(s.id); }
  function chapterLink(c) { return '#/chapter/' + c.slug; }

  function pictureFor(story) {
    if (story.images && story.images.length) return story.images[0];
    return pictures[story.id] || null;
  }

  function show(html, title) {
    app.innerHTML = html;
    document.title = title ? title + ' · Real Stories' : 'Real Stories';
    window.scrollTo(0, 0);
  }

  // ---------- Contents ----------
  function renderContents() {
    var total = stories.length;
    var items = chapterList.map(function (c) {
      return '<li><a class="toc-link" href="' + chapterLink(c) + '">' +
        '<span class="toc-number">' + c.number + '</span>' +
        '<span class="toc-name">' + esc(c.name) + '</span>' +
        '<span class="toc-count">' + c.stories.length + '</span>' +
        '</a></li>';
    }).join('');

    show(
      '<header class="book-title">' +
        '<h1>Real Stories</h1>' +
        '<p class="lede">' + total + ' true stories from history and science. Each one comes in two parts: ' +
        'a few short pages for a young child, and the full story for the grown-up to tell.</p>' +
      '</header>' +
      '<h2 class="section-label">Contents</h2>' +
      '<ol class="toc">' + items + '</ol>'
    );
  }

  // ---------- Chapter ----------
  function renderChapter(c) {
    var items = c.stories.map(function (s) {
      return '<li><a class="story-link" href="' + storyLink(s) + '">' +
        '<span class="story-link-title">' + esc(s.title) + '</span>' +
        '<span class="story-link-when">' + esc(s.when) + '</span>' +
        '</a></li>';
    }).join('');
    var next = chapterList[c.number] || null;

    show(
      '<nav class="crumbs"><a href="#/">← Contents</a></nav>' +
      '<header class="chapter-title">' +
        '<p class="chapter-number">Chapter ' + c.number + '</p>' +
        '<h1>' + esc(c.name) + '</h1>' +
      '</header>' +
      '<ol class="story-list">' + items + '</ol>' +
      (next ? '<nav class="turn"><span></span><a href="' + chapterLink(next) + '">Chapter ' + next.number + ': ' + esc(next.name) + ' →</a></nav>' : ''),
      c.name
    );
  }

  // ---------- Story ----------
  function pictureCredit(pic) {
    var credit = [pic.credit, pic.license].filter(Boolean).join(' · ');
    return (credit ? 'Picture: ' + esc(credit) + '. ' : '') +
      (pic.sourceUrl ? '<a href="' + esc(pic.sourceUrl) + '" target="_blank" rel="noopener">Source</a>' : '');
  }

  function figure(pic, extraClass) {
    if (!pic) return '';
    var credit = [pic.credit, pic.license].filter(Boolean).join(' · ');
    return '<figure class="picture ' + (extraClass || '') + '">' +
      '<a href="' + esc(pic.url) + '" target="_blank" rel="noopener">' +
        '<img src="' + esc(pic.thumbUrl || pic.url) + '" alt="' + esc(pic.description || pic.caption || pic.article || '') + '" ' +
        (pic.width && pic.height ? 'width="' + esc(pic.width) + '" height="' + esc(pic.height) + '" ' : '') +
        'loading="lazy" decoding="async" />' +
      '</a>' +
      '<figcaption>' + (pic.caption ? esc(pic.caption) + ' ' : '') +
        (credit ? 'Picture: ' + esc(credit) + '. ' : '') +
        (pic.sourceUrl ? '<a href="' + esc(pic.sourceUrl) + '" target="_blank" rel="noopener">Source</a>' : '') +
      '</figcaption>' +
    '</figure>';
  }

  function renderStory(s) {
    var c = chapterByName[s.chapter];
    var idx = c.stories.indexOf(s);
    var prev = c.stories[idx - 1] || null;
    var next = c.stories[idx + 1] || null;
    var nextChapter = !next ? chapterList[c.number] || null : null;
    var pic = pictureFor(s);
    var kids = s.kids || [];

    // Each children's page gets its own picture; without those, the story picture goes on page 1.
    var pagePics = kids.map(function (_, i) {
      var own = (pagePictures[s.id] || [])[i];
      return own || (i === 0 && !pagePictures[s.id] ? pic : null);
    });

    var kidsHtml = '';
    if (kids.length) {
      kidsHtml =
        '<section class="kids" aria-label="Pages for children">' +
          '<div class="kid-book" id="kidBook">' +
            kids.map(function (line, i) {
              var p = pagePics[i];
              return '<div class="kid-page" data-page="' + i + '"' + (i ? ' hidden' : '') + '>' +
                (p ? '<img class="kid-picture" src="' + esc(p.thumbUrl || p.url) + '" alt="' + esc(p.description || '') + '"' +
                  (i ? ' loading="lazy"' : '') + ' />' : '') +
                '<p>' + esc(line) + '</p>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="kid-controls">' +
            '<button type="button" class="kid-turn" id="kidPrev" aria-label="Previous page">‹</button>' +
            '<span class="kid-count" id="kidCount">1 / ' + kids.length + '</span>' +
            '<button type="button" class="kid-turn" id="kidNext" aria-label="Next page">›</button>' +
          '</div>' +
          '<p class="kid-credit" id="kidCredit"></p>' +
        '</section>';
    }

    var related = (s.connectsTo || []).map(function (id) { return byId[id]; }).filter(Boolean);
    var relatedHtml = related.length
      ? '<section class="related"><h2 class="section-label">Related stories</h2><ul>' +
          related.map(function (r) { return '<li><a href="' + storyLink(r) + '">' + esc(r.title) + '</a></li>'; }).join('') +
        '</ul></section>'
      : '';

    var sources = s.sources || [];
    var sourcesHtml = sources.length
      ? '<details class="sources"><summary>Sources</summary><ul>' +
          sources.map(function (src) {
            return '<li><a href="' + esc(src.url) + '" target="_blank" rel="noopener">' + esc(src.label || src.url) + '</a></li>';
          }).join('') +
        '</ul></details>'
      : '';

    var turn = '<nav class="turn">' +
      (prev ? '<a href="' + storyLink(prev) + '">← ' + esc(prev.title) + '</a>' : '<a href="' + chapterLink(c) + '">← ' + esc(c.name) + '</a>') +
      (next ? '<a href="' + storyLink(next) + '">' + esc(next.title) + ' →</a>'
        : nextChapter ? '<a href="' + chapterLink(nextChapter) + '">Chapter ' + nextChapter.number + ' →</a>' : '<a href="#/">Contents</a>') +
      '</nav>';

    show(
      '<nav class="crumbs"><a href="' + chapterLink(c) + '">← Chapter ' + c.number + ': ' + esc(c.name) + '</a></nav>' +
      '<header class="story-title">' +
        '<h1>' + esc(s.title) + '</h1>' +
        '<p class="when">' + esc(s.when) + '</p>' +
      '</header>' +
      kidsHtml +
      '<section class="grown-up">' +
        (kids.length ? '<h2 class="section-label">For the grown-up</h2>' : figure(pic)) +
        (s.story || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '</section>' +
      relatedHtml +
      sourcesHtml +
      turn,
      s.title
    );

    if (kids.length) setUpKidBook(kids.length, pagePics);
  }

  function setUpKidBook(count, pagePics) {
    var book = document.getElementById('kidBook');
    var prev = document.getElementById('kidPrev');
    var next = document.getElementById('kidNext');
    var counter = document.getElementById('kidCount');
    var credit = document.getElementById('kidCredit');
    var pages = book.querySelectorAll('.kid-page');
    var current = 0;

    function go(i) {
      current = Math.max(0, Math.min(count - 1, i));
      pages.forEach(function (p, n) { p.hidden = n !== current; });
      counter.textContent = (current + 1) + ' / ' + count;
      prev.disabled = current === 0;
      next.disabled = current === count - 1;
      credit.innerHTML = pagePics[current] ? pictureCredit(pagePics[current]) : '';
    }

    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });
    // Tap the right side of the page to turn forward, the left side to turn back.
    book.addEventListener('click', function (e) {
      var rect = book.getBoundingClientRect();
      go(e.clientX - rect.left > rect.width / 3 ? current + 1 : current - 1);
    });
    // Swipe on touch screens.
    var startX = null;
    book.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    book.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { go(dx < 0 ? current + 1 : current - 1); e.preventDefault(); }
      startX = null;
    });
    go(0);
  }

  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('kidBook')) return;
    if (e.key === 'ArrowRight') document.getElementById('kidNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('kidPrev').click();
  });

  // ---------- Routing ----------
  function route() {
    var hash = window.location.hash || '';

    // Links from the earlier version of the site: #story=<id>
    var old = hash.match(/^#story=(.+)$/);
    if (old) { window.location.replace('#/story/' + old[1]); return; }

    var m;
    if ((m = hash.match(/^#\/story\/(.+)$/)) && byId[decodeURIComponent(m[1])]) {
      renderStory(byId[decodeURIComponent(m[1])]);
    } else if ((m = hash.match(/^#\/chapter\/(.+)$/)) && chapterBySlug[m[1]]) {
      renderChapter(chapterBySlug[m[1]]);
    } else {
      renderContents();
    }
  }

  window.addEventListener('hashchange', route);
  route();
})();
