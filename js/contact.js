/* ==========================================================================
   FIKAYO.LAB — Contact form validation
   Rules required by the brief:
     1. No field may be empty
     2. The email address must be in a valid format
     3. The phone number may contain digits only
   Errors appear inline as the user types (after first visiting a field)
   and are all checked again on submit.
   ========================================================================== */
(function () {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const alertBox = document.getElementById('form-alert');
  const successPanel = document.getElementById('form-success');
  const successText = successPanel.querySelector('[data-success-text]');
  const sendAnother = document.getElementById('send-another');
  const submitButton = form.querySelector('[type="submit"]');
  const submitLabel = submitButton.querySelector('.btn-label');
  const counter = document.getElementById('message-count');
  const card = form.closest('.contact-card');
  const MAX_MESSAGE = 500;
  const OUTBOX_KEY = 'fiklab-outbox';

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const DIGITS_ONLY = /^\d+$/;

  /* Each rule returns an error message, or an empty string when valid. */
  const rules = {
    name(value) {
      if (value === '') return 'Please enter your name.';
      if (value.length < 2) return 'Your name should be at least 2 characters long.';
      return '';
    },
    email(value) {
      if (value === '') return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(value)) return 'Enter a valid email address, like name@example.com.';
      return '';
    },
    phone(value) {
      if (value === '') return 'Please enter your phone number.';
      if (!DIGITS_ONLY.test(value)) return 'Phone number must contain digits only: no spaces, letters, + or - signs.';
      if (value.length < 7 || value.length > 15) return 'Phone number should be between 7 and 15 digits long.';
      return '';
    },
    message(value) {
      if (value === '') return 'Please write a message.';
      if (value.length < 10) return 'Your message should be at least 10 characters long.';
      return '';
    },
  };

  const fieldNames = Object.keys(rules);
  const touched = new Set();

  const inputFor = (name) => form.elements[name];

  function validateField(name) {
    const input = inputFor(name);
    const wrapper = input.closest('.field');
    const errorEl = document.getElementById(`${name}-error`);
    const message = rules[name](input.value.trim());

    wrapper.classList.toggle('is-invalid', message !== '');
    wrapper.classList.toggle('is-valid', message === '');
    input.setAttribute('aria-invalid', String(message !== ''));
    errorEl.textContent = message;
    return message;
  }

  function resetField(name) {
    const input = inputFor(name);
    input.closest('.field').classList.remove('is-invalid', 'is-valid');
    input.removeAttribute('aria-invalid');
    document.getElementById(`${name}-error`).textContent = '';
  }

  function updateCounter() {
    const length = inputFor('message').value.length;
    counter.textContent = `${length} / ${MAX_MESSAGE}`;
    counter.classList.toggle('is-near', length > MAX_MESSAGE * 0.9);
  }

  function saveToOutbox(entry) {
    try {
      const outbox = JSON.parse(localStorage.getItem(OUTBOX_KEY) || '[]');
      outbox.push({ ...entry, sentAt: new Date().toISOString() });
      localStorage.setItem(OUTBOX_KEY, JSON.stringify(outbox));
      return outbox.length;
    } catch (error) {
      return 1;
    }
  }

  /* Live validation: a field is checked when you leave it, and then
     re-checked on every keystroke so errors clear as soon as they're fixed. */
  fieldNames.forEach((name) => {
    const input = inputFor(name);

    input.addEventListener('blur', () => {
      if (input.value.trim() !== '' || touched.has(name)) {
        touched.add(name);
        validateField(name);
      }
    });

    input.addEventListener('input', () => {
      if (touched.has(name)) validateField(name);
      if (name === 'message') updateCounter();
      if (!alertBox.hidden && fieldNames.every((field) => rules[field](inputFor(field).value.trim()) === '')) {
        alertBox.hidden = true;
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = fieldNames
      .map((name) => {
        touched.add(name);
        return { name, message: validateField(name) };
      })
      .filter((result) => result.message !== '');

    if (errors.length) {
      alertBox.textContent = errors.length === 1
        ? 'Please fix the highlighted field before sending.'
        : `Please fix the ${errors.length} highlighted fields before sending.`;
      alertBox.hidden = false;
      inputFor(errors[0].name).focus();

      card.classList.remove('shake');
      void card.offsetWidth; // restart the shake animation
      card.classList.add('shake');
      return;
    }

    alertBox.hidden = true;
    const data = Object.fromEntries(fieldNames.map((name) => [name, inputFor(name).value.trim()]));

    // Simulate sending so the user sees a loading state.
    submitButton.disabled = true;
    submitButton.classList.add('is-loading');
    submitLabel.textContent = 'Sending';

    setTimeout(() => {
      const count = saveToOutbox(data);
      const firstName = data.name.split(/\s+/)[0];
      successText.textContent = `Thanks, ${firstName}! Your message is in, and I'll reply to ${data.email} soon. (That's message #${count} from this browser.)`;

      form.reset();
      touched.clear();
      fieldNames.forEach(resetField);
      updateCounter();
      submitButton.disabled = false;
      submitButton.classList.remove('is-loading');
      submitLabel.textContent = 'Send message';

      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus();
      if (window.FikLab) window.FikLab.toast('Message sent successfully.');
    }, 900);
  });

  sendAnother.addEventListener('click', () => {
    successPanel.hidden = true;
    form.hidden = false;
    inputFor('name').focus();
  });

  updateCounter();
})();
