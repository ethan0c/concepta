# Copilot Instructions

This is the Next.js 15 marketing site for Concepta Innovation Services, a Microsoft Azure AI Partner providing IT and cybersecurity services to government and regulated industries.

## Stack
- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS v4 (no tailwind.config.ts; tokens are CSS variables in src/app/globals.css)
- Framer Motion for scroll animations
- Fluent UI React Icons (`@fluentui/react-icons`)
- Manrope via next/font

## Conventions
Follow src/docs/style-architecture.md. In short:
- Colours come from the tokens in src/app/globals.css, used as `text-[var(--color-text-muted)]` etc. No Tailwind palette classes and no raw hex in src/app or src/components.
- Buttons use `btn btn-primary`, `btn btn-secondary` or `btn btn-inverse`.
- Every route has a server `page.tsx` exporting metadata via `pageMetadata()` from src/lib/seo.ts; client markup goes in a sibling `XContent.tsx`.
- Pages are wrapped in `PageShell`; internal pages start with `InternalHeroSection`.
- Company name, phone, email, address and social links come from src/lib/site.ts.
- New routes are added to src/app/sitemap.ts.

## Checks
- `npm run lint`
- `npm run lint:colors`
- `npm run build`
