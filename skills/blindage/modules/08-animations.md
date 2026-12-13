# Module 08 — Animations and finishing touches

Goal: movements that **help** (show where an element comes from, confirm an action) and feel smooth. A useless animation is an animation to remove.

---

## 1. Should it animate?

Animate only if it serves to:
- **explain** a change (a menu that opens from its button);
- **confirm** an action (a button that reacts to the click);
- **make waiting easier** (loading).

Don't animate: actions done very often with the keyboard, elements seen 100 times a day, numbers and data that must be read quickly.

## 2. Durations

| Case | Duration |
|---|---|
| Button reaction, hover | 100 to 150 ms |
| Small elements (menu, tooltip) | 150 to 250 ms |
| Large elements (dialog, panel) | 250 to 400 ms |
| Never | more than 500 ms for an interface |

Closing is a little **faster** than opening.

## 3. Curves

- Element entering: slows down at the end (`cubic-bezier(0.2, 0.8, 0.2, 1)` or `ease-out`).
- Exiting: speeds up (`ease-in`).
- Moving across the screen: `ease-in-out`.
- Never `linear` for a movement (only for a continuous loading rotation).

## 4. Properties to animate

- **Only** `transform` (move, scale, rotate) and `opacity`. They are smooth even on a modest phone.
- Don't animate `width`, `height`, `top`, `left`, `margin`: it stutters.
- Menus and dialogs start from their trigger (`transform-origin` on the button's side) and begin slightly scaled down (`scale(0.96)`), never at `scale(0)`.

## 5. Interruption

An animation must be **interruptible**: if a menu is closed while it opens, it goes back from its current position. CSS `transition`s do this naturally; prefer them over `@keyframes` for state changes.

## 6. Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Nothing flashes more than 3 times per second.

## 7. Content that jumps (layout shift)

- Images and videos: `width` and `height` (or `aspect-ratio`) always set.
- Fonts: `font-display: swap` and a fallback font of similar size.
- Areas loaded later (ads, embeds, results): space reserved in advance.
- Changing numbers: `font-variant-numeric: tabular-nums`.

## 8. Mobile

- No effect reserved for hover: with a finger, it doesn't exist (`@media (hover: hover)` for hover effects).
- `-webkit-tap-highlight-color: transparent` and a real `:active` state.
- Full-screen height: `100dvh` rather than `100vh`.
- Form fields at 16 px minimum, otherwise the iPhone zooms the page.
- Touch areas of at least 44 × 44 px.

---

## Animations checklist

- [ ] Every animation has a role (explain, confirm, make waiting easier)
- [ ] Durations under 400 ms, closing faster
- [ ] Right curves, never `linear` for a movement
- [ ] Only `transform` and `opacity`
- [ ] Interruptible animations
- [ ] `prefers-reduced-motion` respected
- [ ] No content jumping on load
- [ ] Mobile finishing touches (hover, tap, `dvh`, 16 px, 44 px)
