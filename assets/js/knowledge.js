/* OceanEdu MY — Knowledge Base page logic */
(function () {
  'use strict';
  var data = window.OE_KNOWLEDGE;
  if (!data) return;

  var grid = document.getElementById('kbGrid');
  var chips = document.getElementById('kbChips');
  var search = document.getElementById('kbSearch');
  var activeCat = 'all';
  var query = '';

  /* ---------- render category chips ---------- */
  data.categories.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (c.key === 'all' ? ' active' : '');
    b.textContent = c.label;
    b.setAttribute('data-cat', c.key);
    b.addEventListener('click', function () {
      activeCat = c.key;
      chips.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('active', x === b); });
      render();
    });
    chips.appendChild(b);
  });

  /* ---------- render cards ---------- */
  function matches(card) {
    if (activeCat !== 'all' && card.cat !== activeCat) return false;
    if (!query) return true;
    var hay = (card.title + ' ' + card.summary + ' ' + card.details.join(' ') + ' ' + card.catLabel).toLowerCase();
    return hay.indexOf(query) !== -1;
  }

  function render() {
    grid.innerHTML = '';
    var list = data.cards.filter(matches);
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state"><strong>No topics matched your search.</strong>Try another keyword, or clear the filters.</div>';
      return;
    }
    list.forEach(function (card) {
      var el = document.createElement('article');
      el.className = 'kb-card reveal in-view';
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-expanded', 'false');
      el.innerHTML =
        '<div class="kb-top"><span class="kb-emoji" aria-hidden="true">' + card.emoji + '</span>' +
        '<span class="tag tag--teal">' + card.catLabel + '</span></div>' +
        '<h3>' + card.title + '</h3>' +
        '<p>' + card.summary + '</p>' +
        '<div class="kb-body"><ul>' + card.details.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul></div>' +
        '<span class="kb-toggle">Read more <span aria-hidden="true">＋</span></span>';

      function toggle() {
        var open = el.classList.toggle('open');
        el.setAttribute('aria-expanded', open ? 'true' : 'false');
        el.querySelector('.kb-toggle').innerHTML = open ? 'Show less <span aria-hidden="true">－</span>' : 'Read more <span aria-hidden="true">＋</span>';
      }
      el.addEventListener('click', toggle);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      grid.appendChild(el);
    });
  }

  search.addEventListener('input', function () {
    query = search.value.trim().toLowerCase();
    render();
  });
  render();

  /* ---------- journey timeline ---------- */
  var tl = document.getElementById('kbTimeline');
  if (tl) {
    data.timeline.forEach(function (s, i) {
      var d = document.createElement('div');
      d.className = 'timeline-step reveal';
      d.setAttribute('data-delay', String(Math.min(i, 5)));
      d.innerHTML =
        '<span class="step-emoji" aria-hidden="true">' + s.emoji + '</span>' +
        '<span class="step-num">' + (i + 1) + '</span>' +
        '<h4>' + s.title + '</h4><p>' + s.text + '</p>';
      tl.appendChild(d);
    });
  }

  /* ---------- FAQ ---------- */
  var faq = document.getElementById('kbFaq');
  if (faq) {
    data.faqs.forEach(function (f, i) {
      var d = document.createElement('details');
      if (i === 0) d.open = true;
      d.innerHTML = '<summary>' + f.q + '</summary><p>' + f.a + '</p>';
      faq.appendChild(d);
    });
  }

  /* ---------- glossary ---------- */
  var gl = document.getElementById('kbGlossary');
  if (gl) {
    data.glossary.forEach(function (g) {
      var d = document.createElement('div');
      d.className = 'term';
      d.innerHTML = '<strong>' + g.term + '</strong><span>' + g.def + '</span>';
      gl.appendChild(d);
    });
  }

  /* ---------- make newly injected .reveal elements visible (same as main.js) ---------- */
  document.documentElement.classList.add('js');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal:not(.in-view)').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in-view'); });
  }
})();
