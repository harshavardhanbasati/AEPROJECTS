# AE Projects Website — Deployment & Handover Guide

## 1. Repository Overview

- **Stack:** React 19, TypeScript, Vite 8, `react-router-dom`, `lucide-react`
- **Routes:** `/`, `/about`, `/solutions`, `/products`, `/projects`, `/contact`
- **Data Modules:**
  - `src/data/company.ts` — Company identity, overview, mission, vision, regional contact numbers, and `mailto:` builder
  - `src/data/navigation.ts` — Header/footer primary links
  - `src/data/solutions.ts` — Core capabilities, solution scopes, working process, and project capability areas
  - `src/data/productCategories.ts` — Six equipment categories and online analyzer application matrix
- **Visual Assets:**
  - `public/images/hero-industrial-laboratory.webp`
  - `public/images/laboratory-equipment.webp`
  - `public/images/engineering-team.webp`
  - `public/images/laboratory-overview.webp`
  - `public/brand/abhyshiv-logo.svg`, `public/brand/abhyshiv-logo-light.svg`, `public/favicon.svg`

## 2. Local Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## 3. Pre-Launch Checklist (Content & Asset Verification)

Before connecting `aeprojects.in` in production, confirm the following items tracked in `DECISIONS.md`:

1. Replace `public/brand/abhyshiv-logo.svg` and `public/brand/abhyshiv-logo-light.svg` with the company's official source SVG/PNG logo files if supplied.
2. Replace `laboratory-equipment.webp`, `engineering-team.webp`, and `laboratory-overview.webp` with the original full-resolution `.webp` assets (if higher-res source exports are available) or approved company photographs.
3. Verify `sales@aeprojects.in` and all three brochure phone numbers (`+91 94925 64321`, `+91 756 941 1114`, `+91 799 727 8343`) and location labels (`Hyderabad, TS – 500 035`, `Warangal, TS – 506 001`, `Amaravathi, AP – 522 237`).
4. Confirm commercial role (supply, distribution, integration, servicing) for equipment categories and obtain written permission before displaying any manufacturer/brand logos.
5. Keep illustrative imagery labeled as illustrative until approved real facility and project photographs are available.

## 4. Vercel Deployment & GoDaddy DNS

1. Push this repository to the company's Git provider and import into Vercel (`npm run build`, output directory `dist`). `vercel.json` is included for SPA route rewrites.
2. Add both `aeprojects.in` and `www.aeprojects.in` in Vercel Project Settings → Domains.
3. Copy the exact A / CNAME records displayed in Vercel into GoDaddy DNS Management.
4. **Preserve existing email DNS records:** Do not modify or remove MX, SPF, DKIM, or DMARC TXT records in GoDaddy.
5. Wait for Vercel domain verification and managed TLS certificate issuance, then verify HTTPS on both `https://aeprojects.in` and `https://www.aeprojects.in`.
