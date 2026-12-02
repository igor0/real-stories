// Real Stories: a small book of true stories.
// Pages: contents (#/), a chapter (#/chapter/<slug>), a story (#/story/<id>).
(function () {
  'use strict';

  var stories = window.STORIES || [];
  var chapters = window.CHAPTERS || [];
  var storyPictures = window.STORY_IMAGES || {};
  var pagePictures = window.PAGE_IMAGES || {};
  var covers = window.COVERS || { chapters: {}, stories: {} };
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

  // Shelves group the chapters on the home page; without them, everything goes on one shelf.
  var shelves = window.SHELVES || [{ name: '', chapters: chapters }];

  var chapterBySlug = {};
  var chapterByName = {};
  chapterList.forEach(function (c) { chapterBySlug[c.slug] = c; chapterByName[c.name] = c; });

  var shelfList = shelves
    .map(function (shelf) {
      return {
        name: shelf.name,
        slug: slugify(shelf.name),
        chapters: shelf.chapters.map(function (name) { return chapterByName[name]; }).filter(Boolean),
      };
    })
    .filter(function (sh) { return sh.chapters.length > 0; });
  var shelfBySlug = {};
  shelfList.forEach(function (sh) {
    shelfBySlug[sh.slug] = sh;
    sh.chapters.forEach(function (c) { c.shelf = sh; });
  });

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function storyLink(s) { return '#/story/' + encodeURIComponent(s.id); }
  function chapterLink(c) { return '#/chapter/' + c.slug; }
  function shelfLink(sh) { return '#/shelf/' + sh.slug; }

  function show(html, title, wide) {
    app.className = 'page' + (wide ? ' wide' : '');
    app.innerHTML = html;
    document.title = title ? title + ' · Real Stories' : 'Real Stories';
    window.scrollTo(0, 0);
  }

  // ---------- Pictures for tiles ----------
  function storyPicture(s) { return (s.images && s.images[0]) || storyPictures[s.id] || null; }
  function pagePicture(id, page) { return (pagePictures[id] || [])[page - 1] || null; }
  // Tiles never show GIFs, which may be animated; story pages still can.
  function still(p) { return p && !/\.gif$/i.test(p.file || p.article || '') ? p : null; }
  function coverPicture(s) {
    var p = still(pagePicture(s.id, covers.stories[s.id] || 1));
    for (var i = 1; !p && i <= (pagePictures[s.id] || []).length; i++) p = still(pagePicture(s.id, i));
    return p || still(storyPicture(s));
  }
  function chapterCover(c) {
    var pick = covers.chapters[c.name];
    var p = pick && still(pagePicture(pick[0], pick[1]));
    for (var i = 0; !p && i < c.stories.length; i++) p = coverPicture(c.stories[i]);
    return p || null;
  }
  function shelfCover(sh) {
    var pick = (covers.shelves || {})[sh.name];
    return (pick && still(pagePicture(pick[0], pick[1]))) || chapterCover(sh.chapters[0]);
  }

  function tile(href, pic, title, note, extraClass) {
    return '<a class="tile' + (extraClass ? ' ' + extraClass : '') + '" href="' + href + '">' +
      '<span class="tile-picture">' +
        (pic ? '<img src="' + esc(pic.thumbUrl || pic.url) + '" alt="" loading="lazy" />' : '') +
      '</span>' +
      '<span class="tile-text"><span class="tile-title">' + esc(title) + '</span>' +
      (note ? '<span class="tile-note">' + esc(note) + '</span>' : '') + '</span>' +
    '</a>';
  }

  function shelfTile(sh) {
    var n = 0;
    sh.chapters.forEach(function (c) { n += c.stories.length; });
    return tile(shelfLink(sh), shelfCover(sh), sh.name, sh.chapters.length + ' chapters · ' + n + ' stories', 'tile-shelf');
  }

  // ---------- Contents ----------
  function renderContents() {
    show(
      '<header class="book-title">' +
        '<h1>Real Stories</h1>' +
        '<p class="lede">' + stories.length + ' true stories from history and science.</p>' +
      '</header>' +
      '<div class="tiles tiles-shelves">' + shelfList.map(shelfTile).join('') + '</div>',
      '', true
    );
  }

  // ---------- Shelf ----------
  function renderShelf(sh) {
    show(
      '<nav class="topbar"><a class="back" href="#/">← Home</a></nav>' +
      '<header class="chapter-title"><h1>' + esc(sh.name) + '</h1></header>' +
      '<div class="tiles">' +
        sh.chapters.map(function (c) {
          var n = c.stories.length;
          return tile(chapterLink(c), chapterCover(c), c.name, n + (n === 1 ? ' story' : ' stories'));
        }).join('') +
      '</div>',
      sh.name, true
    );
  }

  // ---------- Chapter ----------
  function renderChapter(c) {
    var back = c.shelf ? '<a class="back" href="' + shelfLink(c.shelf) + '">← ' + esc(c.shelf.name) + '</a>' : '<a class="back" href="#/">← Contents</a>';
    show(
      '<nav class="topbar">' + back + '</nav>' +
      '<header class="chapter-title">' +
        '<h1>' + esc(c.name) + '</h1>' +
      '</header>' +
      '<div class="tiles">' +
        c.stories.map(function (s) { return tile(storyLink(s), coverPicture(s), s.title, s.when); }).join('') +
      '</div>',
      c.name, true
    );
  }

  // ---------- Story ----------
  function creditHtml(pic) {
    var who = [pic.credit, pic.license].filter(Boolean).join(', ');
    return esc(who || 'Wikimedia Commons') +
      (pic.sourceUrl ? ' (<a href="' + esc(pic.sourceUrl) + '" target="_blank" rel="noopener">source</a>)' : '');
  }

  // Read-aloud mode shows the grown-up text under each picture; pictures mode shows only the children's lines.
  function getMode() { try { return localStorage.getItem('rs-mode') || 'read'; } catch (e) { return 'read'; } }
  function setMode(m) { try { localStorage.setItem('rs-mode', m); } catch (e) {} }

  function pictureHtml(p, eager) {
    if (!p) return '';
    var w = p.width || 4, h = p.height || 3;
    // Reserve the picture's space before it loads, so the text below doesn't jump.
    var box = 'width:min(100%, calc(22rem * ' + (w / h).toFixed(4) + '));aspect-ratio:' + w + ' / ' + h;
    return '<div class="sp-picture"><span class="kid-frame" style="' + box + '">' +
      '<img src="' + esc(p.thumbUrl || p.url) + '" data-big="' + esc(bigUrl(p)) + '" alt="' + esc(p.description || '') + '"' + (eager ? '' : ' loading="lazy"') + ' />' +
      '<span class="zoom-hint" aria-hidden="true">⤢</span></span></div>';
  }

  function renderStory(s) {
    var c = chapterByName[s.chapter];
    var pos = c.stories.indexOf(s);
    var next = c.stories[pos + 1] || null;
    var kids = s.kids || [];
    var grown = s.grown || [];
    var storyPic = storyPicture(s);

    // A picture for each children's page; without those, the story picture goes on page 1.
    var pagePics = kids.map(function (_, i) {
      var own = (pagePictures[s.id] || [])[i];
      return own || (i === 0 && !pagePictures[s.id] ? storyPic : null);
    });

    var credits = [];
    function addCredit(pic, label) { if (pic) credits.push('<li>' + label + ': ' + creditHtml(pic) + '</li>'); }

    var pagesHtml = kids.map(function (line, i) {
      var p = pagePics[i];
      addCredit(p, 'Picture ' + (i + 1));
      return '<section class="sp">' +
        pictureHtml(p, i < 2) +
        '<p class="sp-kid">' + esc(line) + '</p>' +
        (grown[i] ? '<div class="sp-grown">' + [].concat(grown[i]).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' : '') +
      '</section>';
    }).join('');

    // Stories not yet split per picture keep their grown-up story in one piece, after the pictures.
    var restHtml = grown.length ? '' :
      '<div class="sp-grown sp-whole">' + (s.story || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>';

    var endHtml = next
      ? '<div class="sp-end"><p class="sp-end-label">Next story</p>' + tile(storyLink(next), coverPicture(next), next.title, next.when, 'tile-big') + '</div>'
      : '<div class="sp-end"><p class="sp-end-label">The end of ' + esc(c.name) + '</p>' +
          tile(chapterLink(c), chapterCover(c), 'Back to ' + c.name, c.stories.length + ' stories', 'tile-big') + '</div>';

    var mode = getMode();
    show(
      '<a class="close" href="' + chapterLink(c) + '" aria-label="Close story">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></a>' +
      '<header class="story-title">' +
        '<h1>' + esc(s.title) + '</h1>' +
        '<p class="when">' + esc(s.when) + '</p>' +
        '<div class="mode-switch" role="group" aria-label="How to read">' +
          '<button type="button" data-mode="pictures">Pictures</button>' +
          '<button type="button" data-mode="read">Read aloud</button>' +
        '</div>' +
      '</header>' +
      '<div class="story-pages" id="storyPages">' + pagesHtml + restHtml + '</div>' +
      endHtml +
      (credits.length
        ? '<details class="credits"><summary>Picture credits</summary><ul>' + credits.join('') + '</ul></details>'
        : ''),
      s.title
    );
    app.classList.add('story-page');

    function applyMode(m) {
      app.classList.toggle('mode-pictures', m === 'pictures');
      app.querySelectorAll('.mode-switch button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === m)); });
    }
    applyMode(mode);
    app.querySelector('.mode-switch').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      setMode(b.dataset.mode);
      applyMode(b.dataset.mode);
    });
    document.getElementById('storyPages').addEventListener('click', function (e) {
      var img = e.target.closest('.sp-picture') && e.target.closest('.sp-picture').querySelector('img');
      if (img) openLightbox(img);
    });
  }

  function bigUrl(p) {
    var t = p.thumbUrl || p.url;
    if (/\/\d+px-/.test(t) && p.width > 960) return t.replace(/\/\d+px-/, '/' + (p.width >= 1920 ? 1920 : 1280) + 'px-');
    return t;
  }

  // ---------- Looking closely at a picture ----------
  var box = null;
  function openLightbox(img) {
    closeLightbox();
    box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="Close">×</button>' +
      '<div class="lightbox-scroll"><img alt="' + esc(img.alt) + '" /></div>' +
      '<p class="lightbox-hint">Tap the picture to zoom in</p>';
    var big = box.querySelector('img');
    big.src = img.src; // show the small copy at once, then swap in the big one
    var hi = new Image();
    hi.onload = function () { big.src = hi.src; };
    hi.src = img.getAttribute('data-big') || img.src;
    var scroller = box.querySelector('.lightbox-scroll');
    big.addEventListener('click', function (e) {
      e.stopPropagation();
      var r = big.getBoundingClientRect();
      var fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      box.classList.toggle('zoomed');
      box.querySelector('.lightbox-hint').textContent = box.classList.contains('zoomed') ? 'Drag to look around · tap to zoom out' : 'Tap the picture to zoom in';
      if (box.classList.contains('zoomed')) {
        scroller.scrollLeft = fx * big.offsetWidth - scroller.clientWidth / 2;
        scroller.scrollTop = fy * big.offsetHeight - scroller.clientHeight / 2;
      }
    });
    box.addEventListener('click', function (e) { if (e.target === box || e.target === scroller || e.target.classList.contains('lightbox-close')) closeLightbox(); });
    document.body.appendChild(box);
    document.body.classList.add('no-scroll');
  }
  function closeLightbox() {
    if (box) { box.remove(); box = null; document.body.classList.remove('no-scroll'); }
  }

  document.addEventListener('keydown', function (e) {
    if (box) { if (e.key === 'Escape') closeLightbox(); return; }
  });

  // ---------- Routing ----------
  function route() {
    closeLightbox();
    var hash = window.location.hash || '';
    var old = hash.match(/^#story=(.+)$/); // links from the first version of the site
    if (old) { window.location.replace('#/story/' + old[1]); return; }

    var m;
    if ((m = hash.match(/^#\/story\/(.+)$/)) && byId[decodeURIComponent(m[1])]) {
      renderStory(byId[decodeURIComponent(m[1])]);
    } else if ((m = hash.match(/^#\/shelf\/(.+)$/)) && shelfBySlug[m[1]]) {
      renderShelf(shelfBySlug[m[1]]);
    } else if ((m = hash.match(/^#\/chapter\/(.+)$/)) && chapterBySlug[m[1]]) {
      renderChapter(chapterBySlug[m[1]]);
    } else {
      renderContents();
    }
  }

  window.addEventListener('hashchange', route);
  route();
})();
