# {{BUSINESS_NAME}} — Plumbing Website

A production-ready Next.js 14 (App Router) marketing site for a Canadian plumbing company.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- react-icons

## Before you launch

Search the project for the following placeholders and replace them with real business details:

| Placeholder | Where it's used |
|---|---|
| `{{BUSINESS_NAME}}` | Header, footer, metadata, copy |
| `{{CITY_PROVINCE}}` | Hero copy, metadata, footer |
| `{{PHONE}}` | Click-to-call buttons, WhatsApp link, footer |
| `{{EMAIL}}` | Footer, contact page |
| `{{SERVICE_AREAS}}` | Comma-separated list, e.g. `Toronto, Mississauga, Brampton, Vaughan` |
| `{{LICENCE_NUMBER}}` | Footer |
| `{{GAS_LICENCE_NUMBER}}` | About page credentials |

All of these live in **`src/lib/business.ts`** except the licence numbers, which are inline in `Footer.tsx` and `about/page.tsx` — update both files.

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build check

```bash
npm run build
```

This runs Next.js's production build with strict TypeScript and ESLint checks — the same checks Vercel runs on deploy.

## Deploy to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Click **Deploy**.

Or deploy from the CLI:

```bash
npm i -g vercel
vercel
```

## Project structure

```
src/
  app/
    layout.tsx            Root layout, fonts, header/footer/WhatsApp button
    page.tsx               Home
    services/page.tsx      Services
    emergency/page.tsx      24/7 Emergency
    water-heaters/page.tsx  Water Heaters
    about/page.tsx          About
    contact/page.tsx        Contact
    globals.css
  components/               Header, Footer, WhatsAppButton, ServiceCard,
                             EmergencyBanner, EstimateForm, Reveal,
                             AnimatedCounter, PipeDivider, TrustBadges
  lib/
    business.ts             Business constants (NAP, hours, nav links)
    content.ts               Services, testimonials, stats, comparison data
```

## Images

All imagery is pulled from `images.unsplash.com` via Next.js `<Image>`, with the
domain whitelisted in `next.config.js`. Swap in real job-site photos when
available for a stronger conversion rate.

## Forms

The contact and water-heater estimate forms are fully client-side: validated
with React state and `onSubmit` / `e.preventDefault()`, with no server route.
Wire them up to your CRM, email provider, or a serverless function before
going live — they currently just show a confirmation state.
