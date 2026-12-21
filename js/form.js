/* ============================================
   Contact Form Handling
   ============================================ */

(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var successMsg = document.querySelector('.form-success');

  // Google Apps Script web app (runs as info@hillside-auto.com). Empty = Formspree only.
  var GOOGLE_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwZee1iw0g7iTEs5KlLgG_GH0dX27cdTbCfS0Ohul1GnKu9vKyJRt4y3K7i04ejKTBV9A/exec';

  function validateField(field) {
    var group = field.closest('.form-group');
    if (!group) return true;

    var isRequired = field.hasAttribute('required');
    var value = field.value.trim();
    var valid = true;

    if (isRequired && !value) {
      valid = false;
    }

    if (field.type === 'email' && value) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    group.classList.toggle('has-error', !valid);
    return valid;
  }

  // Real-time validation on blur
  form.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(function (field) {
    field.addEventListener('blur', function () {
      validateField(this);
    });

    field.addEventListener('input', function () {
      var group = this.closest('.form-group');
      if (group && group.classList.contains('has-error')) {
        validateField(this);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var fields = form.querySelectorAll('.form-input[required], .form-select[required], .form-textarea[required]');
    var allValid = true;

    fields.forEach(function (field) {
      if (!validateField(field)) {
        allValid = false;
      }
    });

    if (!allValid) {
      var firstError = form.querySelector('.form-group.has-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    var originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = '...';

    // Send to our own Google endpoint first; if that fails, fall back to Formspree
    // so an enquiry is never lost.
    var formData = new FormData(form);
    var typeField = form.querySelector('[name=inquiry_type]');

    function showSuccess(via) {
      form.style.display = 'none';
      if (window.HillsideTrack) {
        window.HillsideTrack('contact_form_sent', { inquiry_type: typeField ? typeField.value : '', via: via });
      }
      if (successMsg) {
        successMsg.classList.add('visible');
        // Bring the confirmation into view (on phones it used to appear off-screen)
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        try { successMsg.focus({ preventScroll: true }); } catch (err) {}
      }
    }

    function showFailure() {
      alert('送信に失敗しました。お電話またはLINEでお問い合わせください。\nSubmission failed. Please contact us by phone or LINE.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }

    function sendToGoogle() {
      if (!GOOGLE_ENDPOINT) return Promise.reject(new Error('no endpoint'));
      var params = new URLSearchParams();
      formData.forEach(function (value, key) { params.append(key, value); });
      params.append('lang', document.documentElement.lang === 'en' ? 'en' : 'ja');
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 12000) : null;
      return fetch(GOOGLE_ENDPOINT, { method: 'POST', body: params, signal: ctrl ? ctrl.signal : undefined })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (timer) clearTimeout(timer);
          if (!data || data.ok !== true) throw new Error('rejected');
        });
    }

    function sendToFormspree() {
      return fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      }).then(function (response) {
        if (!response.ok) throw new Error('Form submission failed');
      });
    }

    sendToGoogle()
      .then(function () { showSuccess('google'); })
      .catch(function () {
        return sendToFormspree()
          .then(function () { showSuccess('formspree'); })
          .catch(showFailure);
      });
  });
})();
