# ATAELAY — Portfolio

Modern, reactive portfolio site for the artist **ATAELAY** — _Unleashing Sonic Dreams_.

Built with **React + Vite + TypeScript**, **Tailwind CSS**, **Framer Motion** and a
custom mouse/scroll-reactive canvas background.

## Features

- 🎛️ **Reactive background** — an animated aurora that follows the cursor and drifts on scroll, plus film grain.
- ✨ **Premium motion** — page transitions, scroll reveals, magnetic buttons, custom cursor.
- 🎵 **Live music embeds** — Spotify, SoundCloud and Apple Music players that always show the latest releases.
- 📺 **Video** — YouTube channel CTA, or embed specific videos by ID.
- 🛠️ **Services** — game / film / SFX sound design.
- 📩 **Booking & contact** — zero-backend form (opens the visitor's mail client).
- 🌐 **Domain-agnostic** — internal nav uses relative routes; nothing is hardcoded to a domain.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default http://localhost:5173).

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Editing content

**All content lives in one file:** [`src/config/site.ts`](src/config/site.ts).

- **Links / socials** — update the `links` object.
- **Add YouTube videos** — add `{ id, title }` entries to the `videos` array
  (the `id` is the part after `watch?v=`). Leave it empty to just show the
  "Watch on YouTube" call-to-action.
- **Services / tagline / intro** — edit the matching fields.
- **Booking email** — `links.email`.

To upgrade the contact form to a hosted inbox (no mail client popup), point it at
a service like [FormSubmit](https://formsubmit.co) or [Formspree](https://formspree.io)
by changing the `handleSubmit` in [`src/pages/Booking.tsx`](src/pages/Booking.tsx).

## Moving to a new domain

Nothing to change in code — internal routes are relative. Optionally set
`site.canonicalUrl` in `src/config/site.ts` for SEO/share metadata.

Static-host SPA routing is handled by `public/_redirects` (Netlify) and
`public/404.html` (GitHub Pages). For other hosts, add the equivalent rewrite
to serve `index.html` for all routes.

## Deploy

The `dist/` folder is a static site — deploy to Netlify, Vercel, Cloudflare
Pages, GitHub Pages, or any static host.
