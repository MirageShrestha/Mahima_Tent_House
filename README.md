# Mahima Tent House Website

A bilingual static Astro website for Mahima Tent House, Kathmandu, Nepal. Built with TypeScript, plain CSS, Lucide icons, and the supplied photographs.

## Current status

- Project structure created
- Draft business information recorded
- Eleven event photographs added to `assets/images/gallery/`
- Owner portrait added to `assets/images/about/founder.png`
- Astro implementation complete; optimized images generated during build
- No website has been published

## Business details

- **Business:** Mahima Tent House
- **Owner:** Raj Kumar Shrestha
- **Experience:** More than three decades
- **Location:** Kathmandu, Nepal
- **Phone / WhatsApp:** +977 9841254558
- **Services:** tents, chairs, stages, tables, decorations, and catering equipment

## Folder structure

```text
Mahima-Tent-House-Website/
├── assets/
│   └── images/
│       ├── about/
│       └── gallery/
├── docs/
│   ├── CONTENT.md
│   └── SITE_PLAN.md
├── src/
│   └── README.md
├── .gitignore
└── README.md
```

## Install and run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro, normally http://localhost:4321.

- English: `/`
- Nepali: `/ne/`

The language button in the header links between the two versions. Each page has its own language metadata, navigation, content, image descriptions, validation messages, and WhatsApp inquiry text.

## Check, build and preview

```sh
npm run build
npm run preview
```

The build runs Astro/TypeScript checks, then generates optimized static output in `dist/`. Preview serves this output locally. No website has been deployed. For a future deployment, serve the contents of `dist/` on a static host.

In a restricted environment, run with `ASTRO_TELEMETRY_DISABLED=1` and use `npm ci --cache /tmp/mahima-npm-cache` if the default npm cache is read-only.

## Editing guide

- `src/data/business.ts`: confirmed business information, services, navigation and main English copy.
- `src/data/photos.ts`: photo selection, imports, captions and descriptive alt text.
- `src/pages/index.astro`: hero, owner section, footer, page metadata and structured data.
- `src/components/`: header/mobile menu, service cards, gallery lightbox, inquiry form, and the motion layer.
- `src/styles/global.css`: palette, layout, responsive styles and typography.
- `src/styles/readability.css`: main text sizing.
- `public/favicon.svg`: tent favicon.

The originals in `assets/images/` are preserved. Six photographs are featured in the gallery and a separate wide image is used for the hero. Astro generates responsive WebP copies at build time. To replace a photo, update its import and caption in `src/data/photos.ts`.

## WhatsApp inquiry form

Name, phone number, event location and at least one service are required. Date and message are optional. The form creates an encoded WhatsApp draft addressed to +977 9841254558. The visitor reviews and sends it in WhatsApp; the site never sends a message automatically and stores no inquiries. Direct contact links remain available without JavaScript.

## Motion and accessibility

The site uses a gentle hero zoom, staggered scroll reveals, a reading-progress line, responsive card highlights, gallery zoom, and refined button states. The effect layer uses a small local script and CSS. Visitors who enable reduced motion in their device or browser receive the same content without animation.

## Languages and fonts

English and Nepali copy is maintained together in `src/data/i18n.ts`. Edit matching entries in both languages when changing visible content. Libre Caslon Display and DM Sans support the English design; Noto Serif Devanagari and Noto Sans Devanagari support the Nepali page. All load from Google Fonts with local fallbacks.

## Before publishing

Confirm WhatsApp availability and choose a domain before adding canonical metadata. The current LocalBusiness structured data contains only confirmed information. No invented prices, reviews, founding dates or full street address are included.
