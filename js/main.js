/* ==========================================================================
   FIKAYOMI. — shared behaviour for every page
   Theme toggle · mobile navigation · scroll effects · page transitions ·
   split-letter headlines · typewriter · count-up stats · Lagos WAT clock ·
   one-click copy email · custom cursor · toast notifications
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (error) { /* ignore */ }
    },
  };

  /* ---------------------------------------------------------------------
     Toast notifications
     --------------------------------------------------------------------- */
  const toastRegion = document.createElement('div');
  toastRegion.className = 'toast-region';
  toastRegion.setAttribute('role', 'status');
  toastRegion.setAttribute('aria-live', 'polite');
  body.append(toastRegion);

  function toast(message, duration = 3200) {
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
     Clipboard helper + [data-copy-email] buttons
     --------------------------------------------------------------------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    }
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    let timer = 0;
    const labelEl = btn.querySelector('[data-copy-label]');
    const iconEl = btn.querySelector('[data-copy-icon]');
    const originalLabel = labelEl ? labelEl.textContent : '';
    const originalIcon = iconEl ? iconEl.textContent : '';

    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail || 'fikayomishonuyi@gmail.com';
      await copyText(email);
      toast(`Copied ${email}`);
      btn.classList.add('is-copied');
      if (labelEl) labelEl.textContent = 'Copied to clipboard';
      if (iconEl) iconEl.textContent = '✓';
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove('is-copied');
        if (labelEl) labelEl.textContent = originalLabel;
        if (iconEl) iconEl.textContent = originalIcon;
      }, 2200);
    });
  });

  /* ---------------------------------------------------------------------
     Theme toggle (dark / light), remembered in localStorage
     --------------------------------------------------------------------- */
  const THEME_KEY = 'fikayomi-theme';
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
      }).catch(() => { });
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
     Split-letter headlines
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
     Typewriter word rotator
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

    setTimeout(tick, 2200);
  });

  /* ---------------------------------------------------------------------
     Scroll reveal + count-up numbers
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
    const duration = 1400;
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
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    revealTargets.forEach((element) => revealObserver.observe(element));

    const countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.55 });
    countTargets.forEach((element) => countObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------------------
     Live Lagos, Nigeria (WAT) clock + current year
     --------------------------------------------------------------------- */
  const clocks = document.querySelectorAll('[data-clock]');
  const lagosFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  function updateClock() {
    const time = `${lagosFmt.format(new Date())} WAT`;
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
     Pointer-origin colour flood on room cards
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

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      const lastSegment = url.pathname.split('/').pop() || '';
      if (lastSegment.includes('.') && !/\.html?$/i.test(lastSegment)) return;

      event.preventDefault();
      setNav(false);
      body.classList.add('is-leaving');
      setTimeout(() => { window.location.href = url.href; }, 400);
    });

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

  /* ---------------------------------------------------------------------
     Sticky work card stack depth (index.html)
     --------------------------------------------------------------------- */
  const stackCards = Array.from(document.querySelectorAll('.wstack-card'));
  if (stackCards.length > 1 && !reducedMotion.matches) {
    let stackTicking = false;
    const mqStack = window.matchMedia('(min-width: 960px) and (min-height: 680px)');

    function updateStack() {
      stackTicking = false;
      if (!mqStack.matches) {
        stackCards.forEach((card) => {
          card.style.transform = '';
          card.style.setProperty('--dim', '0');
        });
        return;
      }
      for (let i = 0; i < stackCards.length - 1; i += 1) {
        const card = stackCards[i];
        const next = stackCards[i + 1];
        const cardRect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, (cardRect.bottom - nextRect.top) / Math.max(240, cardRect.height * 0.9)));
        const scale = (1 - overlap * 0.055).toFixed(4);
        const dim = (overlap * 0.34).toFixed(3);
        card.style.transform = overlap > 0.002 ? `scale(${scale})` : '';
        card.style.setProperty('--dim', dim);
      }
      const last = stackCards[stackCards.length - 1];
      last.style.transform = '';
      last.style.setProperty('--dim', '0');
    }

    const requestStackUpdate = () => {
      if (!stackTicking) {
        stackTicking = true;
        requestAnimationFrame(updateStack);
      }
    };

    window.addEventListener('scroll', requestStackUpdate, { passive: true });
    window.addEventListener('resize', requestStackUpdate, { passive: true });
    updateStack();
  }

  /* ---------------------------------------------------------------------
     Journey Map — pinned chaptered cosine wave (>=900px) + vertical
     scroll-drawn rail (<900px), zero external dependencies
     --------------------------------------------------------------------- */
  const journeySection = document.querySelector('.journey');
  if (journeySection && !reducedMotion.matches) {
    const list = journeySection.querySelector('.jline');
    const steps = Array.from(list ? list.querySelectorAll('.jstep') : []);
    const wrap = journeySection.querySelector('[data-jscene-wrap]');
    const scene = journeySection.querySelector('[data-jscene]');

    if (steps.length > 1 && wrap && scene) {
      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
      const data = steps.map((li) => ({
        year: li.querySelector('.jstep__y').textContent.trim(),
        title: li.querySelector('h3').textContent.trim(),
        text: li.querySelector('p').textContent.trim(),
        chapter: li.dataset.chapter || '',
        chapterName: li.dataset.chapterName || '',
        label: li.dataset.label || '',
        tags: (li.dataset.tags || '').split('|').filter(Boolean),
        href: li.dataset.href || '',
        hrefLabel: li.dataset.hrefLabel || '',
        now: li.classList.contains('is-now'),
      }));
      const last = data.length - 1;

      // Exact cosine wave sampled into a polyline so arc lengths match every year stop
      const S = 380;
      const A = 60;
      const MID = 115;
      const H = 240;
      const LEAD = S * 0.6;
      const PAD = 40;
      const STEP = 6;
      const x0 = PAD + LEAD;
      const xEnd = x0 + last * S + LEAD;
      const W = xEnd + PAD;

      const pts = [];
      for (let x = PAD; x <= xEnd; x += STEP) {
        pts.push([x, MID + A * Math.cos((Math.PI * (x - x0)) / S)]);
      }
      const cum = [0];
      for (let i = 1; i < pts.length; i++) {
        cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      }
      const total = cum[cum.length - 1];

      const at = (x) => {
        const f = (x - PAD) / STEP;
        const i = clamp(Math.floor(f), 0, pts.length - 2);
        const t = f - i;
        return {
          len: cum[i] + (cum[i + 1] - cum[i]) * t,
          x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t,
          y: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t,
        };
      };

      const d = 'M' + pts.map((pt) => `${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' L');
      const nodesMarkup = data.map((s, i) => {
        const cx = x0 + i * S;
        const cy = i % 2 ? MID - A : MID + A;
        const ly = i % 2 ? cy - 24 : cy + 38;
        return `<g class="jnode-hit" data-jnode="${i}" role="button" tabindex="0" aria-label="Jump to ${s.year} — ${s.title}">` +
          `<circle class="jnode-ring" cx="${cx}" cy="${cy}" r="22"/>` +
          `<circle class="jnode" cx="${cx}" cy="${cy}" r="7"/>` +
          `<text class="jlabel" x="${cx}" y="${ly}" text-anchor="middle">${s.year}</text>` +
          `</g>`;
      }).join('');

      scene.innerHTML = `
        <div class="jscene__stage">
          <div class="jscene__top">
            <span class="jscene__chapter"><i aria-hidden="true"></i><b class="js-jchap"></b>·<span class="js-jname"></span></span>
            <div class="jscene__right">
              <span class="jscene__counter"><b class="js-jcount">01</b> / ${String(data.length).padStart(2, '0')}</span>
              <div class="jscene__arrows">
                <button class="jscene__arrow" type="button" data-jprev aria-label="Previous year">←</button>
                <button class="jscene__arrow" type="button" data-jnext aria-label="Next year">→</button>
              </div>
            </div>
          </div>
          <div class="jscene__wave">
            <svg class="jwave" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
              <path class="jwave__ghost" d="${d}"/>
              <path class="jwave__draw" d="${d}" stroke-dasharray="0 ${total.toFixed(1)}"/>
              ${nodesMarkup}
              <circle class="jwave__head" r="9"/>
            </svg>
          </div>
          <div class="jscene__body js-jbody" aria-live="polite">
            <div>
              <div class="jscene__year js-jyear"></div>
              <p class="jscene__title js-jtitle"></p>
            </div>
            <div>
              <p class="jscene__text js-jtext"></p>
              <div class="jscene__tags js-jtags"></div>
              <a class="text-link jscene__link js-jlink" href="/about#journey" hidden></a>
            </div>
          </div>
          <div class="jscene__ghost js-jghost" aria-hidden="true"></div>
        </div>
        <a class="jscene__skip" href="#quests">Skip to Side Quests <span aria-hidden="true">↓</span></a>`;

      const svg = scene.querySelector('.jwave');
      const wave = scene.querySelector('.jscene__wave');
      const draw = scene.querySelector('.jwave__draw');
      const head = scene.querySelector('.jwave__head');
      const nodeEls = Array.from(scene.querySelectorAll('.jnode'));
      const labelEls = Array.from(scene.querySelectorAll('.jlabel'));
      const bodyWrap = scene.querySelector('.js-jbody');
      const ui = {
        chap: scene.querySelector('.js-jchap'),
        name: scene.querySelector('.js-jname'),
        count: scene.querySelector('.js-jcount'),
        year: scene.querySelector('.js-jyear'),
        title: scene.querySelector('.js-jtitle'),
        text: scene.querySelector('.js-jtext'),
        tags: scene.querySelector('.js-jtags'),
        link: scene.querySelector('.js-jlink'),
        ghost: scene.querySelector('.js-jghost'),
      };

      const makeSpan = (text, cls) => {
        const el = document.createElement('span');
        el.textContent = text;
        if (cls) el.className = cls;
        return el;
      };

      let shown = -1;
      function show(i, animate) {
        if (i === shown) return;
        shown = i;
        const s = data[i];
        ui.chap.textContent = `Chapter ${s.chapter} `;
        ui.name.textContent = ` ${s.chapterName}`;
        ui.count.textContent = String(i + 1).padStart(2, '0');
        ui.year.textContent = s.year;
        ui.year.classList.toggle('is-now', s.now);
        ui.ghost.textContent = s.year;
        ui.title.textContent = s.title;
        ui.text.textContent = s.text;

        ui.tags.replaceChildren();
        if (s.tags.length) {
          if (s.label) ui.tags.append(makeSpan(s.label, 'jscene__tag-label'));
          s.tags.forEach((t) => ui.tags.append(makeSpan(t)));
        }
        if (s.now) {
          const now = makeSpan('Now', 'is-now');
          now.prepend(Object.assign(document.createElement('i'), { className: 'pulse' }));
          ui.tags.append(now);
        }

        if (s.href && s.hrefLabel) {
          ui.link.href = s.href;
          ui.link.textContent = s.hrefLabel;
          ui.link.hidden = false;
        } else {
          ui.link.hidden = true;
        }

        nodeEls.forEach((n, k) => {
          n.classList.toggle('is-past', k < i);
          n.classList.toggle('is-current', k === i);
        });
        labelEls.forEach((n, k) => {
          n.classList.toggle('is-past', k < i);
          n.classList.toggle('is-current', k === i);
        });

        if (animate) {
          bodyWrap.classList.remove('is-animating');
          ui.ghost.classList.remove('is-animating');
          void bodyWrap.offsetWidth;
          bodyWrap.classList.add('is-animating');
          ui.ghost.classList.add('is-animating');
        }
      }

      function renderWave(p, animate) {
        const x = x0 + p * S;
        const pt = at(x);
        draw.setAttribute('stroke-dasharray', `${pt.len.toFixed(1)} ${total.toFixed(1)}`);
        head.setAttribute('cx', pt.x.toFixed(1));
        head.setAttribute('cy', pt.y.toFixed(1));
        const vw = wave.clientWidth || window.innerWidth;
        const tx = clamp(vw * 0.42 - x, Math.min(0, vw - W), 0);
        svg.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
        show(clamp(Math.floor(p + 0.2), 0, last), animate);
      }

      function scrollToYear(index) {
        const idx = clamp(index, 0, last);
        const runway = Math.max(1, wrap.offsetHeight - window.innerHeight);
        const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
        const raw = (idx / last) * 0.92;
        window.scrollTo({ top: Math.round(wrapTop + raw * runway), behavior: 'smooth' });
      }

      scene.querySelectorAll('[data-jnode]').forEach((node) => {
        const idx = Number(node.dataset.jnode);
        node.addEventListener('click', () => scrollToYear(idx));
        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            scrollToYear(idx);
          }
        });
      });

      const prevBtn = scene.querySelector('[data-jprev]');
      const nextBtn = scene.querySelector('[data-jnext]');
      if (prevBtn) prevBtn.addEventListener('click', () => scrollToYear(Math.max(0, shown - 1)));
      if (nextBtn) nextBtn.addEventListener('click', () => scrollToYear(Math.min(last, shown + 1)));

      const desktopMQ = window.matchMedia('(min-width: 900px)');
      let targetP = 0;
      let currentP = 0;
      let rafId = 0;

      function computeTargetP() {
        const rect = wrap.getBoundingClientRect();
        const runway = Math.max(1, wrap.offsetHeight - window.innerHeight);
        const raw = clamp(-rect.top / runway, 0, 1);
        return clamp(raw / 0.92, 0, 1) * last;
      }

      function tickScene() {
        rafId = 0;
        const diff = targetP - currentP;
        if (Math.abs(diff) < 0.001) {
          currentP = targetP;
          renderWave(currentP, true);
          return;
        }
        currentP += diff * 0.16;
        renderWave(currentP, true);
        rafId = requestAnimationFrame(tickScene);
      }

      function updateVerticalRail() {
        const rect = list.getBoundingClientRect();
        const vh = window.innerHeight;
        const triggerY = vh * 0.68;
        const progress = clamp((triggerY - rect.top) / Math.max(1, rect.height), 0, 1);
        list.style.setProperty('--fill', progress.toFixed(4));
        steps.forEach((step) => {
          step.classList.toggle('is-on', step.getBoundingClientRect().top <= triggerY);
        });
      }

      function onScroll() {
        if (desktopMQ.matches) {
          targetP = computeTargetP();
          if (!rafId) rafId = requestAnimationFrame(tickScene);
        } else {
          updateVerticalRail();
        }
      }

      function syncMode() {
        if (desktopMQ.matches) {
          journeySection.classList.add('is-scene');
          journeySection.classList.remove('is-live');
          steps.forEach((s) => s.classList.remove('is-on'));
          shown = -1;
          targetP = computeTargetP();
          currentP = targetP;
          renderWave(currentP, false);
        } else {
          journeySection.classList.remove('is-scene');
          journeySection.classList.add('is-live');
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          updateVerticalRail();
        }
      }

      syncMode();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', () => {
        if (desktopMQ.matches) {
          targetP = computeTargetP();
          renderWave(currentP, false);
        } else {
          updateVerticalRail();
        }
      }, { passive: true });
      if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', syncMode);
      else if (desktopMQ.addListener) desktopMQ.addListener(syncMode);
    }
  }

  window.FikPortfolio = { toast, storage, reducedMotion, copyText };
})();
