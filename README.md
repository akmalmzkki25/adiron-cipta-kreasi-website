# Adiron Cipta Kreasi Website

Single-page marketing website for an interior design studio. It presents the studio's services, a portfolio, testimonials and a contact form in Indonesian, built with the Next.js App Router.

## Sections

The home page (`app/page.tsx`) composes these components in order:

- `header` and `hero` with a typing-text headline
- `about` with animated statistics
- `portfolio`
- `services` (design consultation, furniture selection, space planning, lighting)
- `testimonials`
- `contact`, a form that posts to an external form endpoint and shows toast feedback
- `footer`

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 with shadcn/ui components (Radix UI primitives, `components/ui/`)
- react-hook-form and zod, lucide-react icons, sonner toasts, next-themes
- Vercel Analytics

## Project structure

```
app/            layout, global styles and the home page
components/     page sections (hero, about, portfolio, services, ...)
components/ui/  shadcn/ui component library
```

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

The contact form reads its endpoint from the `NEXT_PUBLIC_FORMSPREE_ENDPOINT` environment variable. Without it the form shows an error toast instead of submitting.
