# AGENTS.md — Portfolio Revamp Rules

## Tech Stack (Locked)
- Framework: Vue 3 (`<script setup>`, Composition API, modern JavaScript — no TypeScript unless explicitly requested)
- Build Tool: Vite (npm)
- Styling: Tailwind CSS v4 (`@tailwindcss/vite`, `@import "tailwindcss";`, `@theme` in `src/assets/main.css`)
- Icons: `lucide-vue-next` (do not use PNG/JPG icons or emoji as UI icons)
- Utilities: `@vueuse/core` (preferred for scroll/window listeners) and `cn()` helper (`clsx` + `tailwind-merge` in `src/lib/cn.js`)

## Core Engineering Rules
1. Always read `@docs/DESIGN_SYSTEM.md` before writing or editing any UI component.
2. Always read `@docs/BLUEPRINT.md` before creating folders, sections, or data files.
3. Keep content decoupled from UI: store personal bio, projects, experience, education, and activities in `src/data/*.js`. Do not hardcode long text blocks inside `.vue` templates.
4. Tailwind CSS v4 safety:
   - Use custom theme tokens defined in `src/assets/main.css` (`bg-navy-950`, `bg-navy-900`, `border-navy-800`, `text-brand-500`, `text-accent-cyan`, `text-ink-primary`, `text-ink-secondary`).
   - Never construct Tailwind classes dynamically via string interpolation (e.g., `` `bg-${color}-500` ``). Use static lookup object maps.
5. Accessibility & Responsiveness:
   - Mobile-first (`360px` up to `xl` desktop) with zero horizontal overflow.
   - Use semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`).
   - Every icon-only button or link must include an `aria-label`.
   - Clean up any manual event listeners in `onUnmounted` or use `@vueuse/core`.
6. Execute only the active ticket scope. Do not refactor unrelated sections.

## Verification Before Finishing Any Ticket
- Run `npm run build` and ensure exit code 0 with no Vite/Tailwind errors.
- Check for unused imports, broken image paths, and Vue runtime warnings.