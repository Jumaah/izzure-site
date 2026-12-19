# IZZURE — Design Prototype (review build)

Code-rendered visual prototype for creative direction and UX validation.
It is **not** an editable native Figma file and **not** production code.

## Screens (hash routes, shareable)

| Route | Screen |
|---|---|
| `#/` | Home: hero → philosophy → collection (moment filter) → story preview (dark) → closing |
| `#/fragrance/izhar` · `layan` · `ghaym` · `sirr` | Fragrance page: sticky gallery, notes, WhatsApp, share, mood band, next, others |
| `#/maison` | Brand story: dark opening → founding question → chapters on a gold thread → vision finale |

Shared on every page: header (transparent → solid on scroll, inverse over dark), full-screen mobile menu,
WhatsApp inquiry sheet (centered on desktop, bottom sheet on mobile), closing scene with footer.

## Review toolbar (bottom-left, prototype only)

- **Desktop / Mobile 390**: renders the live site inside a 390 × 844 device frame.
- **Placeholders**: outlines every asset or text block that must be replaced before launch.

## Where things live

- `src/index.css`: design tokens (`:root`), type scale, components, responsive rules (mobile ≤ 860px), motion.
- `src/data.ts`: all content. Placeholders are flagged (`imageIsPlaceholder`, `latinIsPlaceholder`, `value: null`).
- `src/components.tsx`: header, mobile menu, inquiry sheet, closing/footer, fragrance visual.
- `src/pages/*`: Home, FragrancePage, Maison.

## Content status

Real (from the current site): hero line and lede, the four names and one-line descriptions, Izhar's
description and notes, attributes, the four story chapters, contact details and the response promise.

Needs replacement or confirmation:

- Product photography: all four fragrances use the Izhar bottle cropped from the current modal.
  Required: consistent 4:5 shots per fragrance, plus a collection group shot for the hero frame.
- Notes and full descriptions for Layan, Ghaym and Sirr.
- Latin spellings Layan / Ghaym / Sirr (proposed).
- Volumes for Ghaym and Sirr.
- WhatsApp number (`963937387728`), email, location: taken from the current site; confirm.
- Instagram URL.
- Story chapter photos are low-resolution crops from the current site; supply originals.
- Mood imagery from Unsplash (lilac, sand, concrete light, incense, leaf shadow, curtain shadow) is
  atmospheric reference only.

## Interaction notes

- Reveals: fade + rise once per element; page change fades; card → page uses the View Transitions API
  (shared `fv-{slug}` image name) where supported.
- All motion collapses under `prefers-reduced-motion`.
- Inquiry message is prefilled: `مرحبًا IZZURE، أودّ الاستفسار عن عطر «{name}» ({volume}).` and is editable before opening WhatsApp.
- Mobile fragrance page shows a floating WhatsApp bar only after the image scrolls away and while the inline action is out of view.
