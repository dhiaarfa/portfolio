# dhia-portfolio.com

Source of the portfolio site of Mohamed Dhia Arfa: brand and graphic design, training, and web development, in English, French and Arabic.

## Stack

- Next.js 16 (App Router), React 18, TypeScript
- Tailwind CSS 4, Radix UI primitives, Framer Motion
- Resend for the contact, newsletter and freebie emails
- Claude (Anthropic API) for the on-site assistant
- Hosted on Vercel; CI on GitHub Actions (lint, build, route and API smoke tests, Lighthouse)

## Run it locally

```bash
npm ci
cp .env.example .env.local   # fill in the values you need
npm run dev                  # http://localhost:3000
```

`npm run build` makes a production build and `npm start` serves it. `npm run test:all` runs the smoke tests against a running server.

## Environment variables

See `.env.example`. Nothing is required to build; the contact form needs the Resend variables and the assistant needs `ANTHROPIC_API_KEY`.

## Where things live

| Path | What |
|------|------|
| `app/` | Pages (unprefixed English routes, `app/[locale]` for `/fr` and `/ar`) and API routes |
| `components/` | Page sections and shared UI |
| `lib/i18n/` | Interface strings in English, French and Arabic |
| `lib/profile.ts` | Single source for headline figures (participants, hours, projects) |
| `lib/work.ts`, `lib/work-content.ts` | Design case studies |
| `public/` | Images, fonts, freebie PDFs |
