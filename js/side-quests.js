/* ==========================================================================
   FIKAYOMI. — Side Quests page
   Inline screen-tab switcher + Prev/Next stage controls (auto browser vs
   phone bezel framing) + full breakdown dialog starting at active screen
   ========================================================================== */
(function () {
  'use strict';

  const QUESTS = [
    {
      id: 'movo',
      title: 'Movo',
      accent: '#16c784',
      meta: 'SQ—01 · Multi-currency Fintech',
      domain: 'Payments & FX',
      status: 'Active monorepo build',
      scope: 'Mobile · Web · Control · API',
      screens: [
        { src: 'assets/images/quests/movo/cover.jpg', short: 'Web', label: 'Web landing — Money that moves.', kind: 'web', url: 'movo.to' },
        { src: 'assets/images/quests/movo/onboard-1.jpg', short: 'Onboard 1', label: 'Onboarding 1/3 — Get paid from anywhere (USD · GBP · EUR)', kind: 'phone' },
        { src: 'assets/images/quests/movo/onboard-2.jpg', short: 'Onboard 2', label: 'Onboarding 2/3 — Pay bills & earn Sparks cashback', kind: 'phone' },
        { src: 'assets/images/quests/movo/onboard-3.jpg', short: 'Onboard 3', label: 'Onboarding 3/3 — Send to anyone, free', kind: 'phone' },
        { src: 'assets/images/quests/movo/unlock.jpg', short: 'PIN Lock', label: 'App Unlock — Biometric & 6-digit PIN ring', kind: 'phone' },
        { src: 'assets/images/quests/movo/home.jpg', short: 'Home', label: 'Wallet Home — Balance card, quick actions & recent payouts', kind: 'phone' },
        { src: 'assets/images/quests/movo/accounts.jpg', short: 'Accounts', label: 'Multi-Currency Accounts (NGN · USD · GBP · EUR)', kind: 'phone' },
        { src: 'assets/images/quests/movo/send.jpg', short: 'Send Sheet', label: 'Send Money Sheet — Free Movo · ₦10 banks · QR Pay', kind: 'phone' },
        { src: 'assets/images/quests/movo/convert.jpg', short: 'Convert FX', label: 'Live FX Conversion — Instant NGN ↔ USD/GBP/EUR quotes', kind: 'phone' },
        { src: 'assets/images/quests/movo/spend.jpg', short: 'Spend', label: 'Spend & Bills Hub — Airtime, Data, Power & TV', kind: 'phone' },
        { src: 'assets/images/quests/movo/activity.jpg', short: 'Activity', label: 'Activity & Statements — Multi-currency inflows & FX', kind: 'phone' },
        { src: 'assets/images/quests/movo/profile.jpg', short: 'Profile', label: 'Profile & Security — Tier status, biometrics & devices', kind: 'phone' },
        { src: 'assets/images/quests/movo/admin-overview.jpg', short: 'Admin Ops', label: 'Movo Control — Live Volume & Operations Overview', kind: 'web', url: 'control.movo.to/overview' },
        { src: 'assets/images/quests/movo/admin-tx.jpg', short: 'Ledger', label: 'Movo Control — Transactions Ledger & Fee Inspector', kind: 'web', url: 'control.movo.to/transactions' },
        { src: 'assets/images/quests/movo/admin-kyc.jpg', short: 'KYC Queue', label: 'Movo Control — NIN/BVN Compliance Review Queue', kind: 'web', url: 'control.movo.to/compliance/kyc' },
      ],
      description: 'Movo is a personal finance and cross-border payments product built for Nigerians earning internationally and spending at home. Send free to anyone on Movo, send to any Nigerian bank for a flat ₦10, hold NGN/USD/GBP/EUR side by side, and earn Sparks cashback (₦1 per Spark) on everyday bills.',
      features: [
        'NestJS + PostgreSQL + Drizzle ORM backend organised into clean modules: auth, wallets, transfers, conversions, VTU bills, KYC, notifications, and waitlist',
        'React Native / Expo mobile client with 3-story animated onboarding, biometric & 6-digit PIN ring unlock, multi-currency accounts, payment links, QR pay, receipts, and device security centre',
        'Movo Control internal operations & compliance web portal featuring role-based access (Super Admin, Operations, Compliance), NIN/BVN KYC review queues, dual-approval workflows, and audit trails',
        'Scroll-choreographed React 19 + Motion landing page plus deep architectural research across Nigerian BaaS, virtual accounts, KYC, FX, and regulatory licensing',
      ],
      design: 'Matte obsidian, clean white paper cards, and a signature emerald-green pulse — every fee is readable in one breath, with tactile mobile motion and calm financial trust.',
      stack: ['Turborepo', 'pnpm', 'NestJS', 'PostgreSQL', 'Drizzle ORM', 'React Native', 'Expo', 'React 19', 'Tailwind CSS 4', 'Motion', 'Zod'],
    },
    {
      id: 'chowza',
      title: 'Chowza',
      accent: '#ffc60a',
      meta: 'SQ—02 · Lagos Food Delivery',
      domain: 'Food-tech & Logistics',
      status: 'Runnable end-to-end demo',
      scope: '3-sided Mobile App + Web',
      screens: [
        { src: 'assets/images/quests/chowza/cover.jpg', short: 'Danfo Site', label: 'Danfo bus marketing site — Even lazy man go chop.', kind: 'web', url: 'chowza.ng' },
        { src: 'assets/images/quests/chowza/onboard-1.jpg', short: 'Stop 1', label: 'Onboarding 1/3 — Wetin you wan chop? (Load cravings onto the bus)', kind: 'phone' },
        { src: 'assets/images/quests/chowza/onboard-2.jpg', short: 'Stop 2', label: 'Onboarding 2/3 — E go reach you hot (No go-slow dispatch)', kind: 'phone' },
        { src: 'assets/images/quests/chowza/onboard-3.jpg', short: 'Stop 3', label: 'Onboarding 3/3 — Even lazy man go chop (Card · Transfer · USSD · Cash)', kind: 'phone' },
        { src: 'assets/images/quests/chowza/home.jpg', short: 'Home', label: 'Customer Home — Wetin you wan chop?', kind: 'phone' },
        { src: 'assets/images/quests/chowza/menu.jpg', short: 'Menu', label: 'Restaurant & dish details', kind: 'phone' },
        { src: 'assets/images/quests/chowza/cart.jpg', short: 'Receipt', label: 'Torn-edge paper receipt cart', kind: 'phone' },
        { src: 'assets/images/quests/chowza/tracking.jpg', short: 'Tracking', label: 'Live illustrated rider tracking — Rider dey come', kind: 'phone' },
        { src: 'assets/images/quests/chowza/login.jpg', short: '3-Role Auth', label: 'Login & Role Picker — I wan chop · I dey cook · I be rider', kind: 'phone' },
        { src: 'assets/images/quests/chowza/seller.jpg', short: 'Kitchen', label: 'Seller Kitchen Dashboard — Live orders & 7-day revenue', kind: 'phone' },
        { src: 'assets/images/quests/chowza/rider.jpg', short: 'Rider', label: 'Dispatch Rider App — Drop at door & nearby pickups', kind: 'phone' },
      ],
      description: 'Chowza reimagines Nigerian food delivery with unapologetic Lagos personality — connecting hungry customers, local kitchens, and dispatch riders inside one Expo / React Native app backed by an expressive custom UI kit.',
      features: [
        'Three complete navigation flows inside one TypeScript codebase: Customer (browse, cart, tracking), Seller (kitchen dashboard & live orders), and Dispatch Rider',
        '3-stop Danfo Bus onboarding where sky shifts from Lagos noon to red rush-hour to night as wheels spin and chosen dishes load onto the roof — dynamically reordering Home cravings',
        'Full state persistence across restarts (AuthContext, single-restaurant CartContext, FavoritesContext, expo-location AddressSheet) over an async service layer ready for live APIs',
        'Standalone zero-dependency HTML/CSS/JS marketing site where the hero itself is an interactive yellow Lagos Danfo bus with food in every window',
      ],
      design: 'The “Danfo” system: Lagos danfo yellow, receipt paper, scotch-bonnet red, ugu green, Anton poster headlines, Bricolage Grotesque prices, tactile hard-shadow Slab buttons, and zig-zag TicketEdge receipts.',
      stack: ['React Native', 'Expo', 'TypeScript', 'React Navigation', 'AsyncStorage', 'expo-location', 'Custom SVG System', 'Vanilla HTML/CSS/JS'],
    },
    {
      id: 'owli',
      title: 'OWLI',
      accent: '#ff4f12',
      meta: 'SQ—03 · Intelligent Learning Environment',
      domain: 'EdTech & Cognitive AI',
      status: 'Working preview + DB schema',
      scope: 'Next.js Web App + Postgres Schema',
      screens: [
        { src: 'assets/images/quests/owli/cover.jpg', short: 'Landing', label: 'Landing — From huh? to oh.', kind: 'web', url: 'owli.study' },
        { src: 'assets/images/quests/owli/signup.jpg', short: 'Sign Up', label: 'Split Signal-Orange Sign Up — Wake up OWLI.', kind: 'web', url: 'owli.study/signup' },
        { src: 'assets/images/quests/owli/onboarding.jpg', short: 'Onboard 1', label: 'Onboarding Welcome — Let’s set up your sky.', kind: 'web', url: 'owli.study/welcome' },
        { src: 'assets/images/quests/owli/onboarding-2.jpg', short: 'Onboard 2', label: 'Onboarding Goal Setup — 5-step personalisation', kind: 'web', url: 'owli.study/welcome' },
        { src: 'assets/images/quests/owli/tonight.jpg', short: 'Tonight', label: 'Tonight’s Session — 4 fading stars & study streak', kind: 'web', url: 'owli.study/tonight' },
        { src: 'assets/images/quests/owli/library.jpg', short: 'Library', label: 'Course Library — Real JAMB/WAEC/NECO & topic packs', kind: 'web', url: 'owli.study/library' },
        { src: 'assets/images/quests/owli/tutor.jpg', short: 'AI Tutor', label: 'Socratic AI Tutor — Ask OWLI anything, it’ll ask back', kind: 'web', url: 'owli.study/tutor' },
        { src: 'assets/images/quests/owli/practise.jpg', short: 'Practise', label: 'FSRS Active Recall & Real JAMB / WAEC / NECO Bank', kind: 'web', url: 'owli.study/practise' },
        { src: 'assets/images/quests/owli/sky-app.jpg', short: 'Night Sky', label: 'Interactive Night Sky Constellation — Predicted recall map', kind: 'web', url: 'owli.study/sky' },
        { src: 'assets/images/quests/owli/circles.jpg', short: 'Circles', label: 'Study Circles & @handle DMs — Study together', kind: 'web', url: 'owli.study/circles' },
        { src: 'assets/images/quests/owli/play.jpg', short: 'Play', label: 'OWLI Play Arcade — Moth Catch, Don’t Blink & Tic-Tac-Hoot', kind: 'web', url: 'owli.study/play' },
        { src: 'assets/images/quests/owli/me.jpg', short: 'Profile', label: 'Learner Profile — Recall calibration, streak & preferences', kind: 'web', url: 'owli.study/me' },
      ],
      description: 'OWLI is a free intelligent learning environment built around cognitive psychology rather than passive AI chat. It explains concepts at four depth Lenses, closes every explanation with active recall, schedules reviews using FSRS, and turns your memory into an interactive Night Sky.',
      features: [
        'Deterministic FSRS spaced repetition (ts-fsrs), Bloom-tagged quizzes, confidence calibration, and a unified Learner Model where each star’s brightness maps to real predicted recall',
        'Built-in social learning: private invite-code Study Circles, @handle direct messages, shared focus timers, real-time Quiz Duels, and Tic-Tac-Hoot (with unbeatable minimax AI)',
        'Integrates real educational sources: JAMB/WAEC/NECO past questions via ALOC API, Wikipedia reading mode, Open Trivia DB, and optional Anthropic live AI tutoring',
        'Full relational PostgreSQL 16 + pgvector + Row-Level Security (RLS) Drizzle schema designed for multi-tenant isolation and hybrid semantic search',
      ],
      design: '“Bone, Ink & Signal” — warm editorial bone paper, crisp black hairlines, Archivo wide display type, Instrument Serif italic counter-voice, draggable stickers, and an expressive cursor-tracking owl mark.',
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Motion', 'ts-fsrs', 'Zustand', 'Drizzle ORM', 'PostgreSQL + pgvector'],
    },
  ];

  const inlineState = new Map();

  /* ---------------------------------------------------------------------
     Inline stage tab switcher + Prev/Next arrows on each dossier card
     --------------------------------------------------------------------- */
  document.querySelectorAll('.quest-dossier').forEach((dossier) => {
    const quest = QUESTS.find((q) => q.id === dossier.dataset.quest);
    if (!quest) return;

    const stage = dossier.querySelector('.quest-stage');
    const img = dossier.querySelector('[data-stage-img]');
    const urlEl = dossier.querySelector('[data-stage-url]');
    const captionEl = dossier.querySelector('[data-stage-caption]');
    const kindEl = dossier.querySelector('[data-stage-kind]');
    const tabsWrap = dossier.querySelector('[data-inline-tabs]');
    const prevBtn = dossier.querySelector('[data-inline-prev]');
    const nextBtn = dossier.querySelector('[data-inline-next]');
    if (!stage || !img || !tabsWrap) return;

    let current = 0;
    inlineState.set(quest.id, 0);

    const tabButtons = quest.screens.map((screen, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quest-tab';
      btn.textContent = screen.short || `Screen ${idx + 1}`;
      btn.setAttribute('aria-pressed', String(idx === 0));
      btn.addEventListener('click', () => setInlineScreen(idx));
      return btn;
    });
    tabsWrap.replaceChildren(...tabButtons);

    function setInlineScreen(index) {
      current = (index + quest.screens.length) % quest.screens.length;
      inlineState.set(quest.id, current);
      const screen = quest.screens[current];
      const kind = screen.kind || 'web';

      tabButtons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)));
      stage.dataset.kind = kind;
      if (urlEl) urlEl.textContent = screen.url || `${quest.id}.app`;
      if (captionEl) captionEl.textContent = `${current + 1} / ${quest.screens.length} · ${screen.label}`;
      if (kindEl) kindEl.textContent = kind === 'phone' ? 'Mobile app' : 'Desktop web';

      img.style.opacity = '0.2';
      setTimeout(() => {
        img.src = screen.src;
        img.alt = `${quest.title} — ${screen.label}`;
        img.style.opacity = '1';
      }, 95);
    }

    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); setInlineScreen(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); setInlineScreen(current + 1); });

    setInlineScreen(0);
  });

  /* ---------------------------------------------------------------------
     Full breakdown dialog
     --------------------------------------------------------------------- */
  const dialog = document.getElementById('quest-dialog');
  if (!dialog) return;

  const field = (name) => dialog.querySelector(`[data-field="${name}"]`);
  let activeQuest = null;
  let activeScreen = 0;

  function listItems(values) {
    return values.map((value) => {
      const li = document.createElement('li');
      li.textContent = value;
      return li;
    });
  }

  function showScreen(quest, index) {
    activeScreen = (index + quest.screens.length) % quest.screens.length;
    const screen = quest.screens[activeScreen];
    const kind = screen.kind || 'web';
    const stage = field('stage');
    const urlEl = field('url');
    const kindEl = field('kind-label');

    if (stage) {
      stage.dataset.kind = kind;
      stage.style.setProperty('--stage-accent', quest.accent || '#d7ff3a');
    }
    if (urlEl) urlEl.textContent = screen.url || `${quest.id}.app`;
    if (kindEl) kindEl.textContent = kind === 'phone' ? 'Mobile · ← / →' : 'Desktop · ← / →';

    const image = field('image');
    image.src = screen.src;
    image.alt = `${quest.title} — ${screen.label}`;
    image.style.animation = 'none';
    void image.offsetWidth;
    image.style.animation = '';
    field('caption').textContent = `${activeScreen + 1} / ${quest.screens.length} · ${screen.label}`;
    field('thumbs').querySelectorAll('.thumb').forEach((thumb, i) => {
      const active = i === activeScreen;
      thumb.setAttribute('aria-pressed', String(active));
      if (active) thumb.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    });
  }

  function buildThumbs(quest) {
    return quest.screens.map((screen, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = screen.kind === 'phone' ? 'thumb thumb--phone' : 'thumb';
      button.setAttribute('aria-label', `Show ${screen.label}`);
      button.setAttribute('aria-pressed', String(index === 0));
      const img = document.createElement('img');
      img.src = screen.src;
      img.alt = '';
      img.loading = 'lazy';
      button.append(img);
      button.addEventListener('click', () => showScreen(quest, index));
      return button;
    });
  }

  function openQuest(id, startIndex) {
    const idx = QUESTS.findIndex((q) => q.id === id);
    if (idx === -1) return;
    const quest = QUESTS[idx];
    const nextQuest = QUESTS[(idx + 1) % QUESTS.length];
    activeQuest = quest;

    field('meta').textContent = quest.meta;
    field('title').textContent = quest.title;
    field('domain').textContent = quest.domain;
    field('status').textContent = quest.status;
    field('scope').textContent = quest.scope;
    field('description').textContent = quest.description;
    field('features').replaceChildren(...listItems(quest.features));
    field('design').textContent = quest.design;
    field('stack').replaceChildren(...listItems(quest.stack));
    field('thumbs').replaceChildren(...buildThumbs(quest));

    const initial = typeof startIndex === 'number' ? startIndex : (inlineState.get(quest.id) || 0);
    showScreen(quest, initial);

    const pageLink = document.createElement('a');
    pageLink.className = 'btn btn-primary btn-sm';
    pageLink.href = `quests/${quest.id}.html`;
    pageLink.textContent = `Open full ${quest.title} page →`;

    const talkLink = document.createElement('a');
    talkLink.className = 'btn btn-sm';
    talkLink.href = `contact.html?topic=${encodeURIComponent(`About ${quest.title}`)}`;
    talkLink.textContent = `Ask about ${quest.title}`;

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-sm';
    nextBtn.textContent = `Next: ${nextQuest.title} →`;
    nextBtn.addEventListener('click', () => openQuest(nextQuest.id, 0));

    field('links').replaceChildren(pageLink, talkLink, nextBtn);

    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
    dialog.scrollTop = 0;
  }

  function closeDialog() {
    activeQuest = null;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-quest]');
    if (trigger) openQuest(trigger.dataset.openQuest);
  });

  dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
  const prevStageBtn = dialog.querySelector('[data-stage-prev]');
  const nextStageBtn = dialog.querySelector('[data-stage-next]');
  if (prevStageBtn) prevStageBtn.addEventListener('click', () => activeQuest && showScreen(activeQuest, activeScreen - 1));
  if (nextStageBtn) nextStageBtn.addEventListener('click', () => activeQuest && showScreen(activeQuest, activeScreen + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  document.addEventListener('keydown', (event) => {
    if (!dialog.open || !activeQuest) return;
    if (event.key === 'ArrowRight') showScreen(activeQuest, activeScreen + 1);
    else if (event.key === 'ArrowLeft') showScreen(activeQuest, activeScreen - 1);
  });
})();
