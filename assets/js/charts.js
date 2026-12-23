/* ==========================================================================
   OceanEdu MY — Data Visualisation page logic
   Draws the four charts with Chart.js when it is available, and falls back to
   built-in, dependency-free charts (CSS / inline SVG) when it is not.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.OE_STATS;
  if (!S) return;

  var hasChart = typeof window.Chart !== 'undefined';
  var ORDER = ['composition', 'trend', 'sources', 'decomp'];

  if (hasChart) {
    Chart.defaults.font.family = '"Poppins", "Segoe UI", Arial, sans-serif';
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#5a7285';
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(4, 38, 61, 0.94)';
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 10;
    Chart.defaults.plugins.tooltip.titleFont = { weight: '600' };
    Chart.defaults.plugins.tooltip.boxPadding = 5;
  }

  /* ---------- formatting helpers ---------- */
  function yearsText(v) {
    if (v < 1) {
      var m = Math.round(v * 12);
      return m === 1 ? 'about 1 month' : 'about ' + m + ' months';
    }
    return 'about ' + v.toLocaleString('en-MY') + (v === 1 ? ' year' : ' years');
  }

  /* ---------- data table (works with or without Chart.js) ---------- */
  function buildTable(card, cfg, key) {
    var btn = card.querySelector('[data-table-toggle]');
    var wrap = card.querySelector('.data-table-wrap');
    if (!btn || !wrap) return;
    var colA = 'Item', colB = 'Share (%)', cell;
    if (key === 'trend') { colA = 'Year'; colB = 'Plastic entering the ocean (million tonnes / year)'; }
    if (key === 'decomp') { colA = 'Item'; colB = 'Estimated time to break down (years)'; }
    var rows = cfg.labels.map(function (label, i) {
      cell = key === 'decomp' ? cfg.values[i].toLocaleString('en-MY') : cfg.values[i];
      return '<tr><td>' + label + '</td><td>' + cell + '</td></tr>';
    }).join('');
    wrap.innerHTML = '<table class="data-table"><thead><tr><th scope="col">' + colA + '</th><th scope="col">' + colB + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
    btn.addEventListener('click', function () {
      var show = wrap.hidden;
      wrap.hidden = !show;
      btn.setAttribute('aria-expanded', show ? 'true' : 'false');
      btn.textContent = show ? 'Hide data table' : 'Show data table';
    });
  }

  /* ---------- fallback charts ---------- */
  function fallbackDoughnut(box, cfg, showInsight) {
    var total = cfg.values.reduce(function (a, b) { return a + b; }, 0);
    var acc = 0, stops = [];
    cfg.values.forEach(function (v, i) {
      var a = (acc / total) * 100, b = ((acc + v) / total) * 100;
      stops.push(cfg.colors[i] + ' ' + a.toFixed(2) + '% ' + b.toFixed(2) + '%');
      acc += v;
    });
    var wrap = document.createElement('div');
    wrap.className = 'fb-doughnut';
    var ring = document.createElement('div');
    ring.className = 'fb-ring';
    ring.style.background = 'conic-gradient(' + stops.join(',') + ')';
    ring.innerHTML = '<div class="fb-hole"><strong>' + total + '%</strong><span>by item type</span></div>';
    var leg = document.createElement('div');
    leg.className = 'fb-legend';
    cfg.labels.forEach(function (l, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fb-leg-item';
      b.innerHTML = '<i style="background:' + cfg.colors[i] + '"></i><span>' + l + '</span><em>' + cfg.values[i] + '%</em>';
      b.addEventListener('click', function () { showInsight(i); });
      leg.appendChild(b);
    });
    wrap.appendChild(ring);
    wrap.appendChild(leg);
    box.appendChild(wrap);
  }

  function fallbackLine(box, cfg, showInsight) {
    var W = 600, H = 250, padL = 44, padR = 20, padT = 24, padB = 34;
    var n = cfg.values.length;
    var maxV = Math.max.apply(null, cfg.values);
    var max = Math.ceil(maxV / 5) * 5 + 5;
    function X(i) { return padL + (n === 1 ? 0 : i * (W - padL - padR) / (n - 1)); }
    function Y(v) { return padT + (1 - v / max) * (H - padT - padB); }
    var pts = cfg.values.map(function (v, i) { return X(i).toFixed(1) + ',' + Y(v).toFixed(1); });
    var line = pts.join(' ');
    var area = 'M' + X(0).toFixed(1) + ',' + (H - padB) + ' L' + pts.join(' L') + ' L' + X(n - 1).toFixed(1) + ',' + (H - padB) + ' Z';
    var grid = '';
    var ticks = 3;
    for (var t = 0; t <= ticks; t++) {
      var val = (max / ticks) * t;
      var y = Y(val).toFixed(1);
      grid += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y + '" y2="' + y + '" stroke="rgba(7,89,133,.1)" stroke-width="1"/>' +
              '<text x="' + (padL - 8) + '" y="' + (parseFloat(y) + 4) + '" text-anchor="end" class="fb-axis">' + (val === 0 ? '0' : val + ' Mt') + '</text>';
    }
    var dots = '', xl = '';
    cfg.values.forEach(function (v, i) {
      var cx = X(i).toFixed(1), cy = Y(v).toFixed(1);
      dots += '<g class="fb-pt" data-i="' + i + '" tabindex="0" role="button" aria-label="' + cfg.labels[i] + ': ' + v + ' million tonnes">' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="transparent"/>' +
                '<circle cx="' + cx + '" cy="' + cy + '" r="5.5" fill="#0b7aa5" stroke="#fff" stroke-width="2"/>' +
                '<text x="' + cx + '" y="' + (parseFloat(cy) - 12) + '" text-anchor="middle" class="fb-val">' + v + '</text>' +
              '</g>';
      xl += '<text x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle" class="fb-axis">' + cfg.labels[i] + '</text>';
    });
    var wrap = document.createElement('div');
    wrap.className = 'fb-line';
    wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart of projected ocean plastic input">' +
      grid +
      '<path d="' + area + '" fill="rgba(15,181,166,.15)"/>' +
      '<polyline points="' + line + '" fill="none" stroke="#0fb5a6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      dots + xl + '</svg>';
    box.appendChild(wrap);
    wrap.querySelectorAll('.fb-pt').forEach(function (g) {
      var i = parseInt(g.getAttribute('data-i'), 10);
      g.addEventListener('click', function () { showInsight(i); });
      g.addEventListener('mouseenter', function () { showInsight(i); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showInsight(i); } });
    });
  }

  function fallbackBars(box, cfg, key, showInsight) {
    var log = key === 'decomp';
    var vals = cfg.values;
    var maxV = Math.max.apply(null, vals);
    var maxLog = log ? Math.log10(maxV) : maxV;
    var wrap = document.createElement('div');
    wrap.className = 'fb-bars';
    cfg.labels.forEach(function (l, i) {
      var v = vals[i];
      var pct = log ? Math.max(5, (Math.log10(v) / maxLog) * 100) : (v / maxV) * 100;
      var label = log ? yearsText(v) : v + '%';
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'fb-bar-row';
      row.setAttribute('aria-label', l + ': ' + label);
      row.innerHTML = '<span class="fb-bar-label">' + l + '</span>' +
        '<span class="fb-bar-track"><span class="fb-bar-fill" style="width:' + pct.toFixed(1) + '%;background:' + cfg.colors[i] + '"></span></span>' +
        '<span class="fb-bar-val">' + label + '</span>';
      row.addEventListener('click', function () { showInsight(i); });
      wrap.appendChild(row);
    });
    box.appendChild(wrap);
  }

  /* ---------- Chart.js versions ---------- */
  function chartConfig(key, cfg, showInsight) {
    var base = { responsive: true, maintainAspectRatio: false };

    if (key === 'composition') {
      return {
        type: 'doughnut',
        data: {
          labels: cfg.labels,
          datasets: [{ data: cfg.values, backgroundColor: cfg.colors, borderColor: '#ffffff', borderWidth: 3, hoverOffset: 12 }]
        },
        options: Object.assign({}, base, {
          cutout: '60%',
          plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 8, boxHeight: 8, padding: 14 } },
            tooltip: { callbacks: { label: function (c) { return ' ' + c.label + ': ' + c.parsed + '%'; } } }
          },
          onClick: function (e, els) { if (els.length) showInsight(els[0].index); }
        })
      };
    }

    if (key === 'trend') {
      return {
        type: 'line',
        data: {
          labels: cfg.labels,
          datasets: [{
            label: 'Million tonnes per year',
            data: cfg.values,
            borderColor: '#0fb5a6',
            borderWidth: 3,
            backgroundColor: 'rgba(15, 181, 166, 0.14)',
            fill: true,
            tension: 0.35,
            pointBackgroundColor: '#0b7aa5',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 9
          }]
        },
        options: Object.assign({}, base, {
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: function (c) { return ' ' + c.parsed.y + ' million tonnes per year'; } } }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(7, 89, 133, 0.08)' }, ticks: { callback: function (v) { return v + ' Mt'; } } },
            x: { grid: { display: false } }
          },
          onClick: function (e, els) { if (els.length) showInsight(els[0].index); }
        })
      };
    }

    if (key === 'sources') {
      return {
        type: 'bar',
        data: {
          labels: cfg.labels,
          datasets: [{ data: cfg.values, backgroundColor: cfg.colors, borderRadius: 8, barThickness: 20 }]
        },
        options: Object.assign({}, base, {
          indexAxis: 'y',
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: function (c) { return ' ' + c.parsed.x + '%'; } } }
          },
          scales: {
            x: { beginAtZero: true, max: 45, grid: { color: 'rgba(7, 89, 133, 0.08)' }, ticks: { callback: function (v) { return v + '%'; } } },
            y: { grid: { display: false }, ticks: { font: { size: 11 }, autoSkip: false } }
          },
          onClick: function (e, els) { if (els.length) showInsight(els[0].index); }
        })
      };
    }

    /* decomp — logarithmic horizontal bars */
    return {
      type: 'bar',
      data: {
        labels: cfg.labels,
        datasets: [{ data: cfg.values, backgroundColor: cfg.colors, borderRadius: 8, barThickness: 16 }]
      },
      options: Object.assign({}, base, {
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: function (c) { return ' ' + yearsText(cfg.values[c.dataIndex]); } } }
        },
        scales: {
          x: {
            type: 'logarithmic',
            min: 0.05,
            max: 1000,
            grid: { color: 'rgba(7, 89, 133, 0.08)' },
            ticks: {
              callback: function (v) {
                if ([0.1, 1, 10, 100, 1000].indexOf(v) === -1) return '';
                return v < 1 ? v + ' yr' : v.toLocaleString('en-MY') + ' yr';
              }
            }
          },
          y: { grid: { display: false }, ticks: { font: { size: 11 }, autoSkip: false } }
        },
        onClick: function (e, els) { if (els.length) showInsight(els[0].index); }
      })
    };
  }

  /* ---------- boot ---------- */
  ORDER.forEach(function (key) {
    var cfg = S[key];
    if (!cfg) return;
    var canvas = document.getElementById(cfg.id);
    if (!canvas) return;
    var card = canvas.closest('.chart-card');
    var box = canvas.parentElement;
    var insightWrap = card.querySelector('[data-insight]');
    var insightText = card.querySelector('[data-insight-text]');
    var defaultText = insightText ? insightText.textContent : '';

    function showInsight(i) {
      if (!insightText || !cfg.notes || !cfg.notes[i]) return;
      insightText.textContent = cfg.notes[i];
      if (insightWrap) {
        insightWrap.classList.remove('pulse');
        void insightWrap.offsetWidth;
        insightWrap.classList.add('pulse');
      }
    }

    buildTable(card, cfg, key);

    if (hasChart) {
      try {
        new Chart(canvas, chartConfig(key, cfg, showInsight));
        return;
      } catch (err) {
        /* fall through to the built-in fallback */
      }
    }

    canvas.style.display = 'none';
    box.classList.add('fb');
    if (key === 'composition') fallbackDoughnut(box, cfg, showInsight);
    else if (key === 'trend') fallbackLine(box, cfg, showInsight);
    else fallbackBars(box, cfg, key, showInsight);

    if (card && !card.querySelector('.fallback-note')) {
      var note = document.createElement('p');
      note.className = 'fallback-note';
      note.textContent = 'Showing the built-in chart' + (defaultText ? ' — click the bars or slices to read what they mean.' : '.');
      box.insertAdjacentElement('afterend', note);
    }
  });
})();
