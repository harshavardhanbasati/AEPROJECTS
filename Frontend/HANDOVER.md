# AE Projects Website — Deployment & Handover Guide

## 1. Repository Overview

- **Stack:** React 19, TypeScript, Vite 8, `react-router-dom`, `motion`, `lucide-react`, self-hosted Montserrat (`@fontsource/montserrat`)
- **Routes:** `/`, `/about`, `/laboratory-equipment`, `/online-analyzers`, `/turnkey-projects`, `/contact` (old `/products`, `/solutions`, `/projects` redirect)
- **Content:** `src/data/site.ts` — every piece of website text, taken from the company brochure
- **Brand assets:** `public/brand/` (logo SVGs, `og-image.png`, `apple-touch-icon.png`), `public/favicon.svg`
- **Images and video:** `public/images/photos/*.webp` (the home hero cycles six of these; list in `src/components/ui/HeroGear.tsx`)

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

1. The logo in `public/brand/` was rebuilt from the brochure. Replace it with the company's original vector logo file if one exists.
2. Photographs in `public/images/photos/` are AI-generated illustrations, not the company's own sites. Replace them with real project photographs (same file names, ~1440px wide WebP) when available, and rebuild the hero video from them.
3. Verify `sales@aeprojects.in` and all three brochure phone numbers (`+91 94925 64321`, `+91 756 941 1114`, `+91 799 727 8343`) and location labels (`Hyderabad, TS – 500 035`, `Warangal, TS – 506 001`, `Amaravathi, AP – 522 237`).
4. Confirm commercial role (supply, distribution, integration, servicing) for equipment categories and obtain written permission before displaying any manufacturer/brand logos.
5. Keep illustrative imagery labeled as illustrative until approved real facility and project photographs are available.

## 4. Vercel Deployment & GoDaddy DNS

1. Push this repository to the company's Git provider and import into Vercel (`npm run build`, output directory `dist`). `vercel.json` is included for SPA route rewrites.
2. Add both `aeprojects.in` and `www.aeprojects.in` in Vercel Project Settings → Domains.
3. Copy the exact A / CNAME records displayed in Vercel into GoDaddy DNS Management.
4. **Preserve existing email DNS records:** Do not modify or remove MX, SPF, DKIM, or DMARC TXT records in GoDaddy.
5. Wait for Vercel domain verification and managed TLS certificate issuance, then verify HTTPS on both `https://aeprojects.in` and `https://www.aeprojects.in`.
