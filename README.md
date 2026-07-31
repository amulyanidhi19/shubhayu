# Shubhayu Sengupta · Talent Advisory

A premium, animation-rich personal site for **Shubhayu Sengupta** — Chief People
Officer and practitioner-led talent advisor. Built with Next.js, Tailwind CSS,
Framer Motion and Lenis smooth scroll; deploys to Vercel with zero config.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

## Add the headshot

Drop a portrait named **`headshot.jpg`** into the **`public/`** folder
(`public/headshot.jpg`). A 4:5 portrait (e.g. 1000×1250px) looks best. Until
it's added, the hero shows a refined typographic fallback — the site is complete
either way.

## Edit the copy

All text — stats, the six practice areas, career timeline, engagement models,
client segments, contact details — lives in one file: **`lib/content.ts`**.

## Contact form

The form works out of the box: if email delivery isn't configured, it opens the
visitor's mail app with the message pre-filled. To receive submissions as real
emails:

1. Create a free account at [resend.com](https://resend.com) and copy an API key.
2. Locally: copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
   On Vercel: add `RESEND_API_KEY` under **Project → Settings → Environment Variables**.
3. (Optional) Set `CONTACT_TO_EMAIL` and, once you verify a domain in Resend,
   `CONTACT_FROM_EMAIL`.

## Deploy to Vercel

```bash
git init && git add -A && git commit -m "Initial site"
# push to a GitHub repo, then:
```

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
2. Framework preset **Next.js** is detected automatically — click **Deploy**.
3. Add `RESEND_API_KEY` in Environment Variables to turn on form emails.
4. Add a custom domain under **Settings → Domains** when ready.

## Tech

| | |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Motion | Framer Motion + Lenis |
| Email | Resend (optional) |

Accessibility: all heavy motion is gated behind `prefers-reduced-motion`.
