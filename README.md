# Concepta Innovation Services

A modern, responsive Next.js website for **Concepta Innovation Services**, a Microsoft Azure AI Partner specializing in cybersecurity and technology solutions for government and enterprise clients.

## Features

- 🔒 **Modern Design**: Clean, professional corporate website with deep blue (#0B4BBB) branding
- 📱 **Responsive**: Mobile-first design that works perfectly on all devices
- ⚡ **Fast**: Built with Next.js 15 and optimized for performance
- 🎨 **Modern UI Motion**: Framer Motion transitions with static branded home hero imagery
- 🧭 **Unified Footer CTA**: Shared bottom CTA merged into the footer and shown site-wide
- 📚 **Content-Rich Pages**: Dedicated Solutions, Services, Resources, About, Contact, Privacy, and Terms pages
- 🔍 **Accessible**: Clean, semantic HTML structure with proper accessibility
- 🎯 **SEO Ready**: Optimized for search engines

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Fluent UI React Icons
- **Deployment**: Ready for Vercel/Azure

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` - Start local dev server
- `npm run build` - Create production build
- `npm run start` - Run production server
- `npm run lint` - Run Next.js lint checks
- `npm run lint:colors` - Validate color token usage

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/
│   ├── contact/
│   ├── resources/
│   ├── services/
│   ├── solutions/
│   ├── privacy/
│   └── terms/
├── components/
│   ├── layout/
│   └── sections/
└── lib/
    ├── site.ts
    └── seo.ts
```

## Sections

- **Header**: Logo, navigation, phone link, CTA button
- **Hero**: Main headline and company description with static branded visual
- **Solutions**: Core capability and offering overviews
- **Services**: Detailed cybersecurity, IT support, and architecture services
- **Resources**: Insights, frameworks, case studies, and curated references
- **Footer**: Site-wide CTA, contact information, social links, and legal links

## Customization

- **Colours, radius and fonts** are design tokens in `src/app/globals.css` under `:root`. Change a token there and it applies site-wide. There is no `tailwind.config.ts`; the project uses Tailwind CSS v4.
- **Company details** (name, phone, email, address, social links) live in `src/lib/site.ts` and feed the header, footer, contact page and search-engine metadata.
- **Page titles and descriptions** are set in each route's `page.tsx` with `pageMetadata()` from `src/lib/seo.ts`. New routes also need a line in `src/app/sitemap.ts`.
- See `src/docs/style-architecture.md` for the conventions.

## Deployment

This project is ready to deploy on:
- **Vercel** (recommended)
- **Azure Static Web Apps**
- **Netlify**
- Any other hosting platform that supports Next.js

## Contact

For questions about this website, contact:
- Email: support@conceptainnovation.com
- Phone: (877)-594-1944

Made and developed by Ocelabs.tech
- Email: ocelabs.tech@gmail.com
- Phone: 717-578-1388

---

© 2022, Concepta Innovation Systems, LLC
