(function () {
  'use strict';

  /* ── Pre-fill Enquiry Type from URL param ── */
  var params = new URLSearchParams(window.location.search);
  var typeParam = params.get('type');
  if (typeParam) {
    var selectEl = document.getElementById('enquiryType');
    if (selectEl) {
      selectEl.value = typeParam;
    }
  }

  /* ── Form validation ── */
  var form        = document.getElementById('contactForm');
  var successBox  = document.getElementById('formSuccess');

  if (!form) return;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(fieldId, msg) {
    var field = document.getElementById(fieldId);
    var errEl = document.getElementById(fieldId + 'Error');
    if (field) field.classList.add('error');
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('visible');
    }
  }

  function clearError(fieldId) {
    var field = document.getElementById(fieldId);
    var errEl = document.getElementById(fieldId + 'Error');
    if (field) field.classList.remove('error');
    if (errEl) errEl.classList.remove('visible');
  }

  function clearAllErrors() {
    form.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(function (el) {
      el.classList.remove('error');
    });
    form.querySelectorAll('.form-error').forEach(function (el) {
      el.classList.remove('visible');
    });
  }

  function validateForm() {
    clearAllErrors();
    var valid = true;

    var name    = document.getElementById('fullName');
    var email   = document.getElementById('emailAddress');
    var message = document.getElementById('message');

    if (!name || !name.value.trim()) {
      showError('fullName', 'Please enter your full name.');
      valid = false;
    }

    if (!email || !EMAIL_RE.test(email.value.trim())) {
      showError('emailAddress', 'Please enter a valid email address.');
      valid = false;
    }

    if (!message || message.value.trim().length < 20) {
      showError('message', 'Please provide a message of at least 20 characters.');
      valid = false;
    }

    return valid;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm()) return;

    var submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }

    /* ── Replace FORM_ACTION with your Formspree or Netlify endpoint ── */
    var action = form.getAttribute('action') || '#';

    if (action === '#' || action === '') {
      /* Development preview: show success immediately */
      showSuccess();
      return;
    }

    var data = new FormData(form);

    fetch(action, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (res.ok) {
          showSuccess();
        } else {
          throw new Error('Server error');
        }
      })
      .catch(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Enquiry';
        }
        showError('message', 'Something went wrong. Please try again or email us directly.');
      });
  });

  function showSuccess() {
    form.style.display = 'none';
    if (successBox) {
      successBox.classList.add('visible');
    }
  }

})();
