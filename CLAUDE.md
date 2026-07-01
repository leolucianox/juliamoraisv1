# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

**Julia Morais Tattoo** — a fictional tattoo artist's portfolio site (fine line / delicate tattoos, São Paulo), built as a frontend / design-engineering portfolio piece. All content, the artist and her studio are fictitious.

The visual system kept the original "Swiss / Bauhaus editorial" structure (registration/baseline grid, a high-contrast display serif, a grotesque for UI, a mono for specs) but swapped the CMYK proofing palette for a warm pastel one — sand paper, terracotta/blush/sand accents in light mode, warm charcoal in dark mode — and added real (Unsplash, hotlinked) photography.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v3** (do NOT upgrade to v4 — it breaks the JS config in `tailwind.config.ts`)
- **next-intl** (i18n PT/EN), **next-themes** (dark mode)
- **Framer Motion** (keep on v11), **Lucide** icons
- Fonts via `next/font/google`: Fraunces (display, variable), Space Grotesk (UI), JetBrains Mono (specs)

## Commands

```bash
npm run dev      # dev server → http://localhost:3000 (redirects to /pt)
npm run build    # production build (SSG)
npm run lint
npx tsc --noEmit # type-check
```

**Windows gotcha:** the dev server locks `.next`. Stop all `node` processes (and ideally delete `.next`) before running `npm run build`, otherwise it throws `EPERM` on `.next/trace`.

## Architecture

- Routing is locale-prefixed: every page lives under `app/[locale]/` (`pt` default, `en`). There is no `app/layout.tsx` — `app/[locale]/layout.tsx` is the root layout (renders `<html>`, fonts, providers, nav, footer).
- i18n config in `i18n/` (`routing.ts`, `request.ts`, `navigation.ts`) + `proxy.ts` (Next.js's middleware/proxy convention). UI strings in `messages/{pt,en}.json`.
  - Use `Link`, `useRouter`, `usePathname` from `@/i18n/navigation` (NOT `next/link` / `next/navigation`) so locale is preserved.
  - Pages are `async`, `await params`, then call `setRequestLocale(locale)`. Use `getTranslations` in async components and `useTranslations` in sync server/client components.
- Design tokens are CSS vars in `app/globals.css` (light + `.dark`), surfaced to Tailwind as `bg-paper`, `text-ink`, `border-grid`, `bg-terracotta`, `bg-blush`, `bg-sand`. Add new colors via vars, not hardcoded hex.
- Photography is hotlinked from `images.unsplash.com` via `next/image` (`next.config.mjs` whitelists the host). Image URLs live in `lib/work.ts` (tattoo gallery, with a `region` tag for the `/trabalhos` filter) and `lib/photos.ts` (hero/about/studio atmosphere shots). Credits are kept as comments in those files.
- Contact is a WhatsApp hand-off, no backend: `lib/whatsapp.ts` builds the message and the `wa.me` link; `components/forms/contact-form.tsx` is the home page form, `components/sections/license-cta.tsx` fires a default message directly. The number lives in `lib/brand.ts` (`whatsappDigits`) — currently a placeholder.

## Conventions

- Brand name lives only in `lib/brand.ts` — rename there to rebrand.
- Reuse `components/ui/*` (logo, pill-button, checker-grid, theme-toggle, locale-switch) and `lib/motion.ts` easings.
- Floating nav: brand card (top-left, also the menu trigger) + theme/locale controls (top-right, `md:` only; on mobile they live inside the menu overlay).
- `next/og` (Satori): every `<div>` with more than one child MUST have `display: flex`.

## Deploy

Vercel, zero config (Next.js auto-detected). After deploy, update the origin in `app/sitemap.ts` and `app/robots.ts` and `metadataBase` in `app/[locale]/layout.tsx`.
