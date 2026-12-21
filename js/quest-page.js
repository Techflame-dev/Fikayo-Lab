/* ==========================================================================
   FIKAYOMI. — Dedicated Side Quest Page Lightbox
   Click any phone or desktop screen on quests/*.html to inspect full-size
   with prev/next buttons and keyboard ArrowLeft / ArrowRight navigation
   ========================================================================== */
(function () {
  'use strict';

  const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const dialog = document.getElementById('quest-lightbox');
  if (!triggers.length || !dialog) return;

  const stage = dialog.querySelector('[data-lb-stage]');
  const img = dialog.querySelector('[data-lb-img]');
  const urlEl = dialog.querySelector('[data-lb-url]');
  const titleEl = dialog.querySelector('[data-lb-title]');
  const descEl = dialog.querySelector('[data-lb-desc]');
  const countEl = dialog.querySelector('[data-lb-count]');
  const kindEl = dialog.querySelector('[data-lb-kind]');
  const prevBtn = dialog.querySelector('[data-lb-prev]');
  const nextBtn = dialog.querySelector('[data-lb-next]');
  const closeBtn = dialog.querySelector('.dialog-close');

  const items = triggers.map((el) => ({
    src: el.dataset.lightboxSrc,
    kind: el.dataset.lightboxKind || 'web',
    url: el.dataset.lightboxUrl || '',
    title: el.dataset.lightboxTitle || '',
    desc: el.dataset.lightboxDesc || '',
  }));

  let active = 0;

  function show(index) {
    active = (index + items.length) % items.length;
    const item = items[active];
    if (stage) stage.dataset.kind = item.kind;
    if (urlEl) urlEl.textContent = item.url;
    if (img) {
      img.src = item.src;
      img.alt = item.title;
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
    }
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (countEl) countEl.textContent = `${active + 1} / ${items.length}`;
    if (kindEl) kindEl.textContent = item.kind === 'phone' ? 'Mobile · ← / →' : 'Desktop · ← / →';
  }

  function openAt(index) {
    show(index);
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
  }

  function close() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  triggers.forEach((el, idx) => {
    el.addEventListener('click', () => openAt(idx));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => show(active - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => show(active + 1));
  if (closeBtn) closeBtn.addEventListener('click', close);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });
  document.addEventListener('keydown', (e) => {
    if (!dialog.open) return;
    if (e.key === 'ArrowRight') show(active + 1);
    else if (e.key === 'ArrowLeft') show(active - 1);
  });
})();
