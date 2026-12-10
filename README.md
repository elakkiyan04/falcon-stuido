# Falcon Studio

A minimal, editorial photography studio website built with Next.js App Router, TypeScript, Tailwind CSS, CSS Modules, and Framer Motion, featuring a centralized WhatsApp booking flow and a dedicated filterable photography gallery.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Modules + Centralized CSS Variables (`src/shared/styles/theme.css`)
- **Typography**: `Cormorant Garamond` (headings & italic hero tagline) and `Montserrat` (body) via `next/font/google`
- **Animation**: Framer Motion (with `prefers-reduced-motion` support)
- **Icons**: Lucide React
- **Image Optimization**: Next.js `<Image>` with AVIF & WebP support

## Architecture

The codebase follows a feature-based modular architecture with separated `presentation`, `domain`, and `infrastructure` layers:

```text
falcon-studio/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── about/
│   │   ├── testimonials/
│   │   ├── process/
│   │   └── gallery/
│   └── logos/
│       ├── falcon-logo.svg
│       └── TRUVO_Logo.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── gallery/page.tsx
│   ├── config/
│   │   └── site.config.ts
│   ├── features/
│   │   ├── navbar/
│   │   ├── hero/
│   │   ├── about/
│   │   ├── services/
│   │   ├── testimonials/
│   │   ├── process/
│   │   ├── cta/
│   │   ├── faq/
│   │   ├── gallery/
│   │   ├── booking/
│   │   └── footer/
│   └── shared/
│       ├── components/
│       └── styles/theme.css
```

## Installation & Development

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from the example:

```bash
cp .env.example .env.local
```

3. Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## WhatsApp & Business Configuration

All studio metadata, navigation links, logo paths, and integrations are centralized in `src/config/site.config.ts` and environment variables:

1. Open `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` using international format **without** `+`, spaces, or dashes:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=15551234567
NEXT_PUBLIC_DEVELOPER_URL=https://truvo-website-url.com
```

2. When a visitor submits the **Book Now** modal, the form validates all required inputs, prevents past dates, and opens:

```text
https://wa.me/WHATSAPP_NUMBER?text=ENCODED_MESSAGE
```

## Replacing Photographs & Logos

Replace the placeholder photography in `public/images/` while keeping filenames consistent (or update paths in the corresponding `infrastructure/*.data.ts` file):

- **Hero Slider** (`public/images/hero/`): `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` (`src/features/hero/infrastructure/hero.data.ts`)
- **About Portrait** (`public/images/about/`): `about-portrait.jpg` (`src/features/about/infrastructure/about.data.ts`)
- **Timeless Flair Banner** (`public/images/testimonials/`): `timeless-flair.jpg` (`src/features/testimonials/infrastructure/testimonials.data.ts`)
- **The Process (B&W)** (`public/images/process/`): `process-1.jpg`, `process-2.jpg`, `process-3.jpg` (`src/features/process/infrastructure/process.data.ts`)
- **Gallery** (`public/images/gallery/`): configured in `src/features/gallery/infrastructure/gallery.data.ts`
- **TRUVO Footer Logo**: replace `public/logos/TRUVO_Logo.svg` directly with the official asset if updating externally.

## Production Build & Verification

Run type-checking, linting, and the production build:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Vercel Deployment

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Configure the environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, and optionally `NEXT_PUBLIC_DEVELOPER_URL`) in **Project Settings → Environment Variables**.
4. Deploy — Vercel automatically builds and optimizes Next.js App Router pages and images.
