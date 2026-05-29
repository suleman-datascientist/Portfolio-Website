# Khadija Kashif — Portfolio (Next.js)

A professional Next.js 14 portfolio website built from the Stitch design reference.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS with the original `Professional Intelligence` design tokens
- Montserrat (Google Fonts) + Material Symbols Outlined
- Fully responsive, accessible, animated dashboard counters & SVG skill rings

## Sections
1. Sticky black glass Navbar
2. Hero — black canvas with glowing brand accent
3. About — navy curved card with skill rings & certifications
4. Skills — 6 dark glass cards with bullet capabilities
5. Strategic Performance — animated dashboard with counters & progress bars
6. Brands I've Grown — 6 case-study cards with floating logos
7. Captivating Post Designs — 12-image gallery
8. Welcome / Showreel — full-bleed video poster
9. Final CTA
10. Footer — contact form, info cards, social links

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build
```bash
npm run build && npm start
```

## Customize
- Colors / spacing / typography: `tailwind.config.ts`
- Copy & links: each component in `components/`
- Brand cards: `components/Brands.tsx`
- Contact details: `components/Footer.tsx`
