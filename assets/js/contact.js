/* EDU-X — Contact form validation and email-draft handoff (static site, no backend) */
(function () {
  'use strict';

  function boot() {
    var UI = window.EDUXUI;
    var form = UI.qs('#contact-form');
    if (!form) return;

    var success = UI.qs('#contact-success');
    var nameInput = UI.qs('#contact-name');
    var emailInput = UI.qs('#contact-email');
    var topicSelect = UI.qs('#contact-topic');
    var messageInput = UI.qs('#contact-message');
    var mailLink = UI.qs('#contact-mail-link');
    var resetBtn = UI.qs('#contact-reset');
    var successTitle = UI.qs('#contact-success-title');
    var successText = UI.qs('#contact-success-text');

    function errorFor(input) {
      var field = input.closest('.field');
      return field ? UI.qs('.field-error', field) : null;
    }

    function setError(input, message) {
      var field = input.closest('.field');
      var error = errorFor(input);
      if (field) field.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      if (error) { error.textContent = message; error.hidden = false; }
    }

    function clearError(input) {
      var field = input.closest('.field');
      var error = errorFor(input);
      if (field) field.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      if (error) { error.hidden = true; error.textContent = ''; }
    }

    [nameInput, emailInput, messageInput].forEach(function (input) {
      input.addEventListener('input', function () { clearError(input); });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var valid = true;
      var firstInvalid = null;

      var name = (nameInput.value || '').trim();
      var email = (emailInput.value || '').trim().toLowerCase();
      var topic = topicSelect.value || 'General question';
      var message = (messageInput.value || '').trim();

      if (name.length < 2) {
        setError(nameInput, 'Please enter your name.');
        valid = false; firstInvalid = firstInvalid || nameInput;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setError(emailInput, 'Enter a valid email address, like you@example.com.');
        valid = false; firstInvalid = firstInvalid || emailInput;
      }
      if (message.length < 10) {
        setError(messageInput, 'Tell us a little more — at least 10 characters helps us help you.');
        valid = false; firstInvalid = firstInvalid || messageInput;
      }
      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var subject = '[EDU-X] ' + topic + ' — ' + name;
      var body = message + '\n\n— ' + name + '\n' + email;
      if (mailLink) {
        mailLink.href = 'mailto:admissions@edu-x.academy?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      }
      if (successTitle) successTitle.textContent = 'Thanks, ' + UI.firstName(name) + '. Your message is ready.';
      if (successText) {
        successText.textContent = 'This site is static, so the form does not send email on its own. Open a ready-to-send draft in your email app, or write to admissions@edu-x.academy directly. We usually reply within one business day.';
      }
      form.hidden = true;
      success.hidden = false;
      if (successTitle) successTitle.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        [nameInput, emailInput, messageInput].forEach(clearError);
        success.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
