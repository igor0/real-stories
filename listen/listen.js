// The listening version: a child can use it alone. Every line is spoken, words light up as they are read,
// and tapping a word says it again. Text: ../stories.js. Extras: moments.js. Sound: audio/, timings.js.
(function () {
  'use strict';

  var L = window.LISTEN, T = window.TIMINGS, ART = window.ART;
  var app = document.getElementById('app');
  var byId = {};
  window.STORIES.forEach(function (s) { byId[s.id] = s; });

  var ICON = {
    home: '<path d="M4 12L12 4.5 20 12M6.5 10.5V19h11v-8.5"/>', prev: '<path d="M14.5 5l-7 7 7 7"/>', next: '<path d="M9.5 5l7 7-7 7"/>',
    again: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9q2 3 0 6M18.500 6.500q4 5.500 0 11"/>', stop: '<path d="M8 6v12M16 6v12"/>',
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

  // Very short words are timed tightly, so let them run on into the gap before the next one.
  function wordEnd(words, i) {
    var end = words[i][1] + 0.06, next = words[i + 1];
    return next ? Math.max(words[i][1], Math.min(next[0], words[i][1] + 0.2)) : end + 0.2;
  }

  // Say a line. only: just this word. then: called when it finishes by itself.
  function say(key, spans, then, only) {
    hush();
    var mine = turn, words = T[key].words;
    now = { spans: spans };
    if (only != null) light(spans, only);
    clip(key).then(function (url) {
      if (mine !== turn) return;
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
  function img(id, page) { return '<img src="' + esc(picUrl(id, page)) + '" alt="' + esc((picture(id, page) || {}).description) + '" draggable="false" />'; }
  function guardPictures() {
    app.querySelectorAll('img').forEach(function (el) { el.addEventListener('error', function () { el.parentNode.classList.add('nopic'); el.remove(); }); });
  }

  // ---------- Choosing a story ----------
  function pickHtml(entry) {
    return '<button type="button" class="pick" data-story="' + entry.id + '" data-story-theme="' + entry.theme + '"><span class="photo">' + img(entry.id, entry.cover) + '</span><b>' + esc(byId[entry.id].title) + '</b></button>';
  }
  function creditsHtml() {
    return '<details class="credits"><summary>For grown-ups: picture credits</summary><ul>' + L.stories.map(function (e) {
      return byId[e.id].kids.map(function (_, i) {
        var p = picture(e.id, i + 1);
        return p ? '<li>' + esc(byId[e.id].title) + ', picture ' + (i + 1) + ': ' + esc([p.credit, p.license].filter(Boolean).join(', ') || 'Wikimedia Commons') + ' (<a href="' + esc(p.sourceUrl) + '" target="_blank" rel="noopener">source</a>)</li>' : '';
      }).join('');
    }).join('') + '</ul></details>';
  }
  function choose(entries, line, title, credits) {
    document.body.removeAttribute('data-story-theme');
    app.innerHTML = '<div class="home"><header><button type="button" class="round hello" aria-label="Listen">' + icon('again') + '</button><h1>' + esc(title) + '</h1></header>' +
      '<div class="shelf' + (entries.length === 2 ? ' two' : '') + '">' + entries.map(pickHtml).join('') + '</div>' + (credits ? creditsHtml() : '') + '</div>';
    guardPictures();
    on('.hello', function () { say(line); });
    on('.pick', function (el) { open(el.getAttribute('data-story')); });
  }
  function home() { hush(); choose(L.stories, 'ui/home', L.ui.home, true); }

  // ---------- A story: its pages, with the moments slotted in ----------
  var entry, story, steps, at;
  function open(id) {
    entry = L.stories.filter(function (e) { return e.id === id; })[0];
    story = byId[id];
    steps = [{ kind: 'title' }];
    story.kids.forEach(function (_, i) {
      steps.push({ kind: 'page', n: i + 1 });
      entry.moments.forEach(function (m, j) { if (m.after === i + 1) steps.push({ kind: 'moment', m: m, key: id + '/m' + (j + 1) }); });
    });
    document.body.setAttribute('data-story-theme', entry.theme);
    go(0);
  }
  function go(i) {
    if (i < 0) return home();
    if (i >= steps.length) {
      hush();
      choose(L.stories.filter(function (e) { return e !== entry; }), 'ui/end', 'The end! Another story?', false);
      $('header').insertAdjacentHTML('afterbegin', '<button type="button" class="round go-home" aria-label="All stories">' + icon('home') + '</button>');
      on('.go-home', home);
      say('ui/end');
      return;
    }
    at = i;
    var s = steps[i];
    if (s.kind === 'moment') moment(s); else page(s);
    var after = steps[i + 1];
    if (after) {
      clip(after.kind === 'moment' ? after.key + '-ask' : story.id + '/k' + after.n);
      if (after.kind === 'page') new Image().src = picUrl(story.id, after.n);
    }
  }

  function frameHtml(cls, stage, tools) {
    return '<div class="reader ' + cls + '"><div class="stage"><button type="button" class="round small home-button" aria-label="All stories">' + icon('home') + '</button>' +
      '<div class="steps" aria-hidden="true">' + steps.map(function (s, i) { return '<i class="' + (s.kind === 'moment' ? 'star ' : '') + (i <= at ? 'on' : '') + '"></i>'; }).join('') + '</div>' + stage + '</div>' +
      '<div class="panel"><button type="button" class="round prev" aria-label="Back">' + icon('prev') + '</button><p class="words"></p>' +
      '<button type="button" class="round next" aria-label="Next">' + icon('next') + '</button>' +
      '<div class="tools"><button type="button" class="big again">' + icon('again') + 'Again</button>' + (tools || '') + '</div></div></div>';
  }
  function wire() {
    guardPictures();
    on('.home-button', home);
    on('.prev', function () { go(at - 1); });
    on('.next', function () { go(at + 1); });
  }
  function ready() { var b = $('.next'); if (b) b.classList.add('ready'); }

  function page(s) {
    var title = s.kind === 'title', n = title ? entry.cover : s.n;
    app.innerHTML = frameHtml(title ? 'title' : '', img(story.id, n), title ? '' : '<button type="button" class="big hot tell">' + icon('more') + 'Tell me more</button>');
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
  function choicesHtml(m) {
    return '<div class="choices">' + m.choices.map(function (c, i) { return '<button type="button" class="choice" data-c="' + i + '">' + ART[c.art] + esc(c.label) + '</button>'; }).join('') + '</div>';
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
        sea.style.cssText = 'display:flex;flex:0 1 auto;min-height:0;width:100%;justify-content:center';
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

  home();
})();
