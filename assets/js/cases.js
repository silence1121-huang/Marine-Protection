/* OceanEdu MY — Local Cases page logic */
(function () {
  'use strict';
  var data = window.OE_CASES;
  if (!data) return;

  var grid = document.getElementById('caseGrid');
  var regionBox = document.getElementById('regionFilter');
  var typeBox = document.getElementById('typeFilter');
  var modal = document.getElementById('caseModal');
  var modalRegion = document.getElementById('caseModalRegion');
  var modalTitle = document.getElementById('caseModalTitle');
  var modalState = document.getElementById('caseModalState');
  var modalBody = document.getElementById('caseModalBody');
  var activeRegion = 'all';
  var activeType = 'all';

  /* ---------- filters ---------- */
  function buildFilters(box, list, current, onPick) {
    list.forEach(function (item) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (item.key === current ? ' active' : '');
      b.textContent = item.label;
      b.addEventListener('click', function () {
        box.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('active', x === b); });
        onPick(item.key);
      });
      box.appendChild(b);
    });
  }
  buildFilters(regionBox, data.regions, 'all', function (key) { activeRegion = key; render(); });
  buildFilters(typeBox, data.types, 'all', function (key) { activeType = key; render(); });

  /* ---------- cards ---------- */
  function render() {
    grid.innerHTML = '';
    var list = data.cases.filter(function (c) {
      return (activeRegion === 'all' || c.region === activeRegion) && (activeType === 'all' || c.type === activeType);
    });
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state"><strong>No cases match these filters yet.</strong>Try another region or type.</div>';
      return;
    }
    list.forEach(function (c) {
      var card = document.createElement('article');
      card.className = 'case-card reveal in-view';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Open case: ' + c.title);
      card.innerHTML =
        '<div class="case-art" style="background:' + c.color + '">' +
          '<span class="case-region">' + c.regionLabel + '</span>' +
          '<span class="case-emoji" aria-hidden="true">' + c.emoji + '</span>' +
          '<span class="case-state">' + c.state + '</span>' +
        '</div>' +
        '<div class="case-body">' +
          '<h3>' + c.title + '</h3>' +
          '<p>' + c.summary + '</p>' +
          '<div class="case-meta">' + c.tags.map(function (t) { return '<span class="tag tag--line">' + t + '</span>'; }).join('') + '</div>' +
          '<span class="case-more">Read the case study →</span>' +
        '</div>';
      card.addEventListener('click', function () { openCase(c); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCase(c); }
      });
      grid.appendChild(card);
    });
  }

  /* ---------- modal ---------- */
  var lastFocus = null;
  function openCase(c) {
    lastFocus = document.activeElement;
    modalRegion.textContent = c.regionLabel + ' · ' + c.typeLabel;
    modalTitle.textContent = c.title;
    modalState.textContent = c.state + ' — ' + c.summary;
    modalBody.innerHTML =
      '<div class="modal-facts">' + c.facts.map(function (f) { return '<span class="tag tag--teal">' + f + '</span>'; }).join('') + '</div>' +
      '<div><h4>What is happening</h4><ul>' + c.issue.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div><h4>What people are doing</h4><ul>' + c.action.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div><h4>One thing to remember</h4><p>' + c.takeaway + '</p></div>';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus();
  }
  function closeCase() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  modal.querySelector('.modal-close').addEventListener('click', closeCase);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeCase(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeCase();
  });

  render();
})();
