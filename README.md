# Drimod website

Responsive marketing website for Drimod, built with Next.js, React, TypeScript, and CSS Modules.

## Run locally

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is already in use, Next.js will report the alternate local URL.

## Project structure

```text
src/
  app/                  Next.js routes, layout, and global styles
  components/
    layout/             Site header, footer, and wordmark
    mockups/             Reusable phone frames and app screens
    sections/            Landing page sections
    ui/                  Shared icons, motion, and layout helpers
  content/               Site copy, legal pages, and social icon data
  lib/                   Shared design constants and utilities
public/                  Images and other assets used by the website
```

The home page is assembled in `src/app/page.tsx`. Shared marketing copy lives in `src/content/copy.ts`; each page section keeps its CSS Module beside its component.

## Useful commands

```bash
npm run dev       # Start the local development server
npm run lint      # Run ESLint
npm run build     # Create a production build
npm run start     # Serve a production build locally
```

## Deployment

The site is deployed with Vercel. Connect this project to a Vercel project, then use the Vercel dashboard or CLI to deploy. Vercel project settings and local environment files are intentionally excluded from the source tree.
