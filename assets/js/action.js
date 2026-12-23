/* ==========================================================================
   OceanEdu MY — Action Guide page logic
   Daily checklist (saved per day), impact calculator, ocean pledge.
   ========================================================================== */
(function () {
  'use strict';

  var store = window.oeStore || {
    get: function (k, f) { try { var r = localStorage.getItem(k); return r === null ? f : JSON.parse(r); } catch (e) { return f; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------------------------------------------------------
     1. DAILY CHECKLIST
     --------------------------------------------------------------- */
  var CHECKLIST = [
    { id: 'c1', title: 'Bring a reusable water bottle', desc: 'Fill it at home or a refill station instead of buying bottled water.', impact: '≈ 150 bottles a year' },
    { id: 'c2', title: 'Say no to a plastic bag', desc: 'Carry a reusable bag and refuse a bag even when the shop offers one.', impact: '≈ 260 bags a year' },
    { id: 'c3', title: 'Refuse a plastic straw', desc: 'Drink straight from the cup, or bring a reusable straw.', impact: '≈ 150 straws a year' },
    { id: 'c4', title: 'Dine in instead of takeaway', desc: 'Eating at the table skips plastic containers, cups and bags.', impact: '200 containers a year' },
    { id: 'c5', title: 'Bring your own container', desc: 'Take a lunch box to tapau food or pack leftovers.', impact: '≈ 200 containers a year' },
    { id: 'c6', title: 'Choose less packaging when shopping', desc: 'Pick the option with the least plastic wrapper or buy loose produce.', impact: 'Less packaging in the bin' },
    { id: 'c7', title: 'Reuse a container or jar', desc: 'Give bottles, jars and tubs a second life for storage or drinks.', impact: 'Less waste at home' },
    { id: 'c8', title: 'Sort your waste at home', desc: 'Rinse and separate recyclables from general waste.', impact: 'More gets recycled' },
    { id: 'c9', title: 'Pick up 3 pieces of litter outside', desc: 'On your walk to campus, the bus stop or the beach — while staying safe.', impact: '≈ 1,000 pieces a year' },
    { id: 'c10', title: 'Say no to single-use cutlery', desc: 'Bring sporks or chopsticks from home.', impact: '≈ 100 sets a year' },
    { id: 'c11', title: 'Share one marine litter fact', desc: 'Tell a friend, classmate or family member something you learned here.', impact: 'Multiplying the impact' },
    { id: 'c12', title: 'Eat in at a café with reusable tableware', desc: 'Skip disposable plates, cups and takeaway boxes.', impact: 'Less single-use plastic' }
  ];

  var listEl = document.getElementById('checklist');
  var ring = document.getElementById('checkRing');
  var ringPct = document.getElementById('checkPct');
  var titleEl = document.getElementById('checkTitle');
  var msgEl = document.getElementById('checkMsg');

  function todayKey() {
    var d = new Date();
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  var saved = store.get('oe_daily_checklist', null);
  if (!saved || saved.date !== todayKey()) saved = { date: todayKey(), done: [] };
  var done = saved.done || [];

  function saveChecklist() {
    saved.done = done;
    store.set('oe_daily_checklist', saved);
  }

  function updateProgress() {
    var total = CHECKLIST.length;
    var n = done.length;
    var pct = Math.round((n / total) * 100);
    if (ring) ring.style.setProperty('--p', String(pct));
    if (ringPct) ringPct.textContent = pct + '%';
    if (titleEl) titleEl.textContent = n + ' of ' + total + ' done today';
    var msg;
    if (n === 0) msg = 'Tick what you already did today.';
    else if (n <= 3) msg = 'Good start — every tick is one less piece of plastic.';
    else if (n <= 6) msg = 'You’re on a roll! Halfway there.';
    else if (n <= 9) msg = 'Impressive — the ocean thanks you.';
    else if (n < total) msg = 'Almost perfect! Just a few to go.';
    else msg = 'All done — you’re an Ocean Champion! 🏆';
    if (msgEl) msgEl.textContent = msg;
  }

  if (listEl) {
    CHECKLIST.forEach(function (item) {
      var checked = done.indexOf(item.id) !== -1;
      var label = document.createElement('label');
      label.className = 'check-item' + (checked ? ' done' : '');
      label.setAttribute('for', item.id);
      label.innerHTML =
        '<input type="checkbox" id="' + item.id + '" value="' + item.id + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="check-box" aria-hidden="true">✓</span>' +
        '<span class="ci-wrap"><span class="ci-title">' + item.title + '</span>' +
        '<span class="ci-desc">' + item.desc + '</span>' +
        '<span class="ci-impact">' + item.impact + '</span></span>';

      var input = label.querySelector('input');
      input.addEventListener('change', function () {
        var i = done.indexOf(item.id);
        if (input.checked && i === -1) done.push(item.id);
        else if (!input.checked && i !== -1) done.splice(i, 1);
        label.classList.toggle('done', input.checked);
        saveChecklist();
        updateProgress();
      });
      listEl.appendChild(label);
    });
    updateProgress();
  }

  /* ---------------------------------------------------------------
     2. IMPACT CALCULATOR
     --------------------------------------------------------------- */
  var WEIGHT = { bottles: 28, cups: 20, bags: 5, straws: 4 }; // grams per item, indicative
  var FIELDS = ['bottles', 'cups', 'bags', 'straws'];

  function calc() {
    var items = 0, grams = 0;
    FIELDS.forEach(function (f) {
      var input = document.getElementById('calc' + f.charAt(0).toUpperCase() + f.slice(1));
      var out = document.getElementById('out' + f.charAt(0).toUpperCase() + f.slice(1));
      if (!input) return;
      var v = parseInt(input.value, 10) || 0;
      if (out) out.textContent = String(v);
      items += v * 52;
      grams += v * 52 * WEIGHT[f];
    });
    var elItems = document.getElementById('calcItems');
    var elKg = document.getElementById('calcKg');
    if (elItems) elItems.textContent = items.toLocaleString('en-MY');
    if (elKg) elKg.textContent = (grams / 1000).toFixed(grams / 1000 >= 10 ? 0 : 1);
  }

  FIELDS.forEach(function (f) {
    var cap = f.charAt(0).toUpperCase() + f.slice(1);
    var input = document.getElementById('calc' + cap);
    if (!input) return;
    input.addEventListener('input', calc);
    input.addEventListener('change', calc);
  });
  if (document.getElementById('calcBottles')) calc();

  /* ---------------------------------------------------------------
     3. OCEAN PLEDGE
     --------------------------------------------------------------- */
  var pledgeBtn = document.getElementById('pledgeBtn');
  var signedEl = document.getElementById('pledgeSigned');
  var countEl = document.getElementById('pledgeCount');
  var pledge = store.get('oe_ocean_pledge', { pledged: false, count: 0 });

  function renderPledge() {
    if (countEl) countEl.textContent = String(pledge.count || 0);
    if (pledge.pledged) {
      if (signedEl) signedEl.classList.add('show');
      if (pledgeBtn) {
        pledgeBtn.disabled = true;
        pledgeBtn.textContent = 'Pledge taken ✓';
        pledgeBtn.style.opacity = '0.75';
        pledgeBtn.style.cursor = 'default';
      }
    }
  }

  if (pledgeBtn) {
    pledgeBtn.addEventListener('click', function () {
      if (pledge.pledged) return;
      pledge.pledged = true;
      pledge.count = (pledge.count || 0) + 1;
      store.set('oe_ocean_pledge', pledge);
      renderPledge();
      if (window.showToast) window.showToast('Pledge taken — thank you for caring for our oceans! 🌊');
    });
    renderPledge();
  }
})();
