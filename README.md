# Eightfold Systems website

Astro 5 static site. Each section is its own component, and all copy, prices and numbers live in `src/data/site.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Before launch

1. **Callers**: put photos in `public/team/` (4:5 portrait, about 800×1000 JPG) and audio in `public/audio/` (MP3, 96 to 128 kbps mono is plenty). Then set `photo`, `intro` and `call` for each caller in `src/data/site.ts`.
2. **Case studies**: fill in the `cases` array. Empty fields show as open lines, so it never looks broken.
3. **FAQ**: rewrite the two answers marked `draft: true` (start time and minimum term), then remove the flag.
4. **Plan inclusions**: replace the sample `included` list.
5. **Booking**: the widget only collects the request. Pick one way to send it:
   - Cal.com: create an event type and replace the widget with their inline embed (`@calcom/embed-react` or the plain script snippet), or call their API from a serverless function.
   - HubSpot Meetings: swap in their embed if you already run HubSpot.
   - A form endpoint such as Formspree or Basin: POST the `FormData` where the `TODO` comment sits in `src/components/Booking.astro`.
6. **Domain**: set `site` in `astro.config.mjs`.

## Deploy

Push to GitHub, then import the repo in Vercel, Netlify or Cloudflare Pages. All three detect Astro on their own (build command `npm run build`, output `dist`). Point your domain's DNS at the host and turn on HTTPS.

## After launch

- Add Plausible or GA4, and track three events: calculator used, a recording played, call booked.
- Run Lighthouse in Chrome DevTools before you share the link.
- Submit the sitemap in Google Search Console (`npx astro add sitemap` sets one up).
