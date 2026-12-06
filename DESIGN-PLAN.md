# Eightfold Systems: design plan

Kind: **service** (people are hired). Mode: Persuade on marketing pages, Operate inside the ROI calculator and the mock panels.

## 1. Idea in one line

A bright, calm studio page where the people on the phone are the product. The type is big and warm, the photography is grainy and in motion, and the only "UI" on the site is the work itself: briefs, scripts, dial queues, calendars.

## 2. Tokens

### Colour

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#FFFFF9` | Page ground. Very slightly yellow white, brighter than the usual cream. |
| `--ink` | `#221C17` | Warm near-black for text and the logo. |
| `--ink-soft` | `#5E554C` | Secondary text (7.4:1 on paper). |
| `--ink-faint` | `#8C8279` | Large text and unfilled heading words only (3.6:1). |
| `--line` | `rgba(34,28,23,.12)` | Hairlines and borders. |
| `--ember` | `#D03D0A` | The one accent: buttons, focus, shimmer core. White text 4.8:1 (first pick #E2470F failed at 4.08:1 in the audit). |
| `--ember-deep` | `#A8320A` | Button hover and press. |
| `--white` | `#FFFFFF` | Cards that float (hero brief, dialog). |

Shimmer gradient (only on "cold calling" and the 404): `#FFB547 → #F2541B → #D03D0A → #EE4E73 → #FFB547`, moving slowly.

Pastel band (hypergen idea, used on the home "what we do" section and the pricing calculator section only): diagonal `#E5F5E6 → #F0EDFD → #FFEBF4 → #FFEEE5` over `#F7F6F2`, very soft.

Mock-panel grounds (folk idea, one per step): sage `#E4ECE0`, sand `#F2EADB`, blush `#F6E4DE`, sky `#E3EAF1`, apricot `#F8E7D2`.

No purple-to-blue, no indigo. The lavender only exists inside the pastel band, as the brief asks.

### Type

- **Home hero headline only:** Source Serif 4 (variable, opsz 60, weight 850, tracking -0.045em), on one row at every width. It is the closest free match to Unify's Feature Text Bold. "cold calling" stays in ink with Unify-style soft letters: a warm light blended over them so the edges glow orange inward, fine grain inside the letters, and a hotter light that drifts across (paused by the hero control and by reduced motion). The subhead sits under the photo.

- **Display:** Sofia Sans Condensed (variable, self-hosted via Fontsource), weight 800 to 900, tracking -0.02em, line-height 0.9 to 1.0. Humanist condensed: heavy like Unify's headline but with softer, friendlier terminals, which suits "real people".
- **Text:** Instrument Sans (variable, self-hosted), 400/500/600. Clean grotesk with a little warmth, tabular numerals for prices and the calculator.
- Scale: 1.25 ratio from a 17px body: 13.6 · 17 · 21 · 26.5 · 33 · 41.5 · 52 · 65 · and a fluid hero up to 9rem (the condensed face lets it run large without overflowing).
- Sentence case everywhere. No all-caps eyebrows. No accent word in headlines except the one the brief asks for ("cold calling").

### Space, radius, depth

- 4px base; section padding `clamp(5rem, 10vw, 9rem)`.
- Content width 1240px, 12 columns, 24px gutters (32 at 1024+). Copy measure under 66ch.
- Radius: 28px on large photos and panels, 16px on cards and inputs, 999px on buttons and chips. Three steps, chosen by size.
- One shadow, for things that float above a photo: `0 24px 60px -24px rgba(60,30,10,.35), 0 2px 6px rgba(60,30,10,.08)`.

### Motion

Three orchestrated moments only: the headline shimmer and glow, the hero brief typing, the process scroll (sticky chip + heading fill). Hovers are colour/underline changes and a 1px press. Nothing fades in on scroll. `prefers-reduced-motion` stops all three; the hero has a pause control for the shimmer and typing.

## 3. Logo

The "x8" mark is drawn from Bodoni Moda Black Italic (SIL Open Font Licence) as SVG outlines, kerned slightly tighter than the font's default. It's a free stand-in for Bivkley Black Italic, whose download is licensed for personal use only. In the nav and footer the name "Eightfold Systems" is set in the same Bodoni Moda Black Italic, also as SVG outlines on the mark's baseline, so the whole lockup loads no font file. The mark alone, in paper on an ink tile, is the favicon.

## 4. Layout per page

### Home `/`
```
[x8 Eightfold Systems]   How it works  Callers  Results  Pricing   (Book a call)

                Done-for-you
               cold calling          <- shimmer + glow
     We hire, train and manage the callers, ... calendar.

 ┌──────────────── rounded blurred warm photo ───────────────┐
 │            ┌──────────── white brief card ───────────┐    │
 │            │ Who should we call?                      │    │
 │            │ VP Sales at Series A SaaS in the US|     │    │
 │            │                     (Start with a brief) │    │
 │            └──────────────────────────────────────────┘    │
 └───────────────────────────────────────────────────────────┘
   Calling for   Hubjoy   Upsec   Frontrunner   Reach the People

 ░░ pastel band ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
  What you get                         [photo: caller at desk]
  ─ Callers who sound like your team.
  ─ Lists and scripts built with you.
  ─ Every call recorded and shared.
  ─ Meetings booked into your calendar.

  The people on the phone                     Meet all five →
  [portrait][portrait][portrait]  each with a voice intro player

  Results ledger: Hubjoy 8/wk · Upsec 4.8/wk · RtP 3.5/wk   See results

  [photo] Tell us who you want to reach.   (Book a call)
footer
```
Hero centred (the Unify model); everything after it left-aligned on the grid.

### How it works `/how-it-works`
Intro h1 left-aligned, then five steps. Each step: full-width hairline with a bordered chip (icon + word) in the top-left that sticks under the nav; a heading whose words fill from faint to ink as you scroll; one paragraph; a full-width muted panel holding a product-style mock (caller cards / ICP filters / script doc / dialer queue / calendar + notes).

### Our callers `/callers`
h1 "Pick who calls for you", a short line, then a grid of portrait cards (2 cols tablet, 3 desktop, 1 phone, Vojdan first). A card opens a `<dialog>` profile synced to `#id`. Dialog: large portrait left, details right, two audio players, "Request Sophia" button.

### Results `/results`
h1, "as of" date, then a ledger: one row per client with name, industry tag, the number in display type, context lines and a recording player when one exists.

### Pricing `/pricing`
h1 + price per caller statement, a comparison table (columns = 1/2/3 callers, rows = callers, dials a day, dials a month, monthly price, price per dial), the included list once beside it, then the ROI calculator on the pastel band: inputs left, big live result and funnel right.

### Book `/book`
Two columns: what happens on the call (three lines, with the requested caller if `?rep=`) and the Cal.com inline embed. FAQ below in `<details>`.

## 5. How each reference is used

- **Unify:** off-white ground, warm ink, huge heavy headline with a warm moving gradient on the key words, the wide rounded blurred photo with a white input-style card typing over it. Our own photo, our own type, our own card copy.
- **hypergen:** the soft diagonal pastel band, used twice as atmosphere, never as a card fill.
- **folk:** the sticky bordered chip in the top-left with a hairline, the heading that fills as you scroll, the muted full-width panel with product-like UI.

## 6. Review against the brief (and what changed)

First pass reached for a terracotta accent with a high-contrast serif. That is the generic "warm" default, so: accent moved to a brighter ember that works as a button and in the shimmer, and the display face moved to a heavy humanist condensed sans, which is closer to Unify and friendlier than a serif.

First pass also had a "three caller cards with icons" what-we-do section. Replaced with four plain statements in a ruled list beside one photograph, as the brief asks.

The results teaser first drew a big-number stat strip (the hero-metric template). Changed to a ledger of sentences ("Hubjoy books about 8 meetings a week") so the numbers read as facts about named clients, not decoration.

Pricing first drew three cards. Changed to a single comparison table, because the only thing that changes between plans is the number of callers.
