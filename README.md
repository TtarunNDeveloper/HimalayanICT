# Himalayan ICT Solutions — frontend rebuild

A **frontend-only review build** based on the existing public website. Uses Next.js App Router and React, JavaScript (no TypeScript requirement), local image assets, static HTML export and responsive CSS. The existing live WordPress website has not been modified.

## Run locally

Requirements: Node.js 20.9+ (Node 22 or newer recommended) and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No API keys, database setup or backend environment variables are required.

For a production-style local preview:

```bash
npm run build
npm run preview
```

The build generates the static `out/` directory. The preview command serves it on localhost:3000; set PORT if necessary.

## Implemented

- Original name, logo, brand-inspired blue/green/teal palette, contact/address and service card imagery.
- Rebuilt homepage: working manual intro slides, introduction, six service cards, capabilities, portfolio content area, contact CTA and footer.
- All nine existing navigation destinations are navigable; mobile menu and active route state.
- Contact page: native field validation, whitespace checks, enquiry review and explicitly user-initiated email-draft link. **Nothing is automatically sent, transmitted or stored.**
- About, Managed IT Services and Solutions use existing service information; Who We Serve, Resources, Business and News are clearly labelled preview shells. No invented names, metrics, products, articles, case studies, clients or business claims.
- Semantic headings, skip link, focus states, responsive layouts and reduced-motion support.
- Internal preview uses noindex/nofollow; enable indexing after content and release approval.

## Scope still to confirm

1. The seven additional section requirements and final copy, including any managed IT products, target industries, business relationships and article publishing process.
2. Company/client project names, approved assets and live URLs, verified metrics and social accounts.
3. Contact field requirements, approved recipient, privacy/cookie content and notification workflow. The form currently prepares only a local review and optional mailto draft; it is **not** an implemented contact API.
4. Node.js backend, API and MongoDB Atlas (only if required), hosting migration and deployment. No backend work has been started.

## Organisation

- `app/` — statically exported page routes, layout, and styles
- `components/` — navigation, footer, hero, service cards, icons and enquiry form
- `lib/content.js` — editable service, company and page-preview content
- `public/images/` — locally packaged assets from the existing site
- `scripts/preview.mjs` — dependency-free static preview
- `qa/` — optional smoke test and verification notes

## Asset and content provenance

Reference: https://www.himalayanictsolutions.com/ and /contact-us/, inspected 23–24 December 2026. Logo and six existing service images were retrieved from the company's public WordPress uploads for private redevelopment. See `ASSETS.md`. Confirm company rights and approved revised content before publishing. The original external theme/stock collage, abandoned slide copy, template filler, unverified zero counters, broken links and localhost URLs were intentionally excluded. Other decorative graphics are CSS and SVG composed in this frontend.

For later server integration, the enquiry interface is isolated in `components/EnquiryForm.js`. Replace the local review behavior with a confirmed, validated API workflow only after requirements are agreed.
