# AE Projects — Project Decisions & Pending Content Log

This document records factual confirmations pending before final production launch and key implementation decisions made against the design specification and master build plan.

## 1. Visual Direction & Architecture Decisions

- **Design System:** Followed `AE Projects — Minimal Corporate Website Design Specification` (light warm-white `#FCFCFA` / `#FFFFFF` surfaces, primary ink `#142238`, deep navy `#1D3557` accents and footer, restrained yellow `#E7BE22` rules/highlights, Manrope typography).
- **Routing:** Implemented multi-page client-side routing (`/`, `/about`, `/solutions`, `/products`, `/projects`, `/contact`) using `react-router-dom` with `vercel.json` SPA rewrites so all pages from Section 5 of the design spec are directly addressable.
- **Contact / Enquiry Flow:** No backend or database is included in the initial static release. The contact page provides verified-pending `mailto:` and `tel:` links alongside an enquiry composer that prepares a structured email draft (`mailto:sales@aeprojects.in`) or clipboard summary, without displaying a fake server submission success state.
- **Asset Preparation:** The four approved illustrative visuals from the supplied contact sheet (`hero-industrial-laboratory.webp`, `laboratory-equipment.webp`, `engineering-team.webp`, `laboratory-overview.webp`) were restored to high-resolution `.webp` files in `public/images/` preserving original composition. A brochure-derived vector SVG mark (`public/brand/abhyshiv-logo.svg`) serves as the initial logo asset until the company provides its original vector/high-resolution logo file.

## 2. Content Pending Company Confirmation (`CONTENT REQUIRED`)

Before production launch on `aeprojects.in`, the company must confirm:

1. **Official Logo File:** Supply original high-resolution SVG or transparent PNG logo to replace the brochure-derived `public/brand/abhyshiv-logo.svg` prototype mark.
2. **Company Display Naming:** Confirm public display usage of `ABHYSHIV Engineering & Projects Pvt. Ltd.` and short brand name `AE Projects`.
3. **Contact Details (from Brochure Page 9):**
   - Sales email: `sales@aeprojects.in` (confirm active inbox & routing)
   - Hyderabad: `+91 94925 64321`, `Hyderabad, TS – 500 035`
   - Telangana: `+91 756 941 1114`, `Warangal, TS – 506 001`
   - Andhra Pradesh: `+91 799 727 8343`, `Amaravathi, AP – 522 237`
   - Confirm whether full street addresses, office hours, or Google Maps pins should be published.
4. **Commercial Role & Partner Brands:** Confirm exact commercial relationship (supply, distribution, system integration, or servicing) for listed equipment categories and whether any manufacturer/brand logos shown in the brochure (`We Deal In` strip) have permission to appear on the website.
5. **Real Project & Team Media:** Supply approved photographs of actual facilities, completed projects, and case-study metrics to replace illustrative visuals and unlock a dedicated Case Studies section.
6. **Backend Enquiry Form & Legal Pages:** Confirm if a serverless/API enquiry endpoint, privacy policy, and analytics configuration are required in a subsequent phase.
