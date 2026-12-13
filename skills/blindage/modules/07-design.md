# Module 07 — Design: a site with its own personality

Goal: the site looks **thought out by someone**, not spat out by a generator. A visitor should be able to recognize the brand without seeing the logo.

**Method**
1. Find a direction **from the project itself** (its trade, its audience, its tone), not from a trend.
2. Fix in this order: spacing → colors → typography → layout → icons and images → details.
3. Keep what already works. No full redesign without the user's approval: first propose the direction in 3 lines.

---

## 1. Find the direction

Answer these 3 questions before touching the code:
- **For whom?** (e.g. busy craftspeople, students, high-end clients)
- **What impression in 1 word?** (e.g. solid, warm, precise, playful)
- **A real-world reference?** (e.g. a print magazine, a workshop notebook, an airplane dashboard)

The answer guides everything else. A site for a plumber and a site for a music studio must not look alike.

## 2. Signs of a site "made by an AI" (to remove)

| Sign | Instead |
|---|---|
| Purple-blue gradients everywhere | 1 main color taken from the brand, used with restraint |
| Gradient text | Solid text, sharp contrast |
| Glows, colored shadows, halos | Neutral, discreet shadows, or none |
| Blurry shapes ("blobs") in the background | Plain background, or a texture tied to the trade |
| Emojis as heading icons | A single icon family with a consistent stroke, or no icon |
| "New ✨" badges, blinking elements | Nothing, or real dated information |
| Small, widely spaced UPPERCASE headings above every section | Normal headings, hierarchy through size and weight |
| Three identical "Fast / Secure / Simple" cards | Concrete proof: figures, screenshots, real testimonials |
| Very rounded corners on everything | A consistent radius (e.g. 6 px everywhere) |
| Random spacing | A fixed scale (e.g. 4, 8, 12, 16, 24, 32, 48, 64) |

## 3. Spacing

- A single spacing scale, as CSS variables (`--space-1` to `--space-8`).
- More space **between** groups than **inside** groups: that's what makes a page readable.
- Comfortable text width: 60 to 75 characters per line (`max-width: 65ch`).

## 4. Colors

- 1 brand color, 1 accent color at most, and a range of grays **slightly tinted** with the main color (more natural than a pure gray).
- Colors as CSS variables, with a light version and a dark version.
- AA contrast minimum (module 04 §10).
- Status colors (success, error, warning) are reserved for their role.

## 5. Typography

- 2 fonts at most (often 1 is enough), **hosted locally**.
- A font that fits the direction: a serif for editorial or luxury, a clean sans-serif for a tool, a monospace for technical content.
- A fixed size scale (e.g. 14, 16, 18, 22, 28, 36, 48).
- Line height: 1.5 to 1.7 for text, 1.1 to 1.25 for large headings. Large headings: slightly tighter letters (`letter-spacing: -0.01em` to `-0.02em`).
- Aligned figures in tables and prices (`font-variant-numeric: tabular-nums`).

## 6. Layout

- A simple, consistent grid. Not everything centered: left alignment reads better.
- A single main action per screen; the other buttons are secondary.
- Vary the sections: alternate text and visuals, full width and column, to avoid the "list of cards" effect.

## 7. Icons and images

- A single icon family, same stroke width, same size.
- Real images of the trade rather than generic illustrations. Failing that, simple shapes in the brand colors.
- Optimized images (`width`/`height` set, WebP/AVIF formats, `loading="lazy"` below the fold).

## 8. Interface text

- Buttons with a precise verb: "Book a slot", not "Get started".
- No empty marketing jargon (see module 09).

## 9. Details that look "pro"

- States for every element: hover, visible focus, active, disabled, loading, empty, error.
- Favicon, share image (`og:image`), clean page title.
- No filler text ("Lorem ipsum"), no dead links, no forgotten "coming soon" pages.
- The site stays beautiful when content is long, short or missing (very long name, empty list).

## 10. Minimal design system

At the end, every value (colors, spacing, sizes, radii, shadows) is in **CSS variables** in a single place. No more scattered hard-coded values.

---

## Design checklist

- [ ] Direction defined (audience, impression, reference)
- [ ] "Made by an AI" signs removed
- [ ] Single spacing scale
- [ ] Short palette in variables, light and dark
- [ ] 2 fonts maximum, hosted locally, fixed size scale
- [ ] Varied layout, one main action per screen
- [ ] Consistent icons, real and optimized images
- [ ] Buttons with precise verbs
- [ ] Every element state present
- [ ] Every design value in CSS variables
