# Diaa Altereh, portfolio

Next.js 16 (App Router), TypeScript, GSAP and plain CSS.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to out/
npm start        # serves out/ to check it
npm run deploy   # builds and publishes to https://diaa-altereh.github.io
```

## Where things live

- `lib/data.ts`: every word about projects and skills. To say a skill was used in a project, add a line to that skill's `used`; the counts, search and project pages follow.
- `public/screens/`: app screenshots (800 × 1738, WebP) and icons.
- `public/Mohammed_Diaa_Altereh_Flutter_Developer_CV.pdf`: the CV that every download button serves. Replace the file, keep the name.
- `app/opengraph-image.png`: the picture shown when the link is shared.

## Publishing

The code lives here. The finished site lives in [diaa-altereh.github.io](https://github.com/diaa-altereh/diaa-altereh.github.io), and `npm run deploy` replaces what is there with a fresh build. Commit and push here first, then deploy.

GitHub Pages can't resize images, so `scripts/images.mjs` makes every size before `dev` and `build`.

Moving to your own domain: set `NEXT_PUBLIC_SITE_URL`, add a `public/CNAME` file containing the domain, and deploy.

## Handy

Link an employer straight to the skills they asked for: `/?skills=bloc,offline-first#skills`.
