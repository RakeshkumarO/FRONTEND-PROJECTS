Short write-up — idea, features, and ZENITUI components used
Idea

A polished developer/agency portfolio built with React + TypeScript and Vite, focused on an immersive, interactive front page. It combines traditional marketing sections (Hero, About, Services, Portfolio, Contact) with subtle 3D/canvas visuals and micro-interactions to highlight design and front-end craftsmanship.
Features

//////////////

Hero section with attention-grabbing visuals and call-to-action.
About, Services, Portfolio and Contact sections for content and leads.
Interactive 3D canvas element (Earth) for visual interest and brand flair.
Reusable UI primitives (3D nav link, shine button, custom cursor) for consistent micro-interactions.
Responsive design via Tailwind CSS and utility-first styling.
Motion/entrance animations via motion.ts.
Ready for fast local development and deployment with Vite and netlify.toml hints for Netlify.
TypeScript configuration split for standard and Dualité targets (tsconfig.*.json) to support multiple build/use cases.
ZENITUI components used (files in this project and purpose)

NavLink3D.tsx — 3D-styled navigation link used in the header for a tactile navigation effect.
ShineButton.tsx — Call-to-action button with a glossy/shine hover animation used in Hero and CTA areas.
CursorBlur.tsx — Custom cursor effect that adds a soft blur/following particle to improve perceived polish.
Header.tsx — Site header that composes NavLink3D and handles navigation layout.
Footer.tsx — Site footer with contact/credits.
Earth.tsx — Canvas/3D component (likely using Three.js or react-three-fiber) that renders an interactive Earth visual in the Hero.
src/sections/* (Hero, About, Services, Portfolio, Contact) — Section components that assemble content blocks and wire up UI primitives and motion helpers.









LIVE LINK :::::::  https://frontentproject.netlify.app/#about




