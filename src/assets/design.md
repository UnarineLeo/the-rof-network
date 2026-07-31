# Design Reference: March Branding (marchbranding.com)

> Compiled from the live site's content, structure, and copy (July 2026). Exact hex/font values below are best-effort reads of a premium London branding-agency aesthetic with a single yellow accent motif observed on the site (`circle-yellow.svg`) — treat the palette/type table as a starting point to verify against the live CSS with devtools, not a pixel-exact extraction.

---

## 1. Brand thesis

**Positioning:** "Brand Authority, By Design." March is a London digital + branding agency for founders and established companies who want a brand that reads as credible, not decorative. The whole site argues one thing: *design discipline = business results.*

**Tone of voice:** Plain-spoken, confident, understated. Short declarative sentences. No hype adjectives ("revolutionary," "game-changing"). Value words that recur: *authentic, purpose, trust, meticulous, results that matter.* Even the values list ends on a deliberately blunt note ("we get sh*t done — without faff or fanfare") — the one moment of personality against an otherwise composed register.

**Single job of the homepage:** move a visitor from "who is this" → "proof they're good" (logos, case studies, reviews) → "talk to us" (contact form), with almost no filler in between.

---

## 2. Color palette

| Token | Approx. value | Use |
|---|---|---|
| `--march-ink` | `#111111` | Primary text, dark logo lockup, nav |
| `--march-paper` | `#FFFFFF` | Base background |
| `--march-fog` | `#F5F5F3` | Section backgrounds alternating with white (case studies, testimonials) |
| `--march-yellow` | `#F4C430` (accent, verify exact) | The one brand accent — used sparingly as small circular motifs, not as large fills |
| `--march-muted` | `#6B6B6B` | Secondary copy, captions, meta labels |
| `--march-line` | `rgba(0,0,0,0.08)` | Hairline dividers between sections/cards |

**Rule:** this is a near-monochrome system with **one** accent color used as punctuation (small shapes, not backgrounds or buttons). Buttons and CTAs stay ink-on-white or white-on-ink — the yellow never carries text or large surface area. That restraint is the signature, not the color itself.

---

## 3. Typography

| Role | Character | Notes |
|---|---|---|
| Display / H1-H2 | Clean grotesque sans, tight tracking, medium-high weight | Headlines read like editorial pull-quotes, not marketing banners — short line breaks are used deliberately (e.g. "Brand Authority, / By Design.") |
| Body | Neutral sans, generous line-height (~1.5–1.6) | Kept small (16–18px) relative to the display scale — the contrast between huge headline and modest body text is part of the hierarchy |
| Labels / eyebrows | Small caps or uppercase, letter-spaced, muted color | Used above headings ("Our Story," "Our Values") to segment editorial-style content blocks |

Type scale is wide and dramatic: display sizes swing large (clamp-style responsive scaling), while body copy stays restrained — this contrast, not decorative flourish, is what gives the pages their "quiet confidence."

---

## 4. Layout & grid

- **Max content width** ~1200–1280px, generous side gutters, lots of whitespace between sections (feels like 100–140px vertical section padding on desktop).
- **Alternating section backgrounds** (white → fog → white) are the only device used to separate sections — no heavy borders or shadows between them.
- **Logo strip:** a dense, wrapping grid of client logos ("Brands that trust March") — deliberately plain, grayscale-feeling, no cards or borders, just logos on white. Volume itself is the credibility signal.
- **Case-study grid:** large image-led cards, each captioned with client name + one-line outcome descriptor ("Brand Transformation," "Digital Transformation") — copy is minimal, the work is the content.
- **Testimonials:** plain-text quotes, no card chrome, attributed with name / title / company stacked in three lines. No star ratings, no avatars — the words carry the weight.
- **Insights/blog grid:** image + headline + one-sentence summary, arranged as a simple repeating card grid, not a magazine masonry layout.
- **Stats counters:** ("Happy Clients," "Successful Projects," "Core Services," "Years Established," "Google Reviews") shown as large numerals with small caption underneath — a single row, evenly spaced, no icons.
- **Footer:** two-column layout — brand/contact block on one side, link columns on the other, plus trust badges (Google rating, Clutch, Awwwards) bottom-most, small and grayscale.

ASCII shape of the homepage:

```
[ sticky nav: logo | links | — ]
[ big display headline, centered, generous top/bottom space ]
[ row of case-study cards, image-led ]
[ "Amplify Your Brand" — mission statement + yellow accent motif + CTA link ]
[ dense wrapping grid of client logos ]
[ 3 plain-text testimonials, stacked or in a row ]
[ "Latest Design Insights" — blog card grid + "view all" link ]
[ stats row: 5 big numbers ]
[ closing CTA block: "Join the brands surging ahead" + email/phone ]
[ contact form ]
[ footer: brand block | link columns | trust badges | legal line ]
```

---

## 5. Components

- **Nav:** logo left, flat text links right, no button styling on nav items themselves — CTA (if any) is a single filled pill, kept separate from the link list.
- **Buttons:** simple pill or rectangle, ink-filled with white text, or white with ink border — never colored fills. One primary action per section, not multiple competing CTAs.
- **Cards:** almost borderless — separation comes from whitespace and background alternation, not drop shadows or heavy strokes.
- **Forms:** plain-labeled fields, required markers as "(Required)," a single dropdown for enquiry type ("I'm looking for a quote," "I'm offering my own services," etc.) — functional, not stylized.
- **Motif:** small yellow circles used near mission-statement copy ("Amplify Your Brand") — the one recurring graphic device on the whole site. It appears in restrained multiples (e.g. three), never as a pattern or background fill.

---

## 6. Motion

Nothing flashy is evident in the content structure — this reads as a site that trusts typography and whitespace over animation. If motion is added: keep it to subtle scroll-reveals (fade + slight rise) and counter/number count-ups for the stats row — exactly the kind of restrained motion already present in the ROF Network build (`.reveal` classes, `animateMetrics`), not new large-scale effects.

---

## 7. Applying this to the existing codebase

Your current `home.page.scss` already uses a similar structural approach (CSS custom properties on `:host`, alternating `.section-fog` backgrounds, `.reveal` scroll animations, a serif/sans display+body pairing). To move the ROF Network build toward this reference:

1. **Simplify the palette to one accent.** Swap the current peach/brown accent system for a single accent color (yellow, if you want to echo March directly) used only in small motifs — not on cards, buttons, or large fills.
2. **Widen the contrast between display and body type.** Push `--font-display` sizes larger and keep body copy modest and muted (`--rof-muted`) — you're most of the way there already.
3. **Flatten the card chrome.** Reduce shadows/borders on `.pillar-card`, `.asset-card`, `.price-card` — let `.section-fog` vs `.rof-paper` alternation do the separating instead.
4. **Make testimonials plain-text.** Drop the accent-card treatment on the quote section in favor of unstyled quote + three-line attribution, March-style.
5. **Keep the existing `.reveal` and count-up patterns** — they already match the restrained-motion direction described above.

---

*Note: this document is a content/structure/voice reference built from what's readable on the live pages, not an extracted stylesheet. For pixel-exact colors, fonts, and spacing, inspect marchbranding.com's computed styles directly in browser devtools.*
