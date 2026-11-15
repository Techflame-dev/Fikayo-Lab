/* ==========================================================================
   FIKAYO.LAB — shared behaviour for every page
   Theme toggle · mobile navigation · scroll effects · page transitions ·
   split-letter headlines · typewriter · count-up stats · live clock ·
   custom cursor · toast notifications
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* Safe wrappers: storage can be blocked (private mode, strict settings). */
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (error) { /* ignore */ }
    },
  };

  /* ---------------------------------------------------------------------
     Toast notifications (used by every page script through window.FikLab)
     --------------------------------------------------------------------- */
  const toastRegion = document.createElement('div');
  toastRegion.className = 'toast-region';
  toastRegion.setAttribute('role', 'status');
  toastRegion.setAttribute('aria-live', 'polite');
  body.append(toastRegion);

  function toast(message, duration = 3600) {
    const item = document.createElement('div');
    item.className = 'toast';
    item.textContent = message;
    toastRegion.append(item);
    requestAnimationFrame(() => requestAnimationFrame(() => item.classList.add('is-in')));
    setTimeout(() => {
      item.classList.remove('is-in');
      setTimeout(() => item.remove(), 450);
    }, duration);
  }

  /* ---------------------------------------------------------------------
     Theme toggle (dark / light), remembered in localStorage
     --------------------------------------------------------------------- */
  const THEME_KEY = 'fiklab-theme';
  const themeToggle = document.querySelector('.theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#f2eee3' : '#0e0e0c');
    if (themeToggle) {
      const next = theme === 'light' ? 'dark' : 'light';
      themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
      themeToggle.setAttribute('title', `Switch to ${next} theme`);
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      const swap = () => {
        applyTheme(next);
        storage.set(THEME_KEY, next);
      };

      // Circular reveal from the button where the View Transitions API exists.
      if (!document.startViewTransition || reducedMotion.matches) {
        swap();
        return;
      }
      const rect = themeToggle.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const transition = document.startViewTransition(swap);
      transition.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    });
  }

  /* ---------------------------------------------------------------------
     Mobile navigation
     --------------------------------------------------------------------- */
  const navToggle = document.querySelector('.nav-toggle');

  function setNav(open) {
    if (!navToggle) return;
    body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    const label = navToggle.querySelector('.sr-only');
    if (label) label.textContent = open ? 'Close menu' : 'Open menu';
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => setNav(!body.classList.contains('nav-open')));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && body.classList.contains('nav-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', (event) => {
      if (event.matches) setNav(false);
    });
  }

  /* ---------------------------------------------------------------------
     Scroll: header state, reading-progress bar, back-to-top
     --------------------------------------------------------------------- */
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');
  let scrollTicking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (progressBar) progressBar.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : '0');
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(onScroll);
      scrollTicking = true;
    }
  }, { passive: true });
  onScroll();

  document.querySelectorAll('.to-top').forEach((button) => {
    button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  });

  /* ---------------------------------------------------------------------
     Split-letter headlines: <h1 data-split>About me</h1>
     Screen readers get the plain text; letters are decorative.
     --------------------------------------------------------------------- */
  function splitText(element) {
    const text = element.textContent.trim();
    const readable = document.createElement('span');
    readable.className = 'sr-only';
    readable.textContent = text;

    const visual = document.createElement('span');
    visual.className = 'split';
    visual.setAttribute('aria-hidden', 'true');

    let index = 0;
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        visual.append(' ');
        return;
      }
      const word = document.createElement('span');
      word.className = 'word';
      for (const letter of part) {
        const char = document.createElement('span');
        char.className = /[,.;:]/.test(letter) ? 'char char--punct' : 'char';
        char.textContent = letter;
        char.style.setProperty('--i', index++);
        word.append(char);
      }
      visual.append(word);
    });

    element.replaceChildren(readable, visual);
    element.classList.add('is-split');
  }

  document.querySelectorAll('[data-split]').forEach(splitText);

  /* ---------------------------------------------------------------------
     Typewriter word rotator: <span data-rotate="builds, designs">builds</span>
     --------------------------------------------------------------------- */
  document.querySelectorAll('[data-rotate]').forEach((element) => {
    const words = element.dataset.rotate.split(',').map((word) => word.trim()).filter(Boolean);
    if (words.length < 2 || reducedMotion.matches) return;

    let wordIndex = 0;
    let length = words[0].length;
    let deleting = true;

    function tick() {
      const word = words[wordIndex];
      if (deleting) {
        length -= 1;
        element.textContent = word.slice(0, length);
        if (length === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(tick, 260);
          return;
        }
        setTimeout(tick, 45);
        return;
      }
      length += 1;
      element.textContent = word.slice(0, length);
      if (length === word.length) {
        deleting = true;
        setTimeout(tick, 1900);
        return;
      }
      setTimeout(tick, 90);
    }

    setTimeout(tick, 2400);
  });

  /* ---------------------------------------------------------------------
     Scroll reveal + count-up numbers (IntersectionObserver)
     --------------------------------------------------------------------- */
  function countUp(element) {
    const target = parseInt(element.dataset.count, 10) || 0;
    const pad = parseInt(element.dataset.pad || '0', 10);
    const suffix = element.dataset.suffix || '';
    const format = (value) => String(value).padStart(pad, '0') + suffix;

    if (reducedMotion.matches) {
      element.textContent = format(target);
      return;
    }
    const start = performance.now();
    const duration = 1500;
    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = format(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const revealTargets = document.querySelectorAll('[data-reveal]');
  const countTargets = document.querySelectorAll('[data-count]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach((element) => revealObserver.observe(element));

    const countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    countTargets.forEach((element) => countObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------------------
     Live clock + current year
     --------------------------------------------------------------------- */
  const clocks = document.querySelectorAll('[data-clock]');
  function updateClock() {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    clocks.forEach((clock) => { clock.textContent = time; });
  }
  if (clocks.length) {
    updateClock();
    setInterval(updateClock, 1000);
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  /* ---------------------------------------------------------------------
     Colour flood that starts where the pointer enters a card
     --------------------------------------------------------------------- */
  document.querySelectorAll('.room-card').forEach((card) => {
    card.addEventListener('pointerenter', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });

  /* ---------------------------------------------------------------------
     Page transitions: drop the lime curtain, then navigate
     --------------------------------------------------------------------- */
  if (!reducedMotion.matches) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if ((link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      if (link.hasAttribute('data-simulated')) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      if (!/(\.html?|\/)$/.test(url.pathname)) return;

      event.preventDefault();
      setNav(false);
      body.classList.add('is-leaving');
      setTimeout(() => { window.location.href = url.href; }, 430);
    });

    // Coming "back" restores the page from cache with the curtain down — lift it.
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) body.classList.remove('is-leaving');
    });
  }

  /* ---------------------------------------------------------------------
     Custom cursor (mouse / trackpad only)
     --------------------------------------------------------------------- */
  if (finePointer.matches && !reducedMotion.matches) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span class="cursor-dot"></span><span class="cursor-label"></span>';
    body.append(cursor);

    const label = cursor.querySelector('.cursor-label');
    let targetX = -100;
    let targetY = -100;
    let x = targetX;
    let y = targetY;

    window.addEventListener('pointermove', (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!cursor.classList.contains('is-visible')) {
        x = targetX;
        y = targetY;
        cursor.classList.add('is-visible');
      }
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));

    document.addEventListener('pointerover', (event) => {
      const labelled = event.target.closest('[data-cursor]');
      const typing = event.target.closest('input:not([type="checkbox"]):not([type="radio"]), textarea, select');
      const interactive = event.target.closest('a, button, label, summary, [role="button"]');
      const text = labelled ? labelled.dataset.cursor : '';
      label.textContent = text;
      cursor.classList.toggle('has-label', Boolean(text));
      cursor.classList.toggle('is-text', Boolean(typing) && !text);
      cursor.classList.toggle('is-hover', Boolean(interactive) && !text && !typing);
    });

    (function follow() {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      requestAnimationFrame(follow);
    })();
  }

  /* Public helpers for the page scripts */
  window.FikLab = { toast, storage, reducedMotion };
})();
