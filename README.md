# Sahan Restaurant — Day 6 of 30 Days of Coding

A single-page website for **Sahan**, a family-run wood-fired Somali kitchen in Mogadishu. Built with plain HTML, CSS, and JavaScript — no frameworks, no build step, no dependencies.

## Features

- **Hero section** with hours, location, phone, and price range at a glance
- **Filterable menu** — Full Menu / Starters / Mains / Drinks tabs with keyboard support (←/→) and `aria-live` result counts
- **Deep-linkable categories** — the active filter is written to the URL (`?cat=mains`) and restored on load
- **About section** with daily routine, story, and an opening-hours table
- **Reservation form** with client-side validation (required fields, guest count 1–20, date min = today), error/success states, and a simulated send
- **Legal pages** — Terms of Service and Privacy Policy
- **Accessible** — skip link, semantic landmarks, labeled form fields, visible focus styles, `prefers-reduced-motion` support
- **Responsive** — CSS Grid layouts that collapse to a single column under 860px

## Tech stack

| Layer    | Details                                                        |
| -------- | -------------------------------------------------------------- |
| Markup   | Semantic HTML5 (`index.html`, `terms.html`, `privacy.html`)     |
| Style    | Single stylesheet with CSS custom properties (`styles.css`)     |
| Behavior | Vanilla ES5-compatible JS in one IIFE (`app.js`)                |
| Fonts    | Fraunces + Public Sans via Google Fonts (preloaded)             |
| Images   | Local assets in `img/` with explicit width/height + lazy loading |

## Project structure

```
├── index.html      # Home, menu, about, visit + reservation form
├── terms.html      # Terms of Service
├── privacy.html    # Privacy Policy
├── styles.css      # Design tokens, layout, components, responsive rules
├── app.js          # Menu filter + reservation validation
└── img/            # Hero, chef, interior, and 8 dish photos
```

## Run locally

No build required. Open directly:

```bash
start index.html
```

Or serve with any static server:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## Design notes

- **Palette**: warm paper background (`#FAF6EF`), terracotta accent (`#9A3412`), olive details (`#3F4A2A`) — defined as CSS variables in `:root`
- **Type**: Fraunces for headings, Public Sans for body text
- **Spacing**: consistent 8px-based scale (`--space-1` through `--space-7`)
- **Motion**: hover-only color swaps; all transitions/animations disabled under `prefers-reduced-motion`

## Browser support

Modern evergreen browsers (Chrome, Firefox, Edge, Safari). Uses `URLSearchParams`, CSS Grid, `aspect-ratio`, and `clamp()`.

## Author

Part of a **30 Days of Coding** challenge — Day 6.
