# FIKAYOMI. — Personal Portfolio

The personal portfolio of **Fikayomi Shonuyi**, a Nigerian backend & full-stack engineer — hand-crafted with clean HTML, CSS, vanilla JavaScript, and a Vercel Serverless Function (`/api/contact`) for direct inbox delivery.

## Pages

| Page | File | What's inside |
| --- | --- | --- |
| **01 Home** | `index.html` | Poster hero with duotone-to-color portrait pill, live Lagos (WAT) clock, pinned 2020–2026 cosine journey map, stacked showcase cards, full technical toolkit, Side Quests teaser, and room cards |
| **02 About** | `about.html` | Experience (Meerge Africa, AgreonPay, Smean Global Consulting), 2020–2026 journey, full technical toolkit, vision & values, downloadable CV, and beyond-the-code stickers |
| **03 Work** | `work.html` | Filterable directory of eight shipped backend systems & client websites with quick-view modals and links to full case studies |
| **Case Studies** | `work/*.html` | Eight dedicated editorial case-study pages (`quick-market`, `agreonpay`, `ipostceoiam`, `builders-haven`, `yklc`, `natforge360`, `suulola-akinkunmi`, `famawode`) with challenges, architecture, 5-screen desktop+mobile walkthroughs, and fullscreen lightbox |
| **04 Side Quests** | `side-quests.html` | Personal builds designed & engineered end-to-end — **Movo** (15 screens), **Chowza** (11 screens), and **OWLI** (12 screens) — with inline desktop/mobile switchers, quick modals, and full dedicated pages |
| **Quest Deep Dives** | `quests/{movo,chowza,owli}.html` | Full standalone product & engineering monographs for Movo, Chowza, and OWLI showing every captured screen (38 total), real database/monorepo architecture, design tokens, and fullscreen keyboard lightbox |
| **05 Contact** | `contact.html` | Validated contact form posting directly to `/api/contact` (`fikayomishonuyi@gmail.com`) with automatic Gmail/mailto/copy fallback, one-click copy email, and CV download |

## Direct Contact Backend (`/api/contact`)

`api/contact.js` is a Vercel Serverless Function (Node.js runtime) that validates submissions, filters bots via a hidden honeypot field, sends a formatted HTML + plain-text email straight to `fikayomishonuyi@gmail.com` (with `Reply-To` set to the visitor's email), and emits Vercel Custom Metrics (`contact.submissions`, `contact.duration_ms`).

Configure **either** email provider in Vercel Project Settings → Environment Variables (or in `.env.local` for local `vercel dev`; see `.env.example`):

1. **Option A — Resend (Recommended, 1 variable):**
   - `RESEND_API_KEY`: API key from [resend.com/api-keys](https://resend.com/api-keys)
   - `CONTACT_FROM_EMAIL` *(optional)*: Verified sender address (defaults to `FIKAYOMI. Portfolio <onboarding@resend.dev>`)
   - `CONTACT_TO_EMAIL` *(optional)*: Defaults to `fikayomishonuyi@gmail.com`

2. **Option B — Gmail SMTP App Password:**
   - `GMAIL_USER`: `fikayomishonuyi@gmail.com`
   - `GMAIL_APP_PASSWORD`: 16-character Google App Password from [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)

## Run locally

Install dependencies and run with Vercel CLI (serves both static pages and `/api/contact`):

```bash
npm install
npx vercel dev
```

For static-only preview without the `/api/contact` endpoint:

```bash
python -m http.server 8000
```

## Fonts

- [Boldonse](https://fonts.google.com/specimen/Boldonse) — display headlines
- [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) — UI & body copy
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — metadata, labels & live WAT clock
