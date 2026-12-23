/* ==========================================================================
   OceanEdu MY — shared behaviour (navigation, reveal, counters, facts, toast)
   ========================================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- sticky header ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
    var top = document.querySelector('.to-top');
    if (top) top.classList.toggle('show', window.scrollY > 520);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function (e) {
      if (!links.contains(e.target) && !toggle.contains(e.target)) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- current page in the nav ---------- */
  var page = document.body.getAttribute('data-page');
  if (page) {
    document.querySelectorAll('.nav-link[data-nav]').forEach(function (a) {
      var isActive = a.getAttribute('data-nav') === page;
      a.classList.toggle('active', isActive);
      if (isActive) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---------- back to top ---------- */
  var topBtn = document.querySelector('.to-top');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- animated counters (data-count) ---------- */
  function formatNumber(n) {
    return n.toLocaleString('en-MY');
  }
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1500;
    var started = null;
    function step(ts) {
      if (!started) started = ts;
      var p = Math.min((ts - started) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = prefix + (decimals ? val.toFixed(decimals) : formatNumber(Math.round(val))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (c) { cio.observe(c); });
    } else {
      counters.forEach(function (c) {
        c.textContent = (c.getAttribute('data-prefix') || '') + c.getAttribute('data-count') + (c.getAttribute('data-suffix') || '');
      });
    }
  }

  /* ---------- bubbles in the hero ---------- */
  document.querySelectorAll('.bubbles').forEach(function (box) {
    var count = 16;
    for (var i = 0; i < count; i++) {
      var b = document.createElement('i');
      var size = 6 + Math.random() * 26;
      b.style.width = size + 'px';
      b.style.height = size + 'px';
      b.style.left = (Math.random() * 100) + '%';
      b.style.animationDuration = (10 + Math.random() * 16) + 's';
      b.style.animationDelay = (-Math.random() * 18) + 's';
      box.appendChild(b);
    }
  });

  /* ---------- rotating facts (homepage) ---------- */
  var factQuote = document.querySelector('[data-fact-quote]');
  if (factQuote) {
    var facts = [
      { text: 'About 11 million tonnes of plastic waste enter the ocean every year — roughly one rubbish truck per minute.', src: 'UNEP, 2021' },
      { text: 'Plastic makes up around 70% of marine debris recorded on Malaysian beaches.', src: 'Department of Environment Malaysia, 2022' },
      { text: 'Malaysia has over 4,600 km of coastline — more than 8 times the length of the whole of Peninsular Malaysia’s west coast highway.', src: 'Illustrative comparison' },
      { text: '97% of Malaysian young adults go online daily, averaging about 8 hours — the screen is where education can meet them.', src: 'MCMC, 2023' },
      { text: 'A single plastic bottle can take about 450 years to break down, long after the person who dropped it.', src: 'UNEP / NOAA estimates' },
      { text: 'Only 32% of Malaysian youth could correctly identify the main sources of marine plastic pollution.', src: 'Ministry of Environment and Water, 2022' }
    ];
    var idx = 0, timer = null;
    var factSrc = document.querySelector('[data-fact-src]');
    var dots = Array.prototype.slice.call(document.querySelectorAll('.fact-dot'));
    function showFact(n) {
      idx = (n + facts.length) % facts.length;
      factQuote.style.opacity = '0';
      setTimeout(function () {
        factQuote.textContent = '“' + facts[idx].text + '”';
        factSrc.textContent = '— ' + facts[idx].src;
        factQuote.style.opacity = '1';
        dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
      }, 220);
    }
    function schedule() {
      clearInterval(timer);
      timer = setInterval(function () { showFact(idx + 1); }, 6500);
    }
    document.querySelectorAll('.fact-dot').forEach(function (d, i) {
      d.addEventListener('click', function () { showFact(i); schedule(); });
    });
    var prev = document.querySelector('[data-fact-prev]');
    var next = document.querySelector('[data-fact-next]');
    if (prev) prev.addEventListener('click', function () { showFact(idx - 1); schedule(); });
    if (next) next.addEventListener('click', function () { showFact(idx + 1); schedule(); });
    factQuote.textContent = '“' + facts[0].text + '”';
    if (factSrc) factSrc.textContent = '— ' + facts[0].src;
    showFact(0);
    schedule();
  }

  /* ---------- toast ---------- */
  var toastEl = null, toastTimer = null;
  window.showToast = function (message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2800);
  };

  /* ---------- footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- small helper for quiz/action (local storage safe) ---------- */
  window.oeStore = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };

  onScroll();
})();
