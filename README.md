# LA COST

A responsive, quote-led service website for the Durban area. This is the initial implementation for client review.

## Run locally

Node 20.19+ or 22.12+ (Vite 7), npm.

```bash
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Deploy `dist/` to static hosting. For HTML5 client routes, configure an SPA fallback to `index.html`; Cloudflare Pages/Netlify can use the included `public/_redirects`. No backend, database, API credentials, analytics or external font requests are required.

## Design & product decisions

- One parent brand, three separate service journeys. Use **warm white (#FAF9F6)** as canvas, **charcoal (#202020)** for content, **yellow (#FFCC05)** for existing brand recognition, and **blue (#2563EB)** for actionable states. The photographs intentionally include yellow/blue objects, natural warm materials and greenery.
- The original logo is preserved in `public/media/la-cost-logo.png`, used in the footer; the header uses a compact text wordmark. The hero fan lets visitors see and choose all three services, with depth and interaction but no autoplay.
- Homepage: proposition and clickable service fan → interactive editorial service explorer with preselected task links → continuous illustrated journey → local coverage → FAQ/conversion composition. Each service page presents the applicable tasks and links directly into its own preselected quote flow.
- Quote flow: category → service-specific details → name/review → explicit WhatsApp handoff. Delivery needs collection and destination; maintenance and pest control need a suburb. No message is automatically sent. The site does not store quote drafts or promise a booking, price, availability, or a response time.
- No unverified testimonials, company sizes, accreditations, price promises, emergency coverage, or service areas beyond Durban and surrounds. Confirm pest control operator registration, electrical contractor scope, insurance, actual availability, and client-approved brand assets/content before launch.
- Homepage imagery is an original AI-generated illustrative campaign; other service pages currently retain stock photography. Neither is a portfolio or representation of verified LA COST staff/equipment. Read [homepage art direction](docs/homepage-art-direction.md) and [generation prompts](docs/homepage-photography-prompts.md).

## Competitive scan and technology trade-offs

| Approach | Complexity | Maintenance | Cost | Lock-in |
|---|---|---|---|---|
| shadcn/ui + React + Tailwind (selected) | Low–medium | Low; source-owned UI | Free/open source | Low |
| 21st.dev community component patterns | Medium; review each component | Depends on selected code | Varies by component | Low when source-owned |
| GSAP Flip / supplied FlipGallery | Medium–high | Animation lifecycle and layout testing | Library terms apply | Medium |
| WebGL distortion/scroll gradient | High | GPU/fallback, motion and mobile testing | Engineering cost | Medium |
| Hosted booking/form SaaS | Low–medium | Vendor managed | Recurring pricing possible | Higher |

The opportunity is not a novel booking engine. It's a unified, service-specific quote journey using the business's existing contact channel while preserving the editorial quality of a custom website. A full booking or tracking backend would create operational obligations that the flyer does not establish.

The supplied spotlight component is integrated and adapted for a light UI. It retains its public size, color, and class props, moves styling to the shared stylesheet, uses element-local pointer tracking, avoids per-instance global listeners and style injection, and never disables touch scrolling. CSS is sufficient for the hover motion. The supplied WebGL scroll-reveal and GSAP flip-gallery references were evaluated; they are not installed in this first release because scrolling should not be blocked by a pinned storytelling sequence, and customers must see every service simultaneously rather than cycling through hidden choices. A dedicated work gallery could use an audited FlipGallery when genuine client project imagery becomes available.

## Project structure / shadcn

```text
src/
  components/       Layout, navigation, composition and feature components
    ui/             Reusable shadcn-style primitives and spotlight-card.tsx
  features/quote/    Pure quote domain model and unit tests
  lib/              Service definitions, contact configuration and utilities
  pages/            Route-specific pages
  index.css         Tailwind entry and global design tokens
  home.css          Scoped editorial homepage layouts
  main.tsx          Router and application mounting
public/media/       Local optimised illustrations/photos and original logo
components.json     shadcn CLI configuration
```

The canonical alias `@/components/ui` resolves to `src/components/ui`. Keeping this directory separate from page compositions makes CLI additions and application-specific designs independently maintainable. The initial project has already been configured manually; no init command is necessary. To add more shadcn components run, e.g., `npx shadcn@latest add accordion`. If starting a separate project from scratch, use `npm create vite@latest -- --template react-ts`, install `tailwindcss @tailwindcss/vite`, set the alias in tsconfig and Vite, then `npx shadcn@latest init`. See https://ui.shadcn.com/docs/installation/vite and https://tailwindcss.com/docs/installation/using-vite.

```mermaid
flowchart LR
  A[Home / Service fan] --> B[Service detail]
  A --> C[Quote builder]
  B --> C
  C --> D[Service-specific validation]
  D --> E[Review message]
  E --> F[WhatsApp explicit handoff]
  A --> G[Contact Elias]
```

Core validation and service lookup are O(n) over short bounded inputs/list sizes. Pointer tracking is O(1) per event per hovered card; no per-card global listeners. Tailwind builds static CSS; images are local WebP and typography is self-hosted (Manrope variable font). Quote logic is pure and unit tested; there is no server logging of customer data.

## Photo credits

The three photos use the Unsplash License and are locally optimised for this site. Credit links:
- Delivery: [Claudio Schwarz](https://unsplash.com/photos/delivery-person-loading-cardboard-boxes-a85IYeAXgxU).
- Maintenance: [Samuel Cruz](https://unsplash.com/photos/a-man-using-a-driller-on-a-piece-of-wood-cVB7mVf5_KA).
- Pest-control visual (well-kept home, not a treatment demonstration): [Miguel luiz Tinoco](https://unsplash.com/photos/a-white-front-door-with-stone-siding-and-green-foliage-zcUt3DSPMtA).

The homepage campaign is generated and stored locally in `public/media/home/`. Obtain client approval of illustrative imagery and replace it with authentic LA COST photographs where available before publication.
