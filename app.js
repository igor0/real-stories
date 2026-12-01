// Real Stories: a small book of true stories.
// Pages: contents (#/), a chapter (#/chapter/<slug>), a story (#/story/<id>).
(function () {
  'use strict';

  var stories = window.STORIES || [];
  var chapters = window.CHAPTERS || [];
  var storyPictures = window.STORY_IMAGES || {};
  var pagePictures = window.PAGE_IMAGES || {};
  var app = document.getElementById('app');

  var byId = {};
  stories.forEach(function (s) { byId[s.id] = s; });

  function slugify(text) {
    return String(text).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  var chapterList = chapters
    .map(function (name, i) {
      return { number: i + 1, name: name, slug: slugify(name), stories: stories.filter(function (s) { return s.chapter === name; }) };
    })
    .filter(function (c) { return c.stories.length > 0; });

  var chapterBySlug = {};
  var chapterByName = {};
  chapterList.forEach(function (c) { chapterBySlug[c.slug] = c; chapterByName[c.name] = c; });

  // Reading order across the whole book, for "next story".
  var bookOrder = [];
  chapterList.forEach(function (c) { bookOrder = bookOrder.concat(c.stories); });

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function storyLink(s) { return '#/story/' + encodeURIComponent(s.id); }
  function chapterLink(c) { return '#/chapter/' + c.slug; }

  function show(html, title) {
    app.innerHTML = html;
    document.title = title ? title + ' · Real Stories' : 'Real Stories';
    window.scrollTo(0, 0);
  }

  // ---------- Contents ----------
  function renderContents() {
    show(
      '<header class="book-title">' +
        '<h1>Real Stories</h1>' +
        '<p class="lede">' + stories.length + ' true stories from history and science.</p>' +
      '</header>' +
      '<ol class="toc">' +
        chapterList.map(function (c) {
          return '<li><a class="row-link" href="' + chapterLink(c) + '">' +
            '<span class="row-number">' + c.number + '</span>' +
            '<span class="row-main">' + esc(c.name) + '</span>' +
            '<span class="row-side">' + c.stories.length + '</span></a></li>';
        }).join('') +
      '</ol>'
    );
  }

  // ---------- Chapter ----------
  function renderChapter(c) {
    show(
      '<nav class="topbar"><a href="#/">← Contents</a></nav>' +
      '<header class="chapter-title">' +
        '<p class="kicker">Chapter ' + c.number + '</p>' +
        '<h1>' + esc(c.name) + '</h1>' +
      '</header>' +
      '<ol class="toc">' +
        c.stories.map(function (s) {
          return '<li><a class="row-link" href="' + storyLink(s) + '">' +
            '<span class="row-main">' + esc(s.title) + '</span>' +
            '<span class="row-side">' + esc(s.when) + '</span></a></li>';
        }).join('') +
      '</ol>',
      c.name
    );
  }

  // ---------- Story ----------
  function creditHtml(pic) {
    var who = [pic.credit, pic.license].filter(Boolean).join(', ');
    return esc(who || 'Wikimedia Commons') +
      (pic.sourceUrl ? ' (<a href="' + esc(pic.sourceUrl) + '" target="_blank" rel="noopener">source</a>)' : '');
  }

  function renderStory(s) {
    var c = chapterByName[s.chapter];
    var pos = bookOrder.indexOf(s);
    var next = bookOrder[pos + 1] || null;
    var kids = s.kids || [];
    var storyPic = (s.images && s.images[0]) || storyPictures[s.id] || null;

    // A picture for each children's page; without those, the story picture goes on page 1.
    var pagePics = kids.map(function (_, i) {
      var own = (pagePictures[s.id] || [])[i];
      return own || (i === 0 && !pagePictures[s.id] ? storyPic : null);
    });

    var credits = [];
    function addCredit(pic, label) { if (pic) credits.push('<li>' + label + ': ' + creditHtml(pic) + '</li>'); }

    var bookHtml = '';
    if (kids.length) {
      bookHtml =
        '<section class="kid-book" aria-label="Story pages">' +
          '<div class="kid-controls">' +
            '<button type="button" class="kid-turn" id="kidPrev" aria-label="Previous page">‹</button>' +
            '<span class="kid-count" id="kidCount"></span>' +
            '<button type="button" class="kid-turn" id="kidNext" aria-label="Next page">›</button>' +
          '</div>' +
          '<div class="kid-pages" id="kidPages">' +
            kids.map(function (line, i) {
              var p = pagePics[i];
              addCredit(p, 'Page ' + (i + 1));
              return '<div class="kid-page"' + (i ? ' hidden' : '') + '>' +
                '<div class="kid-picture">' +
                  (p ? '<img src="' + esc(p.thumbUrl || p.url) + '" alt="' + esc(p.description || '') + '"' + (i ? ' loading="lazy"' : '') + ' />' : '') +
                '</div>' +
                '<p class="kid-line">' + esc(line) + '</p>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</section>';
    } else if (storyPic) {
      addCredit(storyPic, 'Picture');
      bookHtml = '<div class="kid-picture solo"><img src="' + esc(storyPic.thumbUrl || storyPic.url) + '" alt="' + esc(storyPic.description || '') + '" /></div>';
    }

    var nextLink = next
      ? '<a class="next-story" href="' + storyLink(next) + '">Next story →</a>'
      : '<a class="next-story" href="#/">Contents</a>';

    show(
      '<nav class="topbar">' +
        '<a href="' + chapterLink(c) + '">← ' + esc(c.name) + '</a>' +
        nextLink +
      '</nav>' +
      '<header class="story-title">' +
        '<h1>' + esc(s.title) + '</h1>' +
        '<p class="when">' + esc(s.when) + '</p>' +
      '</header>' +
      bookHtml +
      '<article class="grown-up">' +
        (s.story || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '</article>' +
      (next
        ? '<a class="next-story-big" href="' + storyLink(next) + '"><span>Next story</span>' + esc(next.title) + ' →</a>'
        : '<a class="next-story-big" href="#/"><span>The end</span>Back to the contents</a>') +
      (credits.length
        ? '<details class="credits"><summary>Picture credits</summary><ul>' + credits.join('') + '</ul></details>'
        : ''),
      s.title
    );

    if (kids.length) setUpBook(kids.length);
  }

  function setUpBook(count) {
    var pagesEl = document.getElementById('kidPages');
    var pages = pagesEl.querySelectorAll('.kid-page');
    var prev = document.getElementById('kidPrev');
    var next = document.getElementById('kidNext');
    var counter = document.getElementById('kidCount');
    var current = 0;

    function go(i) {
      current = Math.max(0, Math.min(count - 1, i));
      for (var n = 0; n < pages.length; n++) pages[n].hidden = n !== current;
      counter.textContent = (current + 1) + ' / ' + count;
      prev.disabled = current === 0;
      next.disabled = current === count - 1;
    }

    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });

    // Tap the right two-thirds of the page to turn forward, the left third to go back.
    pagesEl.addEventListener('click', function (e) {
      var rect = pagesEl.getBoundingClientRect();
      go(e.clientX - rect.left > rect.width / 3 ? current + 1 : current - 1);
    });

    // Swipe on touch screens.
    var startX = null;
    pagesEl.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    pagesEl.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { go(dx < 0 ? current + 1 : current - 1); e.preventDefault(); }
      startX = null;
    });

    go(0);
  }

  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('kidPages')) return;
    if (e.key === 'ArrowRight') document.getElementById('kidNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('kidPrev').click();
  });

  // ---------- Routing ----------
  function route() {
    var hash = window.location.hash || '';
    var old = hash.match(/^#story=(.+)$/); // links from the first version of the site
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
