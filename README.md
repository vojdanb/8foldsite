# Eightfold Systems website

Astro, static, multi-page. Deployed to GitHub Pages (`https://vojdanb.github.io/8foldsite/`) by `.github/workflows/deploy.yml` on every push to `main`.

```bash
npm install
npm run dev       # http://localhost:4321/8foldsite/
npm run build && npm run preview
```

## Editing content

All copy and numbers live in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | Site name, description, nav, `CAL_LINK` (Cal.com event), footer email |
| `home.ts` | Home hero, example briefs, client strip, sections |
| `howItWorks.ts` | The five steps and every mock panel's content |
| `callers.ts` | Callers (add one here; `draft: true` = placeholder bio) |
| `results.ts` | Client results, as-of date, recordings |
| `pricing.ts` | Plans, inclusions, ROI calculator assumptions |
| `faq.ts` | FAQ on the Book page (`draft: true` = answer to confirm) |
| `credits.ts` | Photo credits shown in the footer |

## Assets to drop in

- Caller portraits: `public/callers/<id>.jpg` (4:5). Missing files show a monogram tile.
- Caller audio: `public/audio/<id>-intro.mp3` and `public/audio/<id>-booked.mp3`. Missing files show "Recording coming soon".
- Result recordings: the paths in `results.ts` (`public/audio/hubjoy-call-1.mp3`, `public/audio/upsec-call-1.mp3`), or switch a recording to `{ kind: 'link', href, title }`.

Rebuild after adding files: the site checks for them at build time.

## Design

`DESIGN-PLAN.md` (tokens, layout, references), `PRODUCT.md` (product context), `design-system/eightfold-systems/MASTER.md` (rules). Tokens are in `src/styles/global.css`.
