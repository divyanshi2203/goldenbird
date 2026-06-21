# The Golden Bird Charitable Trust — Website

A multi-page React website for The Golden Bird Charitable Trust. Built with
**Vite + React + React Router**. Green & warm-gold theme, bird motifs
throughout, and the Trust logo as the browser tab icon (favicon).

## Pages (real routes)

| Route | Page |
|-------|------|
| `/` | Home — hero, mission, recent events, call to action |
| `/about` | About — the story + full committee directory (filter by zone) |
| `/events` | Events — all 60 events, searchable, "load more" |
| `/events/:id` | Event detail — full photo gallery + click-to-zoom + prev/next |
| `/competition` | Talent Search Dance Competition — info + how to register |
| `/contact` | Contact & directory — email, socials, members' phone numbers |
| `/dmca` | DMCA Policy |
| `*` | Friendly 404 |

There is **no contact/registration form**. As requested, contact details are
shown directly: each committee member's phone number appears beside their name
(About page + Contact directory), plus the Trust's email and social links.

## Run locally

```bash
npm install
npm run dev      # open the URL it prints (usually http://localhost:5173)
```

## Build for production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Deploy to Vercel

1. Push this `golden-bird-trust` folder to a Git repo (or use the Vercel CLI).
2. Import it on vercel.com. Vercel auto-detects **Vite** — no settings needed.
   - Build command: `npm run build`  ·  Output: `dist`
3. `vercel.json` is already included so deep links (e.g. `/events/2230`) work.

> If your repo's root is the parent `goldenbird` folder, set Vercel's
> **Root Directory** to `golden-bird-trust`.

## The data

All content lives in `src/data.js` (auto-generated) — 60 events with their
photo galleries, 40 committee members with roles/phones/photos, the dance and
age categories, social links and logo. To regenerate it from the captured
`../website data` archive:

```bash
npm run data     # runs generate_data.js -> rewrites src/data.js
```

## About the images

Photos currently load live from the original site
(`thegoldenbirdcharitabletrust.com`). The site looks complete immediately but
depends on that domain. To host the images yourself, download them with the
script in `../website data/images/`, place them in `public/`, and update the
URL prefix in `src/data.js`.

The two committee members with no photo on the original site (Babli Rani,
Seema) automatically render an elegant **golden initials avatar** — no broken
images.
