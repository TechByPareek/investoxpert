# InvestoXpert Homepage

Homepage built with Next.js (App Router), TypeScript and Tailwind CSS.

## Setup
```bash
npm install
npm run dev
```
Open http://localhost:3000. Requires Node.js 20.9 or later.

## Approach
- `components/layout`, `components/sections` and `components/ui` separate the page into reusable parts.
- Card content lives in `src/data/home.ts`.
- Images use `next/image`.

## SSR and App Router
`app/layout.tsx` holds the shared layout and `app/page.tsx` renders the `/` route.
Components are Server Components by default. `SearchBox` is a Client Component
because it uses state; it is still pre-rendered on the server and then hydrated.
`await connection()` makes the homepage render on each request (SSR).

## Limitations
- Sections are a simplified version of the Figma design; carousels and animations are not included.
- Tablet and mobile layouts are adapted from the desktop design.
- Developer names are text, and FAQ answers are placeholders.