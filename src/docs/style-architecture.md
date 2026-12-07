# Style Architecture

## Source of truth
- Design tokens live in src/app/globals.css under :root. Nothing else defines colours; there is no tailwind.config.ts (Tailwind v4).
- Components consume tokens via Tailwind arbitrary values, for example:
  - bg-[var(--color-surface)]
  - text-[var(--color-text-muted)]
  - border-[var(--color-border)]
- Do not use Tailwind palette classes (text-gray-600, bg-blue-50, bg-white, ...). Use the matching token instead.
- Company facts (name, phone, email, address, social links) come from src/lib/site.ts. Do not retype them.

## Token guide
| Need | Token |
| --- | --- |
| Headings | --brand-navy (via .concepta-section-heading) or --color-primary |
| Body text | --color-text |
| Secondary text | --color-text-muted |
| Captions, meta | --color-text-subtle |
| Decorative icons only | --color-text-faint (fails contrast for text) |
| Text on navy surfaces | --color-on-dark, --color-on-dark-soft, --color-on-dark-muted |
| Links | --color-link, --color-link-hover |
| Accent, icons, eyebrow labels | --brand-cyan |
| Card and divider borders | --color-border, --color-border-subtle |
| Form field borders | --color-border-input |
| Hover / highlight tint | --color-primary-tint |
| Form status messages | --color-success-*, --color-error-* |

## Surface conventions
- Page background: var(--color-page-bg)
- Main card/contained surface: var(--color-surface)
- Soft section surface: var(--color-surface-subtle)
- Muted panel surface: var(--color-surface-muted)
- Dark band (footer, brand cards): var(--color-primary)

## Buttons
- Every button or button-styled link uses `btn` plus one variant, then Tailwind utilities for size:
  - `btn btn-primary` - main action on light surfaces
  - `btn btn-secondary` - outlined alternative on light surfaces
  - `btn btn-inverse` - white button on navy surfaces
- Example: `className="btn btn-primary px-6 py-3 text-sm"`
- The site-wide call to action is worded "Talk to an Expert" and links to /contact.

## Page composition
- Each route is a server `page.tsx` that exports `metadata` built with `pageMetadata()` from src/lib/seo.ts.
- If the page needs client features (Framer Motion, state), put the markup in a sibling `XContent.tsx` marked "use client" and render it from `page.tsx`. A page.tsx marked "use client" cannot export metadata.
- Wrap page content in PageShell. Do not compose Header/Footer manually.
- Use `page-container` for horizontal layout width (1280px). Do not hand-write max-w/px wrappers.
- Add new routes to src/app/sitemap.ts.

## Hero composition
- Internal pages use InternalHeroSection (label, title, optional tagline, description, children). It renders the page's only h1.
- The home page uses HeroSection.
- Do not write ad hoc hero markup.

## Header
- The header has one appearance and takes no props. The active nav item is derived from the URL.

## Guardrails
- No raw hex colors inside src/app or src/components (except the allowlist in scripts/check-no-raw-hex.mjs).
- Run npm run lint:colors before merging style-heavy changes.

## PR checklist
- page.tsx exports metadata via pageMetadata(); route is in sitemap.ts.
- Page uses PageShell and, for internal pages, InternalHeroSection.
- Buttons use btn classes; no Tailwind palette colour classes or raw hex.
- One h1 per page; headings descend without skipping levels.
- Desktop and mobile verified for visual regressions.
