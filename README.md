# Julia Morais — Tattoo Portfolio

Site fictício de uma **tatuadora fine line** em São Paulo, construído como peça de portfólio de frontend / design engineering. Todo o conteúdo, a artista e o estúdio são fictícios.

> Fictional **fine-line tattoo artist** portfolio site, built as a frontend / design-engineering portfolio piece. All content, the artist and her studio are fictitious.

## Destaques / Highlights

- **Multi-página**: Home, Trabalhos (galeria filtrável por região do corpo) e Sobre.
- **Contato via WhatsApp**, sem backend — formulário monta a mensagem e abre o `wa.me`.
- **Dark mode** com tokens via CSS vars (`next-themes`, sem flash).
- **i18n PT/EN** com `next-intl` (`app/[locale]`, middleware, troca de idioma preservando a rota).
- **SEO**: Metadata API, OG dinâmico (`next/og`), `sitemap.ts`, `robots.ts`.
- **Sistema de design** editorial: grade de registro, paleta pastel quente (terracota/blush/sand), serif display + grotesca + mono.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v3 · Framer Motion · next-intl · next-themes · Lucide.

Tipografia (Google Fonts): **Fraunces** (display, variável), **Space Grotesk** (UI), **JetBrains Mono** (specs).

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000 → redireciona para /pt
npm run build    # build de produção (pare o dev server antes no Windows)
```

## Estrutura

```
app/[locale]/        layout (fontes + providers) + páginas (home, trabalhos, sobre)
components/
  forms/              formulário de contato (WhatsApp)
  sections/           seções da home + páginas
  layout/             navbar flutuante, menu overlay, footer
  ui/                 logo, botão, grade, theme-toggle, locale-switch
i18n/                 routing, request, navigation (next-intl)
lib/                  brand, work (galeria), photos, testimonials, whatsapp, motion
messages/             pt.json, en.json
```

## Deploy

Pronto para a **Vercel** (zero config). Após conectar o repositório, ajuste o domínio em `app/sitemap.ts`, `app/robots.ts` e `metadataBase` em `app/[locale]/layout.tsx`.

---

*Conteúdo, nome e estúdio são fictícios.*
