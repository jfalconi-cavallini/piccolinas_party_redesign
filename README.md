# Piccolinas Party — website (2026 redesign)

Light, editorial redesign of piccolinasparty.com. Next.js 16 (App Router), React 19,
TypeScript. Same project structure as the current live site, so it can replace it
directly.

## What's in it

- **Public site** (`app/page.tsx` + `components/`): Hero, Story & timeline, Services,
  How it works, Rentals, Portfolio (lightbox), Shop (tabs + custom-order card),
  Testimonials, CTA banner, Inquiry form, Footer.
- **Admin** (`/admin`): unchanged from the live site. Gallery and Shop items managed
  there now flow into the public page (the Shop was not connected before).
- **Inquiry form**: EmailJS, same service/template/key as the live site. Can be
  overridden with `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`,
  `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
- **Brand assets**: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`,
  `public/icon-192.png`, `public/icon-512.png`, `app/opengraph-image.jpg`,
  `app/twitter-image.jpg`, web manifest, robots.txt, sitemap.xml and LocalBusiness
  structured data.
- **Fonts**: Cormorant Garamond + Jost, self-hosted through `@fontsource` (no Google
  Fonts request).

All copy and content lives in `lib/content.ts`. Colors and type live at the top of
`app/globals.css`.

## Images

- Real event photos: `public/images/` (portfolio, piñatas, foam cutouts).
- Editorial images (hero, services, rentals, banner) were generated in Higgsfield and
  load from its CDN for now. **Before going live**, copy them into the repo:

  ```bash
  npm run localize-images
  git add public/images/site lib/media.ts && git commit -m "Serve site images locally"
  ```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Create `.env.local` with the same values as the live Vercel project:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_SITE_URL=https://www.piccolinasparty.com
```

Without Supabase keys the public site still works (gallery and shop use the local
photos); only `/admin` needs them.

## Deploy a preview on Vercel (new repo)

1. Create an empty GitHub repo, e.g. `piccolinas_party_redesign`.
2. From this folder:
   ```bash
   git remote add origin https://github.com/<you>/piccolinas_party_redesign.git
   git push -u origin main
   ```
3. Vercel → **Add New… → Project** → import the repo. Framework is detected as Next.js.
4. Add the environment variables above (copy them from the live project's
   Settings → Environment Variables), then **Deploy**.

## Replace the live site later

The live repo (`piccolinas_party_website`) has the same structure. Either:

- copy this folder's files over that repo (delete the old `components/` first, keep
  `.env*`), commit and push — Vercel redeploys the live domain automatically; or
- point the live Vercel project at this new repo (Settings → Git) and move the domain.
