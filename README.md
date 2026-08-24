# Cinematic Hero Site

A cinematic, kinetic-scroll hero landing page built with Next.js, React, Tailwind CSS, Framer Motion, and GSAP. The experience uses a frame-based hero sequence, smooth scrolling, responsive typography, and a dark editorial visual system.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 |
| UI | React 19, Tailwind CSS 4 |
| Animation | Framer Motion, GSAP, Lenis |
| Icons | Lucide React |
| Language | TypeScript |

## Getting started

Install dependencies with Bun:

```bash
bun install
```

Start the development server:

```bash
bun run dev
```

Then open [http://localhost:3000](http://localhost:3000) in a browser.

## Production build

```bash
bun run build
bun run start
```

The project is configured for a static Next.js export. The `public/hero/frames` directory contains the frame assets used by the cinematic hero sequence.

## Available scripts

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the local development server |
| `bun run build` | Create a production build |
| `bun run start` | Run the production server |
| `bun run lint` | Run ESLint |

## Deployment

The live site is available at [https://cinematic-hero-site.netlify.app](https://cinematic-hero-site.netlify.app).

The site is ready to deploy on Netlify as a static Next.js application. Configure the build command as `bun run build` and publish the generated `out` directory.
