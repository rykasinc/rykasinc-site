# Rykas Inc Brand-Direct Amazon Resale Website

Premium B2B landing page for Rykas Inc as a brand-direct Amazon resale and channel-control partner.

The homepage positions Rykas around a concrete front-end offer: a free Amazon Channel Snapshot for consumer brands and distributors that want disciplined Amazon resale support without pricing chaos, weak listings, unauthorized seller issues, inventory gaps, MAP pressure, or channel conflict.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Next.js. In this session the site is running at `http://127.0.0.1:3002`.

## Build and verify

```powershell
npm run typecheck
npm run build
```

## Where to update site content

- Main CTAs, site URL, email, navigation labels, trust statements, snapshot checklist, comparison copy, partnership model cards, fit criteria, and future service links live in `lib/brand-content.ts`.
- Homepage section order is controlled in `app/page.tsx`.
- Reusable landing page sections live in `components/brand-sections.tsx`.
- Organization, ProfessionalService, and Service JSON-LD live in `components/SEOJsonLd.tsx`.
- Metadata, Open Graph, robots, canonical URL, and viewport settings live in `app/layout.tsx`.
- Tailwind theme colors and content scanning live in `tailwind.config.ts`.
- Shared Tailwind component classes live in `app/globals.css`.

## Proof points to add later

Use real, verifiable proof only:

- Approved brand partner examples
- Before and after listing improvements
- Real catalog review outcomes
- Real reporting screenshots with sensitive data removed
- Real case studies
- Real operational metrics

Do not add fake testimonials, fake logos, guaranteed sales claims, guaranteed MAP enforcement claims, or language implying Amazon owns, endorses, or officially partners with Rykas.

## Future service pages

Footer links are already stubbed for future URLs:

- `/amazon-channel-review`
- `/authorized-amazon-partner`
- `/amazon-fba-partner-for-brands`
- `/amazon-reseller-cleanup`
- `/amazon-map-pricing-support`
- `/brand-partner-model`
