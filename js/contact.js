/* ==========================================================================
   FIKAYOMI. — Contact form
   Live inline validation + direct POST submission to /api/contact
   with graceful Gmail / mailto / clipboard fallback if offline or unavailable.
   ========================================================================== */
(function () {
  'use strict';

  const TO_EMAIL = 'fikayomishonuyi@gmail.com';
  const API_ENDPOINT = '/api/contact';
  const form = document.getElementById('contact-form');
  if (!form) return;

  const alertBox = document.getElementById('form-alert');
  const fallbackBox = document.getElementById('form-fallback');
  const fallbackGmail = document.getElementById('fallback-gmail');
  const fallbackMailto = document.getElementById('fallback-mailto');
  const fallbackCopy = document.getElementById('fallback-copy');
  const submitBtn = document.getElementById('submit-btn');
  const submitLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
  const successPanel = document.getElementById('form-success');
  const successMeta = successPanel.querySelector('[data-success-meta]');
  const successText = successPanel.querySelector('[data-success-text]');
  const sendAnother = document.getElementById('send-another');
  const counter = document.getElementById('message-count');
  const card = form.closest('.contact-card');
  const MAX_MESSAGE = 1000;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  let isSubmitting = false;
  let lastPlainDraft = '';
  let customUrlTopic = '';

  const rules = {
    name(value) {
      if (value === '') return 'Please enter your name.';
      if (value.length < 2) return 'Your name should be at least 2 characters long.';
      return '';
    },
    email(value) {
      if (value === '') return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(value)) return 'Enter a valid email address, like ada@company.com.';
      return '';
    },
    message(value) {
      if (value === '') return 'Please write a message.';
      if (value.length < 10) return 'Give me a bit more context (at least 10 characters).';
      return '';
    },
  };

  const fieldNames = Object.keys(rules);
  const touched = new Set();
  const inputFor = (name) => form.elements[name];

  /* Pre-select radio or pre-fill message if arriving via contact.html?topic=... */
  const params = new URLSearchParams(window.location.search);
  const urlTopic = (params.get('topic') || '').trim();
  const topicRadios = Array.from(form.querySelectorAll('input[name="topic"]'));

  if (urlTopic) {
    const matchedRadio = topicRadios.find((r) => r.value.toLowerCase() === urlTopic.toLowerCase());
    if (matchedRadio) {
      matchedRadio.checked = true;
    } else {
      customUrlTopic = urlTopic;
      const msgInput = inputFor('message');
      if (msgInput && !msgInput.value) {
        msgInput.value = `Hi Fikayomi — I'd love to talk about ${urlTopic}. `;
      }
    }
  }

  topicRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      customUrlTopic = '';
    });
  });

  function setFieldError(name, message) {
    const input = inputFor(name);
    if (!input) return;
    const wrapper = input.closest('.field');
    const errorEl = document.getElementById(`${name}-error`);

    wrapper.classList.toggle('is-invalid', message !== '');
    wrapper.classList.toggle('is-valid', message === '');
    input.setAttribute('aria-invalid', String(message !== ''));
    if (errorEl) errorEl.textContent = message;
  }

  function validateField(name) {
    const input = inputFor(name);
    const message = rules[name](input.value.trim());
    setFieldError(name, message);
    return message;
  }

  function resetField(name) {
    const input = inputFor(name);
    input.closest('.field').classList.remove('is-invalid', 'is-valid');
    input.removeAttribute('aria-invalid');
    const errorEl = document.getElementById(`${name}-error`);
    if (errorEl) errorEl.textContent = '';
  }

  function updateCounter() {
    const length = inputFor('message').value.length;
    counter.textContent = `${length} / ${MAX_MESSAGE}`;
    counter.classList.toggle('is-near', length > MAX_MESSAGE * 0.9);
  }

  function setLoading(loading) {
    isSubmitting = loading;
    form.setAttribute('aria-busy', String(loading));
    if (submitBtn) {
      submitBtn.disabled = loading;
      submitBtn.classList.toggle('is-loading', loading);
    }
    if (submitLabel) {
      submitLabel.textContent = loading ? 'Sending…' : 'Send message';
    }
  }

  function shakeCard() {
    if (!card) return;
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  }

  function populateFallback({ name, email, topic, message }) {
    const subject = `[${topic}] — ${name}`;
    const body = `${message}\n\n—\nFrom: ${name}\nReply to: ${email}\nTopic: ${topic}`;
    lastPlainDraft = `To: ${TO_EMAIL}\nSubject: ${subject}\n\n${body}`;

    if (fallbackMailto) {
      fallbackMailto.href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    if (fallbackGmail) {
      fallbackGmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TO_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    if (fallbackBox) fallbackBox.hidden = false;
  }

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

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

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
      if (fallbackBox) fallbackBox.hidden = true;
      inputFor(errors[0].name).focus();
      shakeCard();
      return;
    }

    alertBox.hidden = true;
    if (fallbackBox) fallbackBox.hidden = true;

    const name = inputFor('name').value.trim();
    const email = inputFor('email').value.trim();
    const message = inputFor('message').value.trim();
    const website = inputFor('website') ? inputFor('website').value : '';
    const topicEl = form.querySelector('input[name="topic"]:checked');
    const topic = customUrlTopic || (topicEl ? topicEl.value : 'Portfolio enquiry');

    setLoading(true);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, topic, message, website }),
      });

      const payload = await response.json().catch(() => ({}));

      if (response.ok && payload.ok) {
        const firstName = name.split(/\s+/)[0];
        if (successMeta) successMeta.textContent = `Delivered · ${topic}`;
        successText.textContent = `Thanks, ${firstName}! Your message has been delivered straight to ${TO_EMAIL} — I'll reply to ${email} within 24–48 hours.`;

        form.hidden = true;
        successPanel.hidden = false;
        successPanel.focus();

        if (window.FikPortfolio && window.FikPortfolio.toast) {
          window.FikPortfolio.toast('Message sent to Fikayomi!');
        }
        return;
      }

      if (response.status === 400 && payload.fields) {
        const serverFields = Object.keys(payload.fields);
        serverFields.forEach((field) => {
          touched.add(field);
          setFieldError(field, payload.fields[field]);
        });
        alertBox.textContent = payload.error || 'Please check the highlighted fields and try again.';
        alertBox.hidden = false;
        if (serverFields[0] && inputFor(serverFields[0])) {
          inputFor(serverFields[0]).focus();
        }
        shakeCard();
        return;
      }

      alertBox.textContent = payload.error || 'Could not reach the mail server right now.';
      alertBox.hidden = false;
      populateFallback({ name, email, topic, message });
      shakeCard();
    } catch {
      alertBox.textContent = window.location.protocol === 'file:'
        ? 'Direct sending runs on the deployed site (or via `vercel dev`). Use one of the options below for now.'
        : 'Network error — could not send your message right now. Try again or use a quick fallback below.';
      alertBox.hidden = false;
      populateFallback({ name, email, topic, message });
      shakeCard();
    } finally {
      setLoading(false);
    }
  });

  if (fallbackCopy) {
    fallbackCopy.addEventListener('click', async () => {
      if (!lastPlainDraft) return;
      if (window.FikPortfolio && window.FikPortfolio.copyText) {
        await window.FikPortfolio.copyText(lastPlainDraft);
        window.FikPortfolio.toast('Message copied to clipboard.');
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lastPlainDraft);
      }
    });
  }

  sendAnother.addEventListener('click', () => {
    form.reset();
    customUrlTopic = '';
    touched.clear();
    fieldNames.forEach(resetField);
    alertBox.hidden = true;
    if (fallbackBox) fallbackBox.hidden = true;
    updateCounter();
    successPanel.hidden = true;
    form.hidden = false;
    inputFor('name').focus();
  });

  updateCounter();
})();
