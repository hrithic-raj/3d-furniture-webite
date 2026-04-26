# Al Masader Woodwork — Next.js Website

A premium furniture & interior fit-out website built with Next.js 14, Tailwind CSS, GSAP, and React Three Fiber.

## Tech Stack

| Library | Purpose |
|---------|---------|
| **Next.js 14** (App Router) | Framework & routing |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **GSAP + ScrollTrigger** | Scroll animations & hero entrance |
| **React Three Fiber** | 3D chair model in hero |
| **@react-three/drei** | Three.js helpers (Float, Sparkles, Environment) |
| **Three.js** | 3D engine |

## Color System

| Variable | Value | Usage |
|----------|-------|-------|
| `--brown` | `#432A1C` | Primary brand color |
| `--brown-light` | `#6B4230` | Hover states |
| `--brown-dark` | `#2A1A10` | Deep backgrounds |
| `--cream` | `#F9F9F9` | Light backgrounds & text on dark |
| `--gold` | `#F0CB97` | Accent color, CTAs, highlights |

## Project Structure

```
woodcraft-uae/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page (Hero + Why + Services preview)
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Full services list (8 services)
│   ├── gallery/page.tsx    # Filterable gallery grid
│   └── contact/page.tsx    # Contact form + info
├── components/
│   ├── Navbar.tsx          # Fixed nav with scroll effect + mobile menu
│   ├── Footer.tsx          # Site footer
│   ├── HeroCanvas.tsx      # R3F 3D rotating chair
│   └── useScrollReveal.ts  # GSAP scroll reveal hook
├── styles/
│   └── globals.css         # Global styles + Tailwind + CSS variables
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Setup & Installation

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Build for production
npm run build
npm start
```

## Pages

- **`/`** — Hero with 3D rotating chair, Why Choose Us, Services preview, CTA band
- **`/about`** — Company story, values grid, reach by sector
- **`/services`** — All 8 services with alternating layout (Custom Furniture, Office Fitouts, Exhibition Stands, Kiosks, Carpentry, Polishing, Renovation, Restoration)
- **`/gallery`** — Filterable masonry grid with category tabs
- **`/contact`** — Split layout: contact info + enquiry form

## Customization

### Replacing Emoji with Real Photos

In `HeroCanvas.tsx`, the 3D chair is built from scratch with Three.js primitives. To use a GLTF model instead:

```tsx
import { useGLTF } from '@react-three/drei'

function Chair() {
  const { scene } = useGLTF('/models/chair.glb')
  return <primitive object={scene} />
}
```

### Adding Real Gallery Images

Replace the emoji/gradient gallery boxes in `app/gallery/page.tsx` with Next.js `<Image>` components:

```tsx
import Image from 'next/image'
// Replace the gradient div with:
<Image src="/gallery/project-1.jpg" alt={title} fill className="object-cover" />
```

### Contact Form Backend

The form in `app/contact/page.tsx` currently just sets a "sent" state. To connect it to a real backend:

1. **Resend / SendGrid** — Add an API route at `app/api/contact/route.ts`
2. **Formspree** — Replace `handleSubmit` with a `fetch` to your Formspree endpoint
3. **Netlify Forms** — Add `data-netlify="true"` attribute if deploying to Netlify

## Deployment

### Vercel (recommended)
```bash
npx vercel
```

### Netlify
```bash
npm run build
# Deploy the `.next` folder
```

### Custom Server
```bash
npm run build
NODE_ENV=production npm start
```
