# AE Projects — Project Decisions & Pending Content Log

This document records factual confirmations pending before final production launch and key implementation decisions made against the design specification and master build plan.

## 1. Visual Direction & Architecture Decisions

- **Design System:** Followed `AE Projects — Minimal Corporate Website Design Specification` (light warm-white `#FCFCFA` / `#FFFFFF` surfaces, primary ink `#142238`, deep navy `#1D3557` accents and footer, restrained yellow `#E7BE22` rules/highlights, Manrope typography).
- **Routing:** Implemented multi-page client-side routing (`/`, `/about`, `/solutions`, `/products`, `/projects`, `/contact`) using `react-router-dom` with `vercel.json` SPA rewrites so all pages from Section 5 of the design spec are directly addressable.
- **Contact / Enquiry Flow:** No backend or database is included in the initial static release. The contact page provides verified-pending `mailto:` and `tel:` links alongside an enquiry composer that prepares a structured email draft (`mailto:sales@aeprojects.in`) or clipboard summary, without displaying a fake server submission success state.
- **Asset Preparation:** The four approved illustrative visuals from the supplied contact sheet (`hero-industrial-laboratory.webp`, `laboratory-equipment.webp`, `engineering-team.webp`, `laboratory-overview.webp`) were restored to high-resolution `.webp` files in `public/images/` preserving original composition. A brochure-derived vector SVG mark (`public/brand/abhyshiv-logo.svg`) serves as the initial logo asset until the company provides its original vector/high-resolution logo file.

## 1a. Brochure Rebuild (December 2026)

- **Source of truth:** All website text now comes from the company brochure (`company_details.pdf`, 9 pages) and lives in `src/data/site.ts`. Content from the earlier version that was not in the brochure (solution scopes, process steps, project descriptions) was removed.
- **Structure follows the brochure:** Home (cover + We Deal In), About Us, Laboratory Equipment (Water, Oil, Bacteriology, Coal), Online Analyzers, Turnkey Projects, Contact Us. Old URLs `/products`, `/solutions`, `/projects` redirect to the new pages.
- **Logo:** Rebuilt as vector SVG from the brochure logo (yellow A/S over a 10-tooth navy gear, Montserrat wordmark). The previous prototype mark did not match the brochure and was replaced.
- **Images:** Photographs were cropped from the brochure, trimmed of page bars and generator watermarks, and tone-corrected. They come from a photo of the printed brochure, so original digital files would be sharper.
- **Copy edits:** Only spelling/grammar fixes (e.g. "Viscocity" to "Viscosity", "Chromotography" to "Chromatography", "Equipments" to "Equipment").
- **We Deal In:** Brands are shown as plain text names, not logos, until permission to display manufacturer logos is confirmed.
- **Motion:** `motion` library + CSS 3D: layered 3D gear with recessed hero video, pointer tilt on cards, 3D scroll reveals. Disabled for reduced-motion users; no WebGL dependency.

## 1b. Gradient Refresh and New Imagery (December 2026)
- **Imagery:** the brochure photographs (re-photographed print) were too low quality. They are replaced by AI-generated illustrative photographs in `public/images/photos/` (no people, text or brand names). They are representative, not the company's own installations; swap in real project photos when available.
- **Hero:** the compressed hero video and its 3D sway were replaced by six full-resolution photographs crossfading inside the logo gear (gentle zoom, slow gear turn, soft float). No play/pause button by request; slides only advance while the hero is visible and stay still for reduced-motion visitors.
- **Look:** brand navy and yellow kept, but set as gradients: navy-to-indigo hero, sections and footer; yellow-to-amber buttons and accents; gradient-filled headings with a short accent bar replace the flat yellow banner bands; glass chips replace the vertical photo labels; 18px radii and softer shadows. Motion is unchanged and still respects reduced-motion preferences.

- **Logo:** replaced with the client-supplied logo (gear + A/S monogram), traced to SVG with yellow-to-amber and navy gradients. A colour smear at the bottom-right of the supplied image was cleaned up during tracing. Favicon, touch icon and share image regenerated.
- **Contact section:** the full "Contact Us" office section now appears only on the home page and the Contact page; other pages rely on the header button and footer contacts.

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
