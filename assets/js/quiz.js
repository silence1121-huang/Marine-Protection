/* OceanEdu MY — Interactive Quiz logic */
(function () {
  'use strict';
  var Q = window.OE_QUIZ;
  if (!Q || !Q.length) return;

  var stage = document.getElementById('quizStage');
  var result = document.getElementById('resultStage');
  var elNow = document.getElementById('qNow');
  var elTotal = document.getElementById('qTotal');
  var elTag = document.getElementById('qTag');
  var elBar = document.getElementById('progressBar');
  var elTrack = document.getElementById('progressTrack');
  var elText = document.getElementById('qText');
  var elOpts = document.getElementById('qOptions');
  var elFeed = document.getElementById('qFeedback');
  var elNext = document.getElementById('qNext');
  var elRing = document.getElementById('scoreRing');
  var elScore = document.getElementById('scoreNum');
  var elTitle = document.getElementById('resultTitle');
  var elMsg = document.getElementById('resultMsg');
  var elShare = document.getElementById('shareRow');
  var elReview = document.getElementById('reviewList');
  var elRetry = document.getElementById('retryBtn');

  var LETTERS = ['A', 'B', 'C', 'D', 'E'];
  var idx = 0;
  var score = 0;
  var picked = [];   // index chosen per question, -1 = skipped
  var locked = false;

  elTotal.textContent = Q.length;

  function store() { return window.oeStore || { get: function (k, f) { return f; }, set: function () {} }; }

  function renderQuestion() {
    locked = false;
    var q = Q[idx];
    elNow.textContent = idx + 1;
    elTag.textContent = q.tag || 'Question';
    elText.textContent = q.q;
    elBar.style.width = Math.round((idx / Q.length) * 100) + '%';
    elTrack.setAttribute('aria-valuemax', String(Q.length));
    elTrack.setAttribute('aria-valuenow', String(idx));
    elFeed.className = 'q-feedback';
    elFeed.innerHTML = '';
    elNext.hidden = true;
    elNext.innerHTML = (idx === Q.length - 1 ? 'See my result' : 'Next question') +
      ' <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    elOpts.innerHTML = '';

    q.options.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-option';
      b.innerHTML = '<span class="opt-key">' + LETTERS[i] + '</span><span>' + opt + '</span>';
      b.addEventListener('click', function () { choose(i); });
      elOpts.appendChild(b);
    });
  }

  function choose(i) {
    if (locked) return;
    locked = true;
    var q = Q[idx];
    var buttons = elOpts.querySelectorAll('.q-option');
    var right = i === q.answer;
    if (right) score++;
    picked[idx] = i;

    buttons.forEach(function (b, n) {
      b.setAttribute('disabled', 'disabled');
      if (n === q.answer) b.classList.add('correct');
      else if (n === i) b.classList.add('wrong');
      else b.classList.add('dim');
    });

    elFeed.className = 'q-feedback show ' + (right ? 'ok' : 'no');
    elFeed.innerHTML = '<strong>' + (right ? 'Correct!' : 'Not quite — the answer is ' + LETTERS[q.answer] + '.') + '</strong><span>' + q.explain + '</span>';
    elNext.hidden = false;
    elBar.style.width = Math.round(((idx + 1) / Q.length) * 100) + '%';
    elNext.focus({ preventScroll: true });
  }

  elNext.addEventListener('click', function () {
    if (idx < Q.length - 1) {
      idx++;
      renderQuestion();
      elText.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      showResult();
    }
  });

  function band(s) {
    if (s >= 9) return { title: 'Ocean Champion 🏆', msg: 'Outstanding! You really know your oceans. Now share what you know — the ripple starts with you.' };
    if (s >= 7) return { title: 'Ocean Friend 🌊', msg: 'Great work! You have a strong understanding of marine litter. A quick revisit of the Knowledge Base will turn you into a Champion.' };
    if (s >= 5) return { title: 'Ocean Learner 🐠', msg: 'A good start! You know the basics — explore the Knowledge Base and Data pages to fill in the gaps.' };
    return { title: 'Ocean Rookie 🐚', msg: 'Every ocean hero starts somewhere. Read the Knowledge Base, then come back and try again — you will be surprised how fast you improve.' };
  }

  function showResult() {
    stage.hidden = true;
    result.hidden = false;
    if (elBar) elBar.style.width = '100%';
    var b = band(score);
    elTitle.textContent = b.title;
    elMsg.textContent = b.msg;

    // persist best score
    var st = store();
    var best = st.get('oe_quiz_best', 0);
    if (score > best) st.set('oe_quiz_best', score);
    var attempts = st.get('oe_quiz_attempts', 0) + 1;
    st.set('oe_quiz_attempts', attempts);

    // score ring animation
    var p = 0;
    elRing.style.setProperty('--p', '0');
    elScore.textContent = '0';
    var t0 = null;
    function tick(ts) {
      if (!t0) t0 = ts;
      var k = Math.min((ts - t0) / 900, 1);
      var e = 1 - Math.pow(1 - k, 3);
      elRing.style.setProperty('--p', (e * score * 10).toFixed(1));
      elScore.textContent = String(Math.round(e * score));
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    // share row
    var shareText = 'I scored ' + score + '/' + Q.length + ' on OceanEdu MY — "How well do you know our oceans?" Test yourself and help keep Malaysia’s seas clean! 🌊';
    var pageUrl = window.location.href;
    elShare.innerHTML = '';
    function shareBtn(label, icon, fn) {
      var b2 = document.createElement('button');
      b2.type = 'button';
      b2.className = 'share-btn';
      b2.innerHTML = '<span aria-hidden="true">' + icon + '</span>' + label;
      b2.addEventListener('click', fn);
      elShare.appendChild(b2);
    }
    var enc = encodeURIComponent(shareText);
    var encU = encodeURIComponent(pageUrl);
    shareBtn('WhatsApp', '💬', function () { window.open('https://wa.me/?text=' + enc + '%20' + encU, '_blank', 'noopener'); });
    shareBtn('X', '𝕏', function () { window.open('https://twitter.com/intent/tweet?text=' + enc + '&url=' + encU, '_blank', 'noopener'); });
    shareBtn('Telegram', '✈️', function () { window.open('https://t.me/share/url?url=' + encU + '&text=' + enc, '_blank', 'noopener'); });
    shareBtn('Copy result', '🔗', function () {
      var text = shareText + ' ' + pageUrl;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { if (window.showToast) window.showToast('Result copied — paste it anywhere!'); },
          function () { fallbackCopy(text); });
      } else { fallbackCopy(text); }
    });
    if (navigator.share) {
      shareBtn('More…', '📤', function () {
        navigator.share({ title: 'OceanEdu MY Quiz', text: shareText, url: pageUrl }).catch(function () {});
      });
    }
    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); if (window.showToast) window.showToast('Result copied — paste it anywhere!'); } catch (e) {}
      document.body.removeChild(ta);
    }

    // review list
    elReview.innerHTML = '';
    Q.forEach(function (q, i) {
      var ok = picked[i] === q.answer;
      var item = document.createElement('div');
      item.className = 'review-item ' + (ok ? 'ok' : 'no');
      var your = picked[i] >= 0 ? LETTERS[picked[i]] : '—';
      item.innerHTML = '<span class="ri-mark">' + (ok ? '✓' : '✕') + '</span><div><strong>' + (i + 1) + '. ' + q.q + '</strong>' +
        '<span>' + (ok ? 'Your answer: ' : 'Your answer: ' + your + ' · Correct answer: ') + LETTERS[q.answer] + ' — ' + q.options[q.answer] + '</span></div>';
      elReview.appendChild(item);
    });

    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  elRetry.addEventListener('click', function () {
    idx = 0; score = 0; picked = [];
    result.hidden = true;
    stage.hidden = false;
    renderQuestion();
    stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  renderQuestion();
})();
