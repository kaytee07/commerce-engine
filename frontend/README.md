# P10 Caps storefront

The customer storefront and administration workspace for P10 Caps. The app is
built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Getting started

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the storefront.
Administration routes live under `/admin`. Runtime API endpoints are configured
through the variables documented in `.env.example`.

Brand artwork and the fallback product carousel live in `public/brand`. When a
catalog product has no API-provided image, the storefront automatically uses
the branded cap carousel.

## Validation

```bash
npm run lint
npm run build
```
