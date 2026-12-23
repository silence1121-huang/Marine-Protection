/* ==========================================================================
   OceanEdu MY — Resource Centre page logic
   Copy-to-clipboard share kit + download feedback.
   ========================================================================== */
(function () {
  'use strict';

  function toast(msg) {
    if (window.showToast) window.showToast(msg);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, function () { legacyCopy(text, okMsg); });
    } else {
      legacyCopy(text, okMsg);
    }
  }

  function legacyCopy(text, okMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      toast(okMsg);
    } catch (e) {
      toast('Could not copy automatically — please select and copy the text.');
    }
    document.body.removeChild(ta);
  }

  /* ---------- copy buttons in the share kit ---------- */
  document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.share-kit-item');
      var p = item ? item.querySelector('[data-copy-text]') : null;
      if (!p) return;
      var label = btn.getAttribute('data-copy-label') || 'Text';
      var original = btn.textContent;
      copyText(p.textContent.trim(), label + ' copied — paste it anywhere!');
      btn.textContent = 'Copied ✓';
      setTimeout(function () { btn.textContent = original; }, 1800);
    });
  });

  /* ---------- download feedback ---------- */
  document.querySelectorAll('[data-download]').forEach(function (link) {
    link.addEventListener('click', function () {
      var name = link.getAttribute('download') || 'poster';
      toast('Downloading ' + name + ' …');
    });
  });
})();
