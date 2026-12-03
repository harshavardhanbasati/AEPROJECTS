# ABHYSHIV Engineering & Projects — website (aeprojects.in)

React 19 + TypeScript + Vite. Content follows the company brochure; see `DECISIONS.md`.

```bash
npm install
npm run dev       # local development
npm run build     # type-check and production build to dist/
npm run lint
npm run preview   # serve the production build
```

Set `VITE_API_BASE_URL` (see `.env.example`) to send the contact form to the FastAPI backend in `../backend`.
Without it, the form prepares an email to sales@aeprojects.in instead.

## Where things are

| Path | What |
|---|---|
| `src/data/site.ts` | All website text, lists, offices and enquiry categories (from the brochure) |
| `src/pages/` | Home, About Us, Laboratory Equipment, Online Analyzers, Turnkey Projects, Contact Us, 404 |
| `src/components/motion/` | `Reveal` (scroll reveal with a slight 3D fold) and `Tilt3D` (pointer-following 3D tilt) |
| `src/components/ui/GearVideo.tsx` | Home hero: looping video inside a layered 3D gear |
| `public/brand/` | Logo SVGs rebuilt from the brochure, link-preview image, app icon |
| `public/images/photos/` | AI-generated illustrative photographs (see DECISIONS.md) |
| `public/media/` | Hero video loop (WebM + MP4) and poster |

## Motion

Animation uses the `motion` library and CSS 3D transforms only (no WebGL), to keep the site light.
Everything respects the visitor's "reduce motion" setting; the pointer tilt only runs on mouse/trackpad
devices, and the hero video only plays while visible and has a pause button.
