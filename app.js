/* 2026 archive — small hand-built exhibits.
   Each one sketches a real flow from the product it belongs to.
   Nothing here talks to a server. */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); };

  /* ---------------- spine + progress ---------------- */
  var sections = [].slice.call(document.querySelectorAll('[data-ch], #hero, #end'));
  var ticks = {};
  [].forEach.call(document.querySelectorAll('[data-tick]'), function (t) { ticks[t.dataset.tick] = t; });
  var nowEl = document.querySelector('[data-now]');
  var barEl = document.querySelector('[data-progress]');

  function setActive(id, label) {
    Object.keys(ticks).forEach(function (k) { ticks[k].classList.toggle('is-on', k === id); });
    if (nowEl) nowEl.textContent = label;
  }

  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      if (el.id === 'hero') { setActive('hero', '00'); return; }
      if (el.id === 'end') { setActive('end', '05'); return; }
      setActive(el.id, el.dataset.ch);
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(function (s) { obs.observe(s); });

  window.addEventListener('scroll', function () {
    if (!barEl) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    barEl.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }, { passive: true });

  /* ---------------- exhibit 01: the order a student meets the course ---------------- */
  (function () {
    var btn = document.querySelector('[data-mad-run]');
    var list = document.querySelector('[data-mad-steps]');
    var note = document.querySelector('[data-mad-note]');
    if (!btn || !list) return;

    var steps = [
      ['How to use this portal', 'the guide comes first, before any lesson'],
      ['Practice quiz', 'unmarked, so a wrong answer costs nothing'],
      ['CET 109 · Lesson 1', 'the first real lesson opens']
    ];
    var open = false, busy = false;

    function clear() {
      list.innerHTML = '';
      note.textContent = 'The module is open. Nothing has been opened yet.';
      btn.textContent = 'Open the module';
      open = false;
    }

    btn.addEventListener('click', async function () {
      if (busy) return;
      if (open) { clear(); return; }
      busy = true;
      open = true;
      btn.textContent = 'Close the module';
      note.textContent = 'A student opens the course for the first time.';
      for (var i = 0; i < steps.length; i++) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="tick">✓</span><span><strong>' + steps[i][0] +
          '</strong><em>' + steps[i][1] + '</em></span>';
        list.appendChild(li);
        await wait(40);
        li.classList.add('in');
        await wait(620);
      }
      note.textContent = 'Three steps before the first lesson. The guide is not optional, and the quiz does not count.';
      busy = false;
    });
  })();

  /* ---------------- exhibit 02: the checklist ---------------- */
  (function () {
    var btn = document.querySelector('[data-ta-run]');
    var list = document.querySelector('[data-ta-list]');
    if (!btn || !list) return;

    var items = [
      ['CSD registration number', 'statutory'],
      ['CIDB grade 7CE', 'statutory'],
      ['B-BBEE level 1 affidavit', 'statutory'],
      ['SBD 4 declaration of interest', 'form'],
      ['SBD 6.1 preference claim', 'form'],
      ['SARS tax compliance PIN', 'statutory'],
      ['COIDA letter of good standing', 'statutory'],
      ['80/20 points system, 20 for price', 'scoring']
    ];
    var done = false, busy = false;

    btn.addEventListener('click', async function () {
      if (busy) return;
      if (done) { list.innerHTML = ''; btn.textContent = 'Analyse the document'; done = false; return; }
      busy = true;
      btn.textContent = 'Reading';
      for (var i = 0; i < items.length; i++) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="tick">✓</span><span>' + items[i][0] +
          '</span><span class="src">' + items[i][1] + '</span>';
        list.appendChild(li);
        await wait(30);
        li.classList.add('in');
        await wait(210);
      }
      btn.textContent = 'Clear';
      done = true;
      busy = false;
    });
  })();

  /* ---------------- exhibit 03: search ---------------- */
  (function () {
    var input = document.querySelector('[data-idr-input]');
    var list = document.querySelector('[data-idr-list]');
    var reader = document.querySelector('[data-idr-reader]');
    if (!input || !list) return;

    var docs = [
      { t: 'Access to Information Act', k: 'act', d: 'The right of access to information held by public bodies.' },
      { t: 'Data Protection Act', k: 'act', d: 'How personal data may be collected, held and shared.' },
      { t: 'Road Traffic Regulations', k: 'regulations', d: 'Rules of the road, licensing and vehicle standards.' },
      { t: 'VAT Amendment (No. 2) 2025', k: 'amendment', d: 'A change to the value added tax rate and its schedules.' },
      { t: 'Customs and Excise Tariffs Order', k: 'order', d: 'Duty lines for goods crossing the border.' },
      { t: 'Appropriation Act', k: 'act', d: 'What each vote was given to spend in the year.' },
      { t: 'Paris Agreement', k: 'agreement', d: 'The climate agreement Malawi is party to.' }
    ];

    function render(q) {
      var query = (q || '').trim().toLowerCase();
      var hits = docs.filter(function (d) {
        return !query || (d.t + ' ' + d.d + ' ' + d.k).toLowerCase().indexOf(query) > -1;
      });
      list.innerHTML = '';
      if (!hits.length) {
        var e = document.createElement('li');
        e.className = 'empty';
        e.textContent = 'Nothing in the repository matches that.';
        list.appendChild(e);
        return;
      }
      hits.forEach(function (d) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = d.t + '<span>' + d.k + '</span>';
        b.addEventListener('click', function () { openDoc(d); });
        li.appendChild(b);
        list.appendChild(li);
      });
    }

    function openDoc(d) {
      reader.hidden = false;
      reader.innerHTML = '<p class="r-meta">' + d.k + ' · full text held in the repository</p>' +
        '<h3>' + d.t + '</h3>' +
        '<p>' + d.d + '</p>' +
        '<p class="r-foot">Opens with its sections, the gazette it came from, and a download carrying the commission’s mark.</p>';
    }

    input.addEventListener('input', function () { render(input.value); reader.hidden = true; });
    render('');
  })();

  /* ---------------- exhibit 04: consent ---------------- */
  (function () {
    var state = { record: false, share: false };
    var note = document.querySelector('[data-pam-note]');
    var btn = document.querySelector('[data-pam-run]');
    var switches = [].slice.call(document.querySelectorAll('[data-pam]'));
    if (!btn || !switches.length) return;

    function paint() {
      switches.forEach(function (s) {
        s.setAttribute('aria-pressed', state[s.dataset.pam] ? 'true' : 'false');
      });
      btn.disabled = !state.record;
      if (!state.record) {
        note.textContent = 'Nothing is recording. Ask before you press anything.';
        btn.textContent = 'Record the story';
      } else if (!state.share) {
        note.textContent = 'Recording allowed. The story stays on this device: sharing is still shut.';
        btn.textContent = 'Record the story';
      } else {
        note.textContent = 'Recording allowed, sharing allowed. The storyteller can still take the story back.';
        btn.textContent = 'Record the story';
      }
    }

    switches.forEach(function (s) {
      s.addEventListener('click', function () {
        state[s.dataset.pam] = !state[s.dataset.pam];
        if (!state.record) state.share = false;
        paint();
      });
    });
    paint();
  })();

  /* ---------------- exhibit 05: the flow ---------------- */
  (function () {
    var btn = document.querySelector('[data-pr-next]');
    var steps = [].slice.call(document.querySelectorAll('[data-pr-flow] li'));
    if (!btn || !steps.length) return;

    var labels = ['Send the request', 'Ask for a quote', 'Approve the price', 'Record the return', 'Start again'];
    var i = 0;

    function paint() {
      steps.forEach(function (s, n) { s.classList.toggle('is-on', n <= i - 1); });
      btn.textContent = labels[Math.min(i, labels.length - 1)];
    }

    btn.addEventListener('click', function () {
      if (i >= steps.length) { i = 0; paint(); return; }
      i++;
      paint();
    });
    paint();
  })();

  /* ---------------- the plates develop into colour ---------------- */
  (function () {
    var figs = [].slice.call(document.querySelectorAll('[data-develop]'));
    if (!figs.length) return;

    if (reduce) {
      figs.forEach(function (f) { f.style.setProperty('--dev', 1); });
      return;
    }

    var ticking = false;

    function paint() {
      ticking = false;
      var vh = window.innerHeight || 800;
      var start = vh * 0.94;
      var end = vh * 0.46;
      figs.forEach(function (f) {
        var r = f.getBoundingClientRect();
        var p = (start - r.top) / (start - end);
        p = p < 0 ? 0 : p > 1 ? 1 : p;
        f.style.setProperty('--dev', p.toFixed(3));
      });
    }

    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(paint); }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    paint();
  })();

  /* ---------------- the receipts count up as they arrive ---------------- */
  (function () {
    var nums = [].slice.call(document.querySelectorAll('[data-count]'));
    if (!nums.length || reduce || !('IntersectionObserver' in window)) return;

    function run(el) {
      var to = parseInt(el.getAttribute('data-count'), 10);
      if (isNaN(to)) return;
      el.style.minWidth = Math.ceil(el.getBoundingClientRect().width) + 'px';
      var t0 = null;
      function step(t) {
        if (t0 === null) t0 = t;
        var p = (t - t0) / 850;
        if (p > 1) p = 1;
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = String(to);
      }
      requestAnimationFrame(step);
      setTimeout(function () { el.textContent = String(to); }, 2000);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        run(e.target);
      });
    }, { threshold: 0.6 });

    nums.forEach(function (n) { io.observe(n); });
  })();

})();
