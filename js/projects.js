/* ==========================================================================
   FIKAYO.LAB — Projects page
   Category filter · case-study dialog with a screen gallery, built from
   the PROJECTS data array · simulated links
   ========================================================================== */
(function () {
  'use strict';

  const toast = (message) => window.FikLab && window.FikLab.toast(message);
  const IMG = 'assets/images/projects/';

  /* Detailed case-study data. Cards in the HTML hold the summary;
     this array feeds the dialog when a project is opened. */
  const PROJECTS = [
    {
      id: 'yklc',
      title: 'Y.K.L.C. 2027',
      meta: 'Design & development · 2026 · Multi-page website',
      screens: [`${IMG}yklc.jpg`, `${IMG}yklc/desk-1.jpg`, `${IMG}yklc/desk-2.jpg`, `${IMG}yklc/desk-3.jpg`, `${IMG}yklc/phone-0.jpg`],
      description: 'The website for the Young Kingdom Leaders Conference, a yearly platform raising young people who are spiritually grounded, intellectually prepared and purpose-driven. The first edition takes place on Saturday, 2 January 2027, and the site tells the story behind it, introduces the speakers and the programme, and turns visitors into attendees, volunteers and partners.',
      features: [
        'A live countdown to the first edition, right in the hero',
        'Free registration in about two minutes, ending with a digital ticket and QR code',
        'The 2027 theme, Rooted, Equipped & Deployed, told as nine outcomes in three layers',
        'Date and venue designed as an "admit one" ticket, plus volunteer, ambassador and partner sign-ups',
      ],
      stack: ['Next.js', 'React'],
      challenge: 'A brand-new conference has no past editions to point to, so the site has to earn trust through its vision, speakers and theme, and make signing up feel effortless.',
      live: { label: 'yklcglobal.com.ng', href: 'https://www.yklcglobal.com.ng/' },
    },
    {
      id: 'natforge360',
      title: 'NatForge360°',
      meta: 'Design & development · 2026 · Website',
      screens: [`${IMG}natforge360.jpg`, `${IMG}natforge360/desk-1.jpg`, `${IMG}natforge360/desk-2.jpg`, `${IMG}natforge360/desk-4.jpg`, `${IMG}natforge360/phone-0.jpg`],
      description: 'A website for a nation-building organisation working with governments, institutions and communities. Instead of dense reports and stock photography, the site makes one idea visual: 360°, all the way round.',
      features: [
        'A ticked 360° dial in the hero that counts its way round',
        'A live Lagos clock with an "open for conversations" status',
        'A six-stage approach drawn as a circle, not a funnel',
        'A corner ring that shows scroll progress in degrees',
      ],
      stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
      challenge: 'Place identity and institutional development are hard to picture, so the brand needed one strong visual idea to carry it.',
      live: { label: 'natforge360.vercel.app', href: 'https://natforge360.vercel.app/' },
    },
    {
      id: 'suulola-akinkunmi',
      title: 'Suulola Akinkunmi',
      meta: 'Design & development · 2026 · Website',
      screens: [`${IMG}suulola-akinkunmi.jpg`, `${IMG}suulola-akinkunmi/desk-1.jpg`, `${IMG}suulola-akinkunmi/desk-3.jpg`, `${IMG}suulola-akinkunmi/desk-4.jpg`, `${IMG}suulola-akinkunmi/phone-0.jpg`],
      description: 'The official site of Suulola Akinkunmi Ademola: lawyer, TEDx speaker, founder of Talk Tribe and author. Three careers live on one site, and every visitor is pointed to the same few actions: book a talk, join Talk Tribe or buy the book.',
      features: [
        'Credentials up front, with a live "accepting keynote inquiries" card',
        'Impact in numbers: 200+ stages and 100k+ people reached',
        'Flagship movements, each with its own application path',
        'Full SEO metadata so every shared link previews properly',
      ],
      stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
      challenge: 'Event organisers, legal contacts and young speakers all land on the same homepage looking for different things.',
      live: { label: 'suulola-akinkunmi.vercel.app', href: 'https://suulola-akinkunmi.vercel.app/' },
    },
    {
      id: 'famawode',
      title: 'O. Famawode',
      meta: 'Design & development · 2026 · Website',
      screens: [`${IMG}famawode.jpg`, `${IMG}famawode/desk-1.jpg`, `${IMG}famawode/desk-3.jpg`, `${IMG}famawode/desk-4.jpg`, `${IMG}famawode/phone-1.jpg`],
      description: 'A personal site for Oluwaferanmi Famawode, leadership strategist, speaker and author. It reads like a well-made book, with warm paper tones and editorial serif type, while every page leads to the same actions: book a talk, read the books or join the Leadership Academy.',
      features: [
        'Leadership Academy enrolment right above the headline',
        'A bookshelf of published works with details for each title',
        'Impact in numbers: 100k+ young lives reached',
        'A monthly newsletter sign-up',
      ],
      stack: ['React', 'Vite', 'Tailwind CSS'],
      challenge: 'Warmth and authority: the audience is young people but the bookers are institutions, so the tone had to reach both.',
      live: { label: 'meetoluwaferanmifamawode.cv', href: 'https://www.meetoluwaferanmifamawode.cv/' },
    },
  ];

  /* ---------------------------------------------------------------------
     Filtering
     --------------------------------------------------------------------- */
  const grid = document.querySelector('[data-project-grid]');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.project-card'));
  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  const resultCount = document.querySelector('[data-result-count]');

  const categoriesOf = (card) => card.dataset.category.split(' ');
  const matches = (card, filter) => filter === 'all' || categoriesOf(card).includes(filter);

  // Keep the chip counts honest by computing them from the cards.
  chips.forEach((chip) => {
    const count = cards.filter((card) => matches(card, chip.dataset.filter)).length;
    const badge = chip.querySelector('.chip-count');
    if (badge) badge.textContent = count;
  });

  function applyFilter(filter) {
    let shown = 0;
    cards.forEach((card) => {
      const visible = matches(card, filter);
      card.hidden = !visible;
      card.classList.remove('is-entering');
      if (visible) {
        card.classList.add('is-visible'); // skip the scroll-reveal state
        void card.offsetWidth; // restart the entrance animation
        card.style.setProperty('--enter-delay', `${shown * 80}ms`);
        card.classList.add('is-entering');
        shown += 1;
      }
    });
    chips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter)));
    if (resultCount) {
      resultCount.textContent = `Showing ${shown} of ${cards.length} project${cards.length === 1 ? '' : 's'}`;
    }
  }

  chips.forEach((chip) => chip.addEventListener('click', () => applyFilter(chip.dataset.filter)));

  /* ---------------------------------------------------------------------
     Case-study dialog with a screen gallery
     --------------------------------------------------------------------- */
  const dialog = document.getElementById('project-dialog');
  const field = (name) => dialog.querySelector(`[data-field="${name}"]`);

  function makeLink(link, primary) {
    const anchor = document.createElement('a');
    anchor.className = primary ? 'btn btn-primary btn-sm' : 'btn btn-sm';
    anchor.textContent = `${link.label} ↗`;
    if (link.href) {
      anchor.href = link.href;
      if (/^https?:/.test(link.href)) {
        anchor.target = '_blank';
        anchor.rel = 'noopener';
      }
    } else {
      anchor.href = '#';
      anchor.dataset.simulated = link.simulated;
    }
    return anchor;
  }

  function listItems(values) {
    return values.map((value) => {
      const item = document.createElement('li');
      item.textContent = value;
      return item;
    });
  }

  function showScreen(project, index) {
    const image = field('image');
    image.src = project.screens[index];
    image.alt = `${project.title}, screen ${index + 1} of ${project.screens.length}`;
    // Restart the fade-in each time the screen changes.
    image.style.animation = 'none';
    void image.offsetWidth;
    image.style.animation = '';
    field('thumbs').querySelectorAll('.thumb').forEach((thumb, i) => {
      thumb.setAttribute('aria-pressed', String(i === index));
    });
  }

  function buildThumbs(project) {
    return project.screens.map((src, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'thumb';
      button.setAttribute('aria-label', `Show screen ${index + 1} of ${project.screens.length}`);
      button.setAttribute('aria-pressed', String(index === 0));
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      button.append(img);
      button.addEventListener('click', () => showScreen(project, index));
      return button;
    });
  }

  function openProject(id) {
    const project = PROJECTS.find((entry) => entry.id === id);
    if (!project || !dialog) return;

    field('meta').textContent = project.meta;
    field('title').textContent = project.title;
    field('description').textContent = project.description;
    field('features').replaceChildren(...listItems(project.features));
    field('stack').replaceChildren(...listItems(project.stack));
    field('challenge').textContent = project.challenge;
    field('thumbs').replaceChildren(...buildThumbs(project));
    showScreen(project, 0);

    const links = [makeLink({ ...project.live, label: project.code ? project.live.label : `Visit ${project.live.label}` }, true)];
    if (project.code) links.push(makeLink(project.code, false));
    field('links').replaceChildren(...links);

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    dialog.scrollTop = 0;
  }

  function closeDialog() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-project]');
    if (trigger) openProject(trigger.dataset.openProject);
  });

  if (dialog) {
    dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
    // Clicking the dimmed backdrop (the <dialog> element itself) closes it.
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
  }

  /* ---------------------------------------------------------------------
     Simulated links: explain instead of navigating to "#"
     --------------------------------------------------------------------- */
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-simulated]');
    if (!link) return;
    event.preventDefault();
    toast(link.dataset.simulated || 'This link is simulated for the coursework demo.');
  });
})();
