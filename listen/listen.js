// The listening version: a child can use it alone. Every line is spoken, words light up as they are read,
// and tapping a word says it again. Text: ../stories.js. Extras: moments.js. Sound and word timings: audio/<story>/.
(function () {
  'use strict';

  var L = window.LISTEN, ART = window.ART, COVERS = window.COVERS;
  var app = document.getElementById('app');
  var byId = {};
  var STORIES = window.STORIES;
  STORIES.forEach(function (s) { byId[s.id] = s; });

  var ICON = {
    home: '<path d="M4 12L12 4.5 20 12M6.5 10.5V19h11v-8.5"/>', prev: '<path d="M14.5 5l-7 7 7 7"/>', next: '<path d="M9.5 5l7 7-7 7"/>',
    again: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9q2 3 0 6M18.500 6.500q4 5.500 0 11"/>', stop: '<path d="M8 6v12M16 6v12"/>',
    star: '<path fill="currentColor" d="M12 3.5l2.600 5.300 5.900.9-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800L3.500 9.700l5.900-.9z"/>',
    more: '<path d="M12 5v14M5 12h14"/>', less: '<path d="M5 12h14"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'; }
  function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function $(sel) { return app.querySelector(sel); }
  function on(sel, fn) { app.querySelectorAll(sel).forEach(function (el) { el.addEventListener('click', function () { fn(el); }); }); }

  // ---------- Sound ----------
  // One <audio> element for everything: iPadOS lets it keep playing by itself once a tap has started it.
  var player = new Audio();
  player.preload = 'auto';
  var clips = {}, turn = 0, frame = 0, now = null;

  function clip(key) {
    if (!clips[key]) {
      clips[key] = fetch('audio/' + key + '.mp3').then(function (r) {
        if (!r.ok) throw new Error(key + ': ' + r.status);
        return r.blob();
      }).then(function (b) { return URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); });
      clips[key].catch(function () { delete clips[key]; });
    }
    return clips[key];
  }

  function light(spans, i) {
    if (!spans || spans.lit === i) return;
    if (spans[spans.lit]) spans[spans.lit].classList.remove('lit');
    spans.lit = i;
    if (!spans[i]) return;
    spans[i].classList.add('lit');
    var box = spans[i].parentNode;
    if (box.scrollHeight > box.clientHeight + 4) box.scrollTop = spans[i].offsetTop - box.offsetTop - box.clientHeight / 2;
  }

  function hush() {
    turn++;
    cancelAnimationFrame(frame);
    player.pause();
    if (now) { light(now.spans, -1); now = null; }
  }

  // When each word of a line is spoken. One file per story.
  var timings = {};
  function wordTimes(key) {
    var group = key.split('/')[0], line = key.split('/')[1];
    if (!timings[group]) {
      timings[group] = fetch('audio/' + group + '/words.json').then(function (r) {
        if (!r.ok) throw new Error(group + ': ' + r.status);
        return r.json();
      });
      timings[group].catch(function () { delete timings[group]; });
    }
    return timings[group].then(function (t) { return t[line].words; });
  }

  // Very short words are timed tightly, so let them run on into the gap before the next one.
  function wordEnd(words, i) {
    var end = words[i][1] + 0.06, next = words[i + 1];
    return next ? Math.max(words[i][1], Math.min(next[0], words[i][1] + 0.2)) : end + 0.2;
  }

  // Say a line. only: just this word. then: called when it finishes by itself.
  function say(key, spans, then, only) {
    hush();
    var mine = turn;
    now = { spans: spans };
    if (only != null) light(spans, only);
    Promise.all([clip(key), wordTimes(key)]).then(function (got) {
      if (mine !== turn) return;
      var url = got[0], words = got[1];
      if (player.src !== url) player.src = url;
      var from = only == null ? 0 : Math.max(0, words[only][0] - 0.04), to = only == null ? Infinity : wordEnd(words, only);
      function finish() {
        if (mine !== turn) return;
        hush();
        if (then) then();
      }
      function tick() {
        if (mine !== turn) return;
        var t = player.currentTime;
        if (player.ended || t >= to) return finish();
        if (only == null && spans) {
          var i = -1;
          while (i + 1 < words.length && words[i + 1][0] <= t + 0.03) i++;
          light(spans, i);
        }
        frame = requestAnimationFrame(tick);
      }
      player.currentTime = from;
      return player.play().then(tick);
    }).catch(function () { if (mine === turn) { hush(); if (then) then(); } });
  }

  function wordsHtml(text) { return text.split(/\s+/).map(function (w, i) { return '<span data-w="' + i + '">' + esc(w) + '</span>'; }).join(' '); }

  // Put a line in the words box and read it out.
  function read(key, text, then) {
    var box = $('.words');
    box.innerHTML = wordsHtml(text);
    box.scrollTop = 0;
    var spans = Array.prototype.slice.call(box.children);
    spans.forEach(function (el, i) {
      el.addEventListener('click', function () { say(key, spans, showReplay, i); });
    });
    var again = $('.again');
    function start() { if (again) again.innerHTML = icon('stop') + 'Stop'; say(key, spans, function () { showReplay(); if (then) { var f = then; then = null; f(); } }); }
    function showReplay() { if (again) again.innerHTML = icon('again') + 'Again'; }
    if (again) again.onclick = function () { if (now) { hush(); showReplay(); } else start(); };
    start();
  }

  // ---------- Pictures ----------
  function picture(id, page) { return (window.PAGE_IMAGES[id] || [])[page - 1]; }
  function picUrl(id, page) {
    if (window.LOCAL_PICTURES) return window.LOCAL_PICTURES + id + '-' + page + '.jpg';
    var p = picture(id, page);
    return p ? p.thumbUrl || p.url : '';
  }
  function img(id, page, lazy) { return '<img src="' + esc(picUrl(id, page)) + '" alt="' + esc((picture(id, page) || {}).description) + '"' + (lazy ? ' loading="lazy"' : '') + ' draggable="false" />'; }
  // Wikimedia sometimes turns a picture down when many are asked for at once, so ask again a little later.
  function guardPictures() {
    app.querySelectorAll('img').forEach(function (el) {
      var waits = [1500, 4000, 10000];
      el.addEventListener('error', function () {
        if (!waits.length) { el.parentNode.classList.add('nopic'); el.remove(); return; }
        setTimeout(function () { if (el.isConnected) el.src = el.src; }, waits.shift());
      });
    });
  }

  function creditsHtml() {
    return '<details class="credits"><summary>Picture credits</summary><ul>' + story.kids.map(function (_, i) {
      var p = picture(story.id, i + 1);
      return p ? '<li>Picture ' + (i + 1) + ': ' + esc([p.credit, p.license].filter(Boolean).join(', ') || 'Wikimedia Commons') + ' (<a href="' + esc(p.sourceUrl) + '" target="_blank" rel="noopener">source</a>)</li>' : '';
    }).join('') + '</ul></details>';
  }

  // ---------- Finding a story: shelves, then chapters, then stories ----------
  function slug(text) { return text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var chapters = {}, shelfOf = {};
  STORIES.forEach(function (s) { (chapters[s.chapter] = chapters[s.chapter] || []).push(s); });
  var SHELVES = window.SHELVES.map(function (sh) { return { name: sh.name, chapters: sh.chapters.filter(function (c) { return chapters[c]; }) }; }).filter(function (sh) { return sh.chapters.length; });
  SHELVES.forEach(function (sh) { sh.chapters.forEach(function (c) { shelfOf[c] = sh; }); });
  function theme(shelf) { if (shelf) document.body.setAttribute('data-theme-name', slug(shelf.name)); else document.body.removeAttribute('data-theme-name'); }

  // Stories he has finished get a star. Kept on this iPad only.
  function done() { try { return JSON.parse(localStorage.getItem('finished') || '{}'); } catch (e) { return {}; } }
  function finish(id) { try { var d = done(); d[id] = 1; localStorage.setItem('finished', JSON.stringify(d)); } catch (e) { /* no stars, then */ } }

  function coverOf(id) { return COVERS.stories[id] || 1; }
  function pick(kind, name, cover, title, extra) {
    return '<button type="button" class="pick" data-kind="' + kind + '" data-name="' + esc(name) + '"' + (extra || '') + '><span class="photo">' + img(cover[0], cover[1], true) +
      (kind === 'story' && done()[name] ? '<span class="done" role="img" aria-label="Finished">' + icon('star') + '</span>' : '') + '</span><b>' + esc(title) + '</b></button>';
  }
  function storyPick(s) { return pick('story', s.id, [s.id, coverOf(s.id)], s.title, ' data-theme-name="' + slug(shelfOf[s.chapter].name) + '"'); }

  // line: what to say on arriving; back: where the arrow goes (none on the first page).
  function menu(title, line, picks, cls, back, foot) {
    app.innerHTML = '<div class="home"><header>' + (back != null ? '<button type="button" class="round up" aria-label="Back">' + icon('prev') + '</button>' : '') +
      '<button type="button" class="round hello" aria-label="Listen">' + icon('again') + '</button><h1>' + esc(title) + '</h1></header>' +
      '<div class="shelf ' + cls + '">' + picks + '</div>' + (foot || '') + '</div>';
    guardPictures();
    on('.up', function () { visit(back); });
    on('.hello', function () { say(line); });
    on('.pick', function (el) {
      var name = el.getAttribute('data-name'), kind = el.getAttribute('data-kind');
      visit(kind === 'story' ? name : kind + '/' + slug(name));
    });
  }

  // Every screen has an address, so the browser's Back button and swipe go to the screen before:
  // #shelf/science, #chapter/medicine, #<story-id>, #<story-id>/end. A story's page number is kept with it.
  function visit(where) {
    history.pushState(null, '', where ? '#' + where : location.pathname + location.search);
    show();
  }
  function bySlug(names, s) { return names.filter(function (n) { return slug(n) === s; })[0]; }
  function show() {
    var where = decodeURIComponent(location.hash.slice(1)), part = where.split('/'), name;
    hush();
    if (byId[part[0]]) return part[1] === 'end' ? ending(part[0]) : open(part[0], (history.state || {}).at);
    if (part[0] === 'shelf' && (name = bySlug(SHELVES.map(function (sh) { return sh.name; }), part[1]))) return shelf(name);
    if (part[0] === 'chapter' && (name = bySlug(Object.keys(chapters), part[1]))) return chapter(name);
    home();
  }

  function home() {
    theme(null);
    menu(L.ui.home, 'ui/home', SHELVES.map(function (sh) {
      return pick('shelf', sh.name, COVERS.shelves[sh.name] || [chapters[sh.chapters[0]][0].id, 1], sh.name, ' data-theme-name="' + slug(sh.name) + '"');
    }).join(''), 'four');
  }
  function shelf(name) {
    var sh = SHELVES.filter(function (x) { return x.name === name; })[0];
    theme(sh);
    menu(name, 'ui/shelf-' + slug(name), sh.chapters.map(function (c) {
      return pick('chapter', c, COVERS.chapters[c] || [chapters[c][0].id, 1], c);
    }).join(''), 'many' + (sh.chapters.length < 7 ? ' few' : ''), '');
    say('ui/shelf-' + slug(name));
  }
  function chapter(name) {
    theme(shelfOf[name]);
    menu(name, 'ui/chapter-' + slug(name), chapters[name].map(storyPick).join(''), 'many', 'shelf/' + slug(shelfOf[name].name));
    say('ui/chapter-' + slug(name));
  }

  // After a story: the ones it links to, and the next one in its chapter.
  function ending(id) {
    story = byId[id];
    finish(id);
    theme(shelfOf[story.chapter]);
    var cover = COVERS.chapters[story.chapter] || [chapters[story.chapter][0].id, 1];
    var here = chapters[story.chapter], at = here.indexOf(story), ids = [];
    function add(id) { if (ids.length < 3 && byId[id] && id !== story.id && ids.indexOf(id) < 0) ids.push(id); }
    (story.connectsTo || []).filter(function (id) { return byId[id]; }).slice(0, 2).forEach(add);
    here.slice(at + 1).concat(here.slice(0, at), STORIES).forEach(function (s) { add(s.id); });
    menu('The end! Another story?', 'ui/end', ids.map(function (id) { return storyPick(byId[id]); }).join(''), 'three', null,
      '<button type="button" class="pick mini" data-kind="chapter" data-name="' + esc(story.chapter) + '">' + icon('prev') + '<span class="photo">' + img(cover[0], cover[1]) + '</span><b>Back to ' + esc(story.chapter) + '</b></button>');
    say('ui/end');
  }

  // ---------- A story: its pages, with the moments slotted in ----------
  var story, steps, at;
  function open(id, from) {
    story = byId[id];
    steps = [{ kind: 'title' }];
    story.kids.forEach(function (_, i) {
      steps.push({ kind: 'page', n: i + 1 });
      (L.moments[id] || []).forEach(function (m, j) { if (m.after === i + 1) steps.push({ kind: 'moment', m: m, key: id + '/m' + (j + 1) }); });
    });
    theme(shelfOf[story.chapter]);
    go(Math.min(from || 0, steps.length - 1));
  }
  function go(i) {
    if (i < 0) return visit('chapter/' + slug(story.chapter));
    if (i >= steps.length) return visit(story.id + '/end');
    at = i;
    try { history.replaceState({ at: i }, '', '#' + story.id); } catch (e) { /* Safari refuses after very fast tapping; only the page number is lost */ }
    var s = steps[i];
    if (s.kind === 'moment') moment(s); else page(s);
    var after = steps[i + 1];
    if (after) {
      clip(after.kind === 'moment' ? after.key + '-ask' : story.id + '/k' + after.n);
      if (after.kind === 'page') new Image().src = picUrl(story.id, after.n);
      else (after.m.choices || []).forEach(function (c) { if (typeof ART[c.art] !== 'string') new Image().src = 'art/' + c.art + '.svg'; });
    }
  }

  function frameHtml(cls, stage, tools) {
    return '<div class="reader ' + cls + '"><div class="stage"><button type="button" class="round small home-button" aria-label="Back to the stories">' + icon('home') + '</button>' +
      '<div class="steps" aria-hidden="true">' + steps.map(function (s, i) { return '<i class="' + (s.kind === 'moment' ? 'star ' : '') + (i <= at ? 'on' : '') + '"></i>'; }).join('') + '</div>' + stage + '</div>' +
      '<div class="panel"><button type="button" class="round prev" aria-label="Back">' + icon('prev') + '</button><p class="words"></p>' +
      '<button type="button" class="round next" aria-label="Next">' + icon('next') + '</button>' +
      '<div class="tools"><button type="button" class="big again">' + icon('again') + 'Again</button>' + (tools || '') + '</div></div></div>';
  }
  function wire() {
    guardPictures();
    on('.home-button', function () { visit('chapter/' + slug(story.chapter)); });
    on('.prev', function () { go(at - 1); });
    on('.next', function () { go(at + 1); });
  }
  function ready() { var b = $('.next'); if (b) b.classList.add('ready'); }

  function page(s) {
    var title = s.kind === 'title', n = title ? coverOf(story.id) : s.n;
    app.innerHTML = frameHtml(title ? 'title' : '', img(story.id, n), title ? creditsHtml() : '<button type="button" class="big hot tell">' + icon('more') + 'Tell me more</button>');
    wire();
    var more = false;
    function short() { read(title ? story.id + '/title' : story.id + '/k' + n, title ? story.title : story.kids[n - 1], ready); }
    on('.tell', function (el) {
      more = !more;
      $('.reader').classList.toggle('more', more);
      el.innerHTML = more ? icon('less') + 'Short story' : icon('more') + 'Tell me more';
      if (more) read(story.id + '/g' + n, [].concat(story.grown[n - 1]).join(' '), ready); else short();
    });
    if (!title) clip(story.id + '/g' + n);
    short();
  }

  // ---------- Detective moments: guess, never a score ----------
  function moment(s) {
    var m = s.m;
    app.innerHTML = frameHtml('moment', '<h2>' + esc(m.title) + '</h2>' + MOMENTS[m.type].html(m));
    wire();
    MOMENTS[m.type].start(m, s.key);
    read(s.key + '-ask', m.ask);
  }
  function art(name) { return typeof ART[name] === 'string' ? ART[name] : '<img src="art/' + esc(name) + '.svg" alt="" draggable="false" />'; }
  function choicesHtml(m) {
    return '<div class="choices' + (m.choices.length === 6 ? ' six' : '') + '">' + m.choices.map(function (c, i) { return '<button type="button" class="choice" data-c="' + i + '">' + art(c.art) + esc(c.label) + '</button>'; }).join('') + '</div>';
  }
  var MOMENTS = {
    choose: {
      html: choicesHtml,
      start: function (m, key) {
        on('.choice', function (el) {
          var i = +el.getAttribute('data-c'), c = m.choices[i];
          el.classList.add(c.right ? 'yes' : 'tried');
          read(key + '-c' + (i + 1), c.say, c.right ? ready : null);
        });
      }
    },
    collect: {
      html: choicesHtml,
      start: function (m, key) {
        var left = m.choices.filter(function (c) { return c.right; }).length;
        on('.choice', function (el) {
          var i = +el.getAttribute('data-c'), c = m.choices[i];
          if (c.right && !el.classList.contains('yes')) left--;
          el.classList.add(c.right ? 'yes' : 'tried');
          read(key + '-c' + (i + 1), c.say, left ? null : function () { read(key + '-done', m.done, ready); });
        });
      }
    },
    // Tap them first to last.
    order: {
      html: choicesHtml,
      start: function (m, key) {
        var place = 1;
        on('.choice', function (el) {
          var i = +el.getAttribute('data-c'), c = m.choices[i];
          if (c.place < place) return read(key + '-c' + (i + 1), c.say);
          if (c.place > place) return read(key + '-wrong', m.wrong);
          place++;
          el.classList.add('yes');
          el.insertAdjacentHTML('beforeend', '<span class="place">' + c.place + '</span>');
          read(key + '-c' + (i + 1), c.say, place > m.choices.length ? function () { read(key + '-done', m.done, ready); } : null);
        });
      }
    },
    map: {
      html: function () { return ART.map(); },
      start: function (m, key) {
        function pick(el) {
          var right = +el.getAttribute('data-pump') === ART.badPump;
          el.classList.add(right ? 'yes' : 'no');
          read(key + (right ? '-right' : '-wrong'), right ? m.right : m.wrong, right ? ready : null);
        }
        on('.pump', pick);
        app.querySelectorAll('.pump').forEach(function (el) { el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(el); } }); });
      }
    },
    ship: {
      html: function () {
        return '<div class="sea"></div><div class="shiptools"><button type="button" class="big stone">' + ART.stone + 'Add a stone</button><button type="button" class="big cannon">' + ART.cannonOff + 'Take off a cannon</button><button type="button" class="big hot wind">' + ART.wind + 'Blow the wind!</button><button type="button" class="big reset">' + ART.restart + 'Start again</button></div>';
      },
      start: function (m, key) {
        var stones, cannons, sea = $('.sea'), busy = 0;
        sea.style.cssText = 'display:flex;flex:none;width:100%;justify-content:center';
        function draw() {
          clearTimeout(busy);
          sea.className = 'sea';
          sea.innerHTML = ART.ship(stones, cannons);
          $('.stone').disabled = stones >= 5;
          $('.cannon').disabled = cannons <= 0;
        }
        function reset() { stones = 1; cannons = 6; draw(); }
        on('.stone', function () { if (stones < 5) stones++; draw(); });
        on('.cannon', function () { if (cannons > 0) cannons--; draw(); });
        on('.reset', reset);
        on('.wind', function () {
          hush();
          draw();
          // Weight down low must win over weight up high. A toy rule, not real ship design.
          var up = stones - cannons + 3 >= 1;
          void sea.offsetWidth;
          sea.classList.add('blow', up ? 'hold' : 'tip');
          busy = setTimeout(function () { read(key + (up ? '-right' : '-wrong'), up ? m.right : m.wrong, up ? ready : null); }, 900);
        });
        reset();
        MOMENTS.stop = function () { clearTimeout(busy); };
      }
    }
  };
  // A story change while the wind is blowing must not speak over the next page.
  var realHush = hush;
  hush = function () { if (MOMENTS.stop) MOMENTS.stop(); realHush(); };

  document.addEventListener('keydown', function (e) {
    if (!$('.reader')) return;
    if (e.key === 'ArrowRight') go(at + 1);
    if (e.key === 'ArrowLeft') go(at - 1);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { hush(); var a = $('.again'); if (a) a.innerHTML = icon('again') + 'Again'; } });

  window.addEventListener('popstate', show);
  show();
})();
