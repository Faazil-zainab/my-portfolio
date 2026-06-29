# Mohamed Faazil — AI & Data Science Engineer Portfolio

A premium, Awwwards-style portfolio with a 3D AI-brain hero, glassmorphism, animated
gradients, custom cursor, smooth scroll and scroll-reveal motion throughout.

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (custom design tokens)
- **Three.js** + **@react-three/fiber** + **@react-three/drei** + **postprocessing** (Bloom)
- **Framer Motion** (UI animation)
- **Lenis** (smooth scroll)
- **Lucide React** (icons)

> Note: the stack targets the stable Next 14 / React 18 / R3F v8 line for
> rock-solid 3D + animation compatibility and a clean production build. It can be
> upgraded to Next 15 / React 19 / R3F v9 later if desired.

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Build for production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├─ app/
│  ├─ layout.tsx          # fonts, SEO metadata, viewport
│  ├─ page.tsx            # page composition + providers
│  └─ globals.css         # design tokens, glass/mesh utilities
├─ lib/
│  ├─ data.ts             # all content (single source of truth)
│  └─ utils.ts            # cn() helper
└─ components/
   ├─ providers/SmoothScrollProvider.tsx
   ├─ three/HeroCanvas.tsx        # 3D brain, particles, bloom
   ├─ ui/                          # cursor, loader, navbar, buttons, cards…
   └─ sections/                    # Hero, About, Skills, Experience,
                                   # Projects, Certifications, Achievements,
                                   # Contact, Footer
```

## Customising content

Edit **`src/lib/data.ts`** — personal info, roles, skills, experience, projects,
certifications and stats all live there.

- Replace `public/faazil.jpg` to change the profile photo.
- Replace `public/Mohamed-Faazil-Resume.pdf` to update the downloadable résumé.

## Highlights

- Fullscreen 3D hero (distorted AI core, wireframe shell, orbital rings,
  neuron nodes, particle field, bloom, mouse parallax)
- Glass navigation with active-section tracking + magnetic buttons
- Typing role animation, animated counters, scroll-reveal everywhere
- Filterable 3D-tilt project cards with glow borders
- Auto-scrolling certifications marquee
- Glass contact form (opens mail client) + dark Google Map
- Custom cursor (ring + glow + dot), holographic loading screen, animated footer waves
- Fully responsive, SEO metadata, `prefers-reduced-motion` respected
```
