# FIT3 Premium Automotive

FIT3 Premium Automotive is a cinematic scroll-based website for premium car wash, detailing, and automotive preservation. The experience combines immersive motion, high-end branding, and responsive sections for services, packages, brand story, and testimonials.

## Powered By

Powered by **Luxera Cognitive Resources**.

## Build Credit

Building efficiently by **Khairulanuar Khaidir**.

## Copyright

All source code in this repository is the intellectual property of **Luxera Cognitive Resources**.

Copyright (c) 2026 Luxera Cognitive Resources. All rights reserved.

## Overview

This project delivers:

- scroll-driven hero storytelling
- premium automotive branding
- responsive desktop and mobile layouts
- animated content sections
- canvas-based frame rendering for the hero experience
- a polished call-to-action flow for high-value service presentation

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Motion
- Lenis
- Lucide React
- @phosphor-icons/react
- Express
- Google GenAI SDK

## Project Structure

- `src/App.tsx` - main page composition
- `src/main.tsx` - app bootstrap
- `src/index.css` - global styles
- `src/components/ScrollHero.tsx` - scroll-based hero renderer
- `src/components/Sections/Content.tsx` - services and content sections
- `src/components/ui/CpuArchitecture.tsx` - decorative UI layer
- `src/components/ui/AnimatedSection.tsx` - animated section wrapper
- `public/desktop-frame/` - desktop hero frames
- `public/mobile-frame/` - mobile hero frames
- `public/fit3-logo.PNG` - primary logo asset

## Requirements

- Node.js 18 or newer
- npm

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Update `.env.local` if your deployment uses API keys or runtime configuration.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local Vite URL shown in the terminal.

## Available Scripts

- `npm run dev` - start the development server on port 3000
- `npm run build` - create a production build
- `npm run preview` - preview the production build locally
- `npm run lint` - run TypeScript type checking
- `npm run clean` - remove the `dist` folder

## Environment Variables

The project includes `.env.example` with the expected runtime variables.

- `GEMINI_API_KEY` - used for Gemini-related API calls
- `APP_URL` - application URL for hosted environments or callbacks

## Notes

- The hero section depends on large frame assets in `public/desktop-frame/` and `public/mobile-frame/`.
- If those assets change, the scroll storytelling experience will change as well.
