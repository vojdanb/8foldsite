# Eightfold Systems: design system (MASTER)

> The `ui-ux-pro-max` generator (`scripts/search.py --design-system --persist`) could not be run in this session (running the downloaded script was blocked by the session's permission policy). This file was written by hand from the skill's rule tables (`SKILL.md` priority table and `references/quick-reference.md`) and the brief. Check it before building each page.

## Product read

B2B service, done-for-you cold calling. Audience: founders and heads of sales. Style: warm, human, premium, light. Pattern: photo-led hero, proof by named clients, real people as the product, one primary action ("Book a call").

## Tokens

See `src/styles/tokens.css` (source of truth) and `DESIGN-PLAN.md`.

- Ground `#FFFFF9`, ink `#221C17`, soft ink `#5E554C`, accent ember `#D03D0A` (hover `#A8320A`).
- Display: Sofia Sans Condensed 800–900. Text: Instrument Sans 400–600. Body 17px / 1.55.
- Radius 16 / 28 / pill. One floating shadow.

## Rules to hold on every page (from ui-ux-pro-max priorities)

1. Accessibility: text contrast 4.5:1 (3:1 for 24px+), alt text on every image, keyboard reachable, visible `:focus-visible` ring (3px ember, offset 3px), labelled icon buttons.
2. Touch: every control at least 44×44px with 8px between targets; press feedback within 100ms.
3. Performance: AVIF/WebP via `astro:assets`, explicit width/height, lazy below the fold, hero photo `fetchpriority="high"`, fonts self-hosted with `font-display: swap`, CLS under 0.1.
4. Style: SVG icons only (one stroke weight: 1.75), no emoji, no glass, no gradient cards.
5. Layout: mobile-first, no horizontal scroll at 360px, `max-width` containers, no fixed pixel widths.
6. Type and colour: base 16px+, line-height 1.5 for body, measure ≤ 70ch, semantic tokens only in components.
7. Animation: 150–300ms for UI feedback, ease-out, transform/opacity only, `prefers-reduced-motion` respected, autoplay loops pausable.
8. Forms: visible labels, helper text, units next to number fields, errors next to the field.
9. Navigation: real routes, current page marked with `aria-current="page"`, deep links for the caller dialog (`/callers#id`).
10. Data: the calculator funnel shows labels and values in text, never colour alone.

## Page notes

- Home: no no-show or dial maths.
- How it works: mock panels use realistic but fictional names and companies.
- Callers: placeholder portraits and missing audio degrade cleanly.
- Pricing: the only page with no-show maths.
- Book: Cal.com embed loads lazily; FAQ in `<details>` with FAQPage JSON-LD.
