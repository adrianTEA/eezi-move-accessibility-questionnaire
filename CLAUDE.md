# CLAUDE.md — Frontend Website Rules

## Always Do First

- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Stack

- **Framework:** Next.js (App Router)
- **UI Components:** shadcn/ui — always use shadcn primitives before writing custom components
- **Package Manager:** Bun — never use `npm` or `npx`. Use `bun`, `bunx`, and `bun add` exclusively.

## Reference Images

- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Local Server

- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `bun run dev` (serves the project at `http://localhost:3000`)
- If the server is already running, do not start a second instance.

## Project Setup

- Scaffold new projects with: `bunx create-next-app@latest --typescript --tailwind --eslint --app`
- Add shadcn: `bunx shadcn@latest init`
- Add shadcn components: `bunx shadcn@latest add <component>`
- Install packages with: `bun add <package>`
- Never use `npm install`, `npm run`, `npx`, or `yarn`.

## Screenshot Workflow

- Puppeteer is installed at `C:/Users/nateh/AppData/Local/Temp/puppeteer-test/`. Chrome cache is at `C:/Users/nateh/.cache/puppeteer/`.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- `screenshot.mjs` lives in the project root. Use it as-is.
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Output Defaults

- Use Next.js App Router conventions (`app/` directory, `page.tsx`, `layout.tsx`, `loading.tsx`, etc.)
- Compose pages from shadcn/ui components. Extend with Tailwind utility classes as needed.
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive
- Use `next/image` for all images and `next/font` for fonts

## shadcn/ui Usage

- Always reach for a shadcn primitive first: `Button`, `Card`, `Dialog`, `Sheet`, `Input`, `Badge`, etc.
- Override shadcn styles via `className` props using Tailwind — never edit files inside `components/ui/` directly.
- Keep `components/ui/` pristine so shadcn upgrades remain non-breaking.
- Place custom, composite components in `components/` (not `components/ui/`).

## Brand Assets

- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.
- Register brand colors in `tailwind.config.ts` under `theme.extend.colors` so they're available as utilities.

## Anti-Generic Guardrails

- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans via `next/font`. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Hard Rules

- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color
- Do not use `npm`, `npx`, or `yarn` — Bun only
- Do not write custom UI primitives when a shadcn component already exists
