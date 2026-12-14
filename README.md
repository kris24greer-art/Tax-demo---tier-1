# Alder & Mercer CPAs (Tier 1: Pro Website & Care)

Lightweight, zero-runtime-dependency **Tier 1** landing page for **Alder & Mercer CPAs** in Medford, Oregon. Built as a clean starter companion to the flagship **Tier 2** site (`https://tax-demo.kris24greer.workers.dev/`).

## Included Scope

- Single-row sticky header with click-to-call phone link and mobile menu
- Typographic essentials hero with Medford office address, hours, phone, email, and Google Maps link
- Concise 3-card core services and transparent starting fees overview
- Compact Medford practice overview, client focus areas, and professional credentials strip
- Direct email-to-inbox contact form with clean confirmation state
- Inline SVG favicon and `AccountingService` JSON-LD schema

## Commands

```bash
npm install
npm run typecheck
npm run build
npm run preview
```

Deploy the compiled `dist/` directory directly to Cloudflare Workers, Cloudflare Pages, or any static host. To rebrand for another tax practice, edit `src/data/firmData.ts` and `index.html`.
