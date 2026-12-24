/* ==========================================================================
   FIKAYOMI. — Work directory filtering & quick-view modal
   ========================================================================== */
(function () {
  'use strict';

  const IMG = 'assets/images/projects/';

const PROJECTS = [
  {
    id: 'quick-market',
    title: 'Quick Market',
    meta: 'W—01 · Quick commerce & AI · Meerge Africa',
    role: 'Backend Developer',
    timeline: '2026',
    platform: 'Web app · Node.js APIs',
    screens: [
      { src: `${IMG}quick-market.jpg`, label: 'Homepage', kind: 'web' },
      { src: `${IMG}quick-market/desk-1.jpg`, label: 'Price comparison', kind: 'web' },
      { src: `${IMG}quick-market/desk-3.jpg`, label: 'Fresh produce & protein', kind: 'web' },
      { src: `${IMG}quick-market/desk-4.jpg`, label: 'Weekly cycle flow', kind: 'web' },
      { src: `${IMG}quick-market/phone-0.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'Planned bulk-grocery buying for Lagos households built by Meerge Africa on Kittchens. Instead of buying per order at retail markups, Quick Market batches orders Sunday–Tuesday and delivers Thursday–Saturday across Yaba, Ikeja, Surulere, Lekki, and Ikoyi.',
    features: [
      'Engineered the ordering & subscription APIs on Node.js and AWS for 2, 4, 6, or unlimited-order monthly plans',
      'Built Meerge’s AI meal planner end-to-end on a model trained in-house — plans a week of meals by budget and diet, then turns it into a Quick Market order',
      'Location-aware pricing across six Lagos zones with side-by-side market savings comparisons',
      'Scheduled weekly order windows, group buying, and doorstep delivery tracking',
    ],
    challenge: 'Bulk buying only delivers real savings when orders arrive in dependable weekly cycles and every price, plan, and delivery slot adjusts cleanly to the customer’s Lagos neighbourhood.',
    outcomes: [
      'Live in production at kittchens.com delivering across six Lagos zones',
      'Powers recurring bulk grocery cycles and subscription plans on Node.js & AWS',
      'In-house AI meal planner turns household budgets directly into fulfilled carts',
    ],
    stack: ['Node.js', 'AWS', 'In-house AI', 'Next.js', 'Tailwind CSS', 'REST APIs'],
    live: { label: 'kittchens.com', href: 'https://kittchens.com/' },
  },
  {
    id: 'agreonpay',
    title: 'AgreonPay',
    meta: 'W—02 · Agritech, Fintech & AI · JekFarms',
    role: 'Full-Stack & Fintech Architect',
    timeline: '2025 — Now',
    platform: 'Laravel 11 API · Next.js 15 Admin · React Native',
    screens: [
      { src: `${IMG}agreonpay.jpg`, label: 'Landing homepage', kind: 'web' },
      { src: `${IMG}agreonpay/desk-1.jpg`, label: 'App benefits', kind: 'web' },
      { src: `${IMG}agreonpay/desk-2.jpg`, label: 'Browse & select flow', kind: 'web' },
      { src: `${IMG}agreonpay/desk-3.jpg`, label: 'Platform highlights', kind: 'web' },
      { src: `${IMG}agreonpay/phone-0.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'A full-stack agritech, fintech escrow, and AI commerce ecosystem spanning a modular Laravel 11 / PHP 8.4 API (880 routes), a 17-module Next.js 15 Admin Command Center built from scratch, and a 186-screen React Native / Expo mobile super-app.',
    features: [
      'Architected the idempotent Escrow & Commission Engine in Laravel 11 (DB transactions, lockForUpdate() row locking, 8-decimal bcmath) plus Tier 0–3 KYC & Monnify v2 virtual account sync',
      'Built the entire Next.js 15 / React 19 / TypeScript Admin Command Center from scratch — 17 live admin sections, BFF API proxy, 6-role RBAC, multi-channel MFA, and Maker-Checker bank-transfer approvals',
      'Delivered AgriNova AI with a deterministic offline agronomy fallback, vendor fulfillment & photo-backed inspections, Split-Buy, AgroPoints, microloans, disputes, and live SQL analytics',
      'Shipped real-time mobile Chat, AgriNova AI planners, dual Expo/FCM push, 33 PHPUnit feature test suites, and Expo SDK 57 / RN 0.86 native Android EAS build fixes',
    ],
    challenge: 'Solving buyer/farmer trust deficits, phone-first rural KYC compliance, dual-admin financial controls, and offline-resilient agronomy guidance across three tightly integrated production codebases.',
    outcomes: [
      'Authored 88 new backend app/ files (30 controllers, 24 models, 16 services) and 33 PHPUnit feature test suites gating PHP 8.4 CI/CD',
      'Sole creator & architect of the 17-module Next.js 15 Admin Portal with live SQL GMV/escrow dashboards and two-admin Maker-Checker governance',
      'Shipped mobile Chat, AgriNova AI workspaces, dual Expo/FCM push, and 5 critical Expo 57 / RN 0.86 Android EAS build fixes',
    ],
    stack: ['Laravel 11', 'PHP 8.4', 'Next.js 15', 'TypeScript', 'React Native 0.86', 'Monnify v2', 'AgriNova AI', 'PHPUnit'],
    live: { label: 'agreonpay.com.ng', href: 'https://agreonpay.com.ng/' },
  },
  {
    id: 'ipostceoiam',
    title: 'ipostCEOiam',
    meta: 'W—03 · Creator Platform',
    role: 'Design & development',
    timeline: '2026',
    platform: 'Web app',
    screens: [
      { src: `${IMG}ipostceoiam.jpg`, label: 'Homepage', kind: 'web' },
      { src: `${IMG}ipostceoiam/desk-1.jpg`, label: 'Creator tools', kind: 'web' },
      { src: `${IMG}ipostceoiam/desk-2.jpg`, label: 'Ad-free feed & live poll', kind: 'web' },
      { src: `${IMG}ipostceoiam/desk-3.jpg`, label: 'Onboarding steps', kind: 'web' },
      { src: `${IMG}ipostceoiam/phone-0.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'A social and publishing home built for creators, thinkers, and innovators — combining short posts, live polls, voice notes in DMs, and long-form editorial blogs in one clean feed with zero ads or algorithmic suppression.',
    features: [
      'Multi-format creator publishing: short posts, live polls, audio DMs, and full editorial blog editor',
      'Interest-tag discovery and community groups instead of engagement-bait ranking',
      'User accounts, authentication, personal creator dashboard, and profile customisation',
      'Completely ad-free feed designed around intentional readership',
    ],
    challenge: 'Bringing four formats that normally live in separate tools (microblogging, polling, audio messaging, and long-form newsletters) into one crisp, calm interface.',
    outcomes: [
      'Live at ipostceoiam.com and free for creators to join',
      'Full account flow, publishing dashboard, and multi-format feed',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    live: { label: 'ipostceoiam.com', href: 'https://www.ipostceoiam.com/' },
  },
  {
    id: 'builders-haven',
    title: 'Builders Haven',
    meta: 'W—04 · Education · Secondary School',
    role: 'Design & development',
    timeline: '2026',
    platform: 'Website',
    screens: [
      { src: `${IMG}builders-haven.jpg`, label: 'Homepage', kind: 'web' },
      { src: `${IMG}builders-haven/desk-1.jpg`, label: 'Three pillars selector', kind: 'web' },
      { src: `${IMG}builders-haven/desk-2.jpg`, label: 'Wall of Greatness', kind: 'web' },
      { src: `${IMG}builders-haven/desk-3.jpg`, label: 'Take What You Need', kind: 'web' },
      { src: `${IMG}builders-haven/phone-0.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'Admissions-ready website for The Builders Haven Secondary School — uniting Cambridge and NERDC dual curricula with robotics engineering, a 12:1 mentorship ratio, and permanent digital student records.',
    features: [
      'Interactive three-pillar selector (Building Minds, Character, and Nations) explaining holistic education',
      'Wall of Greatness featuring Nigerian role models as living blueprints for students',
      '“Take What You Need” wellbeing corner where students pull interactive slips for courage, grit, or peace',
      'Clear 2026/2027 admissions roadmap and dedicated slot for upcoming student/parent portals',
    ],
    challenge: 'Making a new dual-curriculum school feel immediately established and trustworthy to parents while clearly presenting robotics, mentorship, and admissions without walls of text.',
    outcomes: [
      'Live at builders-haven.vercel.app accepting 2026/2027 JSS 1–3 admissions',
      'Complete multi-page architecture for academics, school life, news, and enrolment',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Vercel'],
    live: { label: 'builders-haven.vercel.app', href: 'https://builders-haven.vercel.app/' },
  },
  {
    id: 'yklc',
    title: 'Y.K.L.C. 2027',
    meta: 'W—05 · Conference & Registration',
    role: 'Design & development',
    timeline: '2026',
    platform: 'Multi-page web app',
    screens: [
      { src: `${IMG}yklc.jpg`, label: 'Hero & live countdown', kind: 'web' },
      { src: `${IMG}yklc/desk-1.jpg`, label: 'Theme & outcomes', kind: 'web' },
      { src: `${IMG}yklc/desk-2.jpg`, label: 'Programme & speakers', kind: 'web' },
      { src: `${IMG}yklc/desk-3.jpg`, label: 'Admit-one registration', kind: 'web' },
      { src: `${IMG}yklc/phone-0.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'Official site for the Young Kingdom Leaders Conference 2027 — telling the vision behind the inaugural 2 January 2027 edition, showcasing speakers and programme layers, and turning visitors into attendees, volunteers, and partners.',
    features: [
      'Live hero countdown to the inaugural edition',
      'Fast two-minute free registration ending with an instant digital ticket and QR code',
      'Three-layer visual storytelling of the “Rooted, Equipped & Deployed” theme across nine outcomes',
      'Dedicated “Admit One” venue card plus volunteer, ambassador, and partner pathways',
    ],
    challenge: 'A first-edition conference has no past-event photos to lean on, so design direction, narrative clarity, and effortless ticketing had to earn trust immediately.',
    outcomes: [
      'Live at yklcglobal.com.ng handling free attendee registration & QR passes',
      'Unified hub for attendees, volunteers, ambassadors, and sponsors',
    ],
    stack: ['Next.js', 'React', 'QR Ticketing'],
    live: { label: 'yklcglobal.com.ng', href: 'https://www.yklcglobal.com.ng/' },
  },
  {
    id: 'natforge360',
    title: 'NatForge360°',
    meta: 'W—06 · Nation-Building Consultancy',
    role: 'Design & development',
    timeline: '2026',
    platform: 'Website',
    screens: [
      { src: `${IMG}natforge360.jpg`, label: 'Hero 360° dial', kind: 'web' },
      { src: `${IMG}natforge360/desk-1.jpg`, label: 'Premise & pillars', kind: 'web' },
      { src: `${IMG}natforge360/desk-2.jpg`, label: 'Six service pillars', kind: 'web' },
      { src: `${IMG}natforge360/desk-4.jpg`, label: 'Marquee & entry doors', kind: 'web' },
      { src: `${IMG}natforge360/phone-0.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'Website for a nation-building practice working with governments, public institutions, and communities on place identity and institutional strategy — rejecting generic reports for one bold visual idea: 360°.',
    features: [
      'Ticked 360° dial instrument in the hero that animates around the full circle',
      'Six-stage methodology rendered as a continuous circle rather than a linear funnel',
      'Live Lagos clock paired with an “open for conversations” status indicator',
      'Scroll-progress corner ring that counts page progress in degrees',
    ],
    challenge: 'Place identity and institutional development are abstract; the site needed seriousness that earns government credibility without feeling cold or bureaucratic.',
    outcomes: [
      'Live five-page site at natforge360.vercel.app (Home, About, Work, Insights, Connect)',
      'Distinct editorial brand system anchored around a single memorable interaction language',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    live: { label: 'natforge360.vercel.app', href: 'https://natforge360.vercel.app/' },
  },
  {
    id: 'suulola-akinkunmi',
    title: 'Suulola Akinkunmi',
    meta: 'W—07 · Personal Brand',
    role: 'Design & development',
    timeline: '2026',
    platform: 'Multi-page website',
    screens: [
      { src: `${IMG}suulola-akinkunmi.jpg`, label: 'Homepage', kind: 'web' },
      { src: `${IMG}suulola-akinkunmi/desk-1.jpg`, label: 'Keynotes & 200+ stages', kind: 'web' },
      { src: `${IMG}suulola-akinkunmi/desk-3.jpg`, label: 'Talk Tribe & movements', kind: 'web' },
      { src: `${IMG}suulola-akinkunmi/desk-4.jpg`, label: 'Published book', kind: 'web' },
      { src: `${IMG}suulola-akinkunmi/phone-0.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'Official personal brand site of Suulola Akinkunmi Ademola — Nigerian lawyer (LL.B, AcArb), TEDx speaker, founder of Talk Tribe, and author. Three distinct careers organised around three effortless visitor actions.',
    features: [
      'Credentials and live “accepting keynote inquiries” status surfaced immediately below the hero',
      'Clean impact band highlighting 100k+ audience, 200+ stages, and 1,500+ Talk Tribe members',
      'Dedicated application paths for Talk Tribe Fellowship and Speakers Fest',
      'Dark editorial feature block for “A Writer That Died by His Pen” linking directly to purchase',
    ],
    challenge: 'Event organisers, legal contacts, and young speakers arrive looking for totally different things — the homepage had to route all three cleanly without feeling cluttered.',
    outcomes: [
      'Live at suulola-akinkunmi.vercel.app with full SEO/OpenGraph sharing support',
      'Unified conversion paths for keynote bookings, fellowship applications, and book sales',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    live: { label: 'suulola-akinkunmi.vercel.app', href: 'https://suulola-akinkunmi.vercel.app/' },
  },
  {
    id: 'famawode',
    title: 'O. Famawode',
    meta: 'W—08 · Personal Brand & Editorial',
    role: 'Design & development',
    timeline: '2026',
    platform: 'Multi-page website',
    screens: [
      { src: `${IMG}famawode.jpg`, label: 'Editorial homepage', kind: 'web' },
      { src: `${IMG}famawode/desk-1.jpg`, label: 'Philosophy quote band', kind: 'web' },
      { src: `${IMG}famawode/desk-4.jpg`, label: 'About & purpose', kind: 'web' },
      { src: `${IMG}famawode/desk-3.jpg`, label: 'Published bookshelf', kind: 'web' },
      { src: `${IMG}famawode/phone-1.jpg`, label: 'Mobile view', kind: 'phone' },
    ],
    description: 'An editorial personal site for Oluwaferanmi Famawode — leadership strategist, speaker, mentor, and author. Styled like a well-printed book with warm paper tones, crisp serif accents, and clear institutional booking paths.',
    features: [
      'Leadership Academy Cohort enrolment banner integrated right above the display headline',
      'Interactive bookshelf showcasing 7+ published works with covers and summaries',
      'Impact strip featuring 100k+ young lives reached and 50+ speaking engagements',
      '“Stay Intentional” monthly newsletter sign-up and eight focused editorial pages',
    ],
    challenge: 'Balancing warmth for young mentees with authority for institutional bookers across speaking, writing, mentoring, and academy enrolment.',
    outcomes: [
      'Live at meetoluwaferanmifamawode.cv across eight focused pages',
      'Streamlined speaking inquiries, academy enrolment, and book discovery',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS'],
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

const categoriesOf = (card) => (card.dataset.category || '').split(' ');
const matches = (card, filter) => filter === 'all' || categoriesOf(card).includes(filter);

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
      card.classList.add('is-visible');
      void card.offsetWidth;
      card.style.setProperty('--enter-delay', `${shown * 65}ms`);
      card.classList.add('is-entering');
      shown += 1;
    }
  });
  chips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter)));
  if (resultCount) {
    resultCount.textContent = `Showing ${shown} of ${cards.length} projects`;
  }
}

chips.forEach((chip) => chip.addEventListener('click', () => applyFilter(chip.dataset.filter)));

/* ---------------------------------------------------------------------
   Case-study dialog with 5-screen gallery & keyboard navigation
   --------------------------------------------------------------------- */
const dialog = document.getElementById('project-dialog');
const field = (name) => dialog.querySelector(`[data-field="${name}"]`);
let activeProject = null;
let activeScreen = 0;

function listItems(values) {
  return values.map((value) => {
    const item = document.createElement('li');
    item.textContent = value;
    return item;
  });
}

function showScreen(project, index) {
  activeScreen = (index + project.screens.length) % project.screens.length;
  const screen = project.screens[activeScreen];
  const kind = screen.kind || 'web';
  const stage = field('stage');
  const urlEl = field('url');
  const kindEl = field('kind-label');
  if (stage) stage.dataset.kind = kind;
  if (urlEl) urlEl.textContent = screen.url || project.live.label;
  if (kindEl) kindEl.textContent = kind === 'phone' ? 'Mobile · ← / →' : 'Desktop · ← / →';
  const image = field('image');
  image.src = screen.src;
  image.alt = `${project.title} — ${screen.label}`;
  image.style.animation = 'none';
  void image.offsetWidth;
  image.style.animation = '';
  field('caption').textContent = `${activeScreen + 1} / ${project.screens.length} · ${screen.label}`;
  field('thumbs').querySelectorAll('.thumb').forEach((thumb, i) => {
    thumb.setAttribute('aria-pressed', String(i === activeScreen));
  });
}

function buildThumbs(project) {
  return project.screens.map((screen, index) => {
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
    button.addEventListener('click', () => showScreen(project, index));
    return button;
  });
}

function openProject(id) {
  const idx = PROJECTS.findIndex((entry) => entry.id === id);
  if (idx === -1 || !dialog) return;
  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  activeProject = project;

  field('meta').textContent = project.meta;
  field('title').textContent = project.title;
  field('role').textContent = project.role;
  field('timeline').textContent = project.timeline;
  field('platform').textContent = project.platform;
  field('description').textContent = project.description;
  field('features').replaceChildren(...listItems(project.features));
  field('challenge').textContent = project.challenge;
  field('outcomes').replaceChildren(...listItems(project.outcomes));
  field('stack').replaceChildren(...listItems(project.stack));
  field('thumbs').replaceChildren(...buildThumbs(project));
  showScreen(project, 0);

  const caseAnchor = document.createElement('a');
  caseAnchor.className = 'btn btn-primary btn-sm';
  caseAnchor.href = `work/${project.id}.html`;
  caseAnchor.textContent = `Full case study →`;

  const liveAnchor = document.createElement('a');
  liveAnchor.className = 'btn btn-sm';
  liveAnchor.href = project.live.href;
  liveAnchor.target = '_blank';
  liveAnchor.rel = 'noopener';
  liveAnchor.textContent = `Visit ${project.live.label} ↗`;

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'btn btn-sm';
  nextBtn.textContent = `Next: ${nextProject.title} →`;
  nextBtn.addEventListener('click', () => openProject(nextProject.id));

  field('links').replaceChildren(caseAnchor, liveAnchor, nextBtn);

  if (!dialog.open) {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  dialog.scrollTop = 0;
}

function closeDialog() {
  activeProject = null;
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open-project]');
  if (trigger) openProject(trigger.dataset.openProject);
});

if (dialog) {
  dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
  const prevBtn = dialog.querySelector('[data-stage-prev]');
  const nextBtn = dialog.querySelector('[data-stage-next]');
  if (prevBtn) prevBtn.addEventListener('click', () => activeProject && showScreen(activeProject, activeScreen - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => activeProject && showScreen(activeProject, activeScreen + 1));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  document.addEventListener('keydown', (event) => {
    if (!dialog.open || !activeProject) return;
    if (event.key === 'ArrowRight') showScreen(activeProject, activeScreen + 1);
    else if (event.key === 'ArrowLeft') showScreen(activeProject, activeScreen - 1);
  });
}

/* Auto-open case study when arriving via work.html#<project-id> */
const hashId = window.location.hash.replace('#', '');
if (hashId && PROJECTS.some((p) => p.id === hashId)) {
  setTimeout(() => openProject(hashId), 320);
}
}) ();
