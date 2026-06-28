# Sharad Chavda — Portfolio 2.0

Welcome to the open-source repository of my personal portfolio. Built with a focus on high performance, clean architecture, and fluid aesthetics, this project serves as both my digital identity and a modern showcase of Next.js capabilities.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, `clsx`, `tailwind-merge`
- **Animations**: Framer Motion, `@react-three/fiber`
- **UI Components**: Shadcn UI, Aceternity UI
- **Resume Integration**: `react-notion-x` (Native Notion rendering)

## Features

- **Dual Theme Support**: Beautiful light and dark modes natively hooked to system preferences.
- **Dynamic Meta Architecture**: SEO metadata generated entirely from a localized config file.
- **Native Notion Rendering**: Resume page fetches directly from Notion API to render react components instead of iframes.
- **Fluid Micro-Interactions**: Hover effects, fade-ins, and spotless card spotlights crafted for 60fps performance.
- **100 Lighthouse Score**: Highly optimized layout without heavy blocking threads.

## Quick Start

To clone and run this portfolio locally:

```bash
# 1. Clone the repository
git clone https://github.com/sharad-77/Portfolio-2.0.git

# 2. Install dependencies (Bun recommended)
cd Portfolio-2.0
bun install

# 3. Run the development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customizing for Yourself

If you want to fork this and use it as your own portfolio:

1. Update `config/site.ts` with your bio, links, and details.
2. Update the `data/` folder arrays for your specific experiences, projects, and skills.
3. Replace `public/images/Profile.png` with your own avatar.
4. Update the Notion Page ID in `app/(main)/resume/page.tsx` if you want native resume rendering.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
