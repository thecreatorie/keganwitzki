# keganwitzki.com refresh

A mobile-first, one-page entertainer site for Kegan Witzki (Las Vegas actor, comedian, immersive performer and musician), plus a neon-lit audit of his current web presence.

| File | What it is |
| --- | --- |
| `index.html` | The new site: hero with logomark, about, "Hire me for" service lanes, reel, credits, gallery, music & podcast, writing, booking form |
| `resume.html` | Printable one-page résumé, updated with 2026 AREA15 and immersive credits taken from his Instagram |
| `audit.html` | A neon-style audit of the current site, Instagram and Linktree, with a scorecard, missed opportunities and a 30-day plan |
| `assets/logo/kw-mark.svg` | Neon "KW" monogram with an orbit ring (a nod to *SOS Humanity*) and a Vegas sparkle |
| `assets/logo/favicon.svg` | Favicon version of the mark |
| `assets/img/og-image.jpg` | 1200×630 share image for link previews |

Static HTML, CSS and JS with no build step and no dependencies. Open `index.html` in a browser, or drop the folder on any static host (Netlify, Vercel, Cloudflare Pages or GitHub Pages).

## Design notes
- Draws on the three supplied themes: giant display type over the photo (Ukko), a red "About Me" panel that overlaps the photo (Rudy / light-demo), and Syne extended caps, a blob-masked portrait and a round hamburger button (Nils).
- Type is Syne (display) and Urbanist (body). Colours are ink `#0c0a12`, neon red `#ff2d55`, violet `#8a5cff` and gold `#ffd166`.
- Mobile first: body text is 17px or larger, form inputs are 16px or larger (so iOS doesn't zoom), and tap targets are at least 44px. The full-screen menu has Esc-to-close, a focus trap and scroll lock, and there's a sticky "Book Kegan" bar on phones. Respects `prefers-reduced-motion`.
- YouTube videos only load when tapped (lite embeds), and images below the fold lazy-load.

## Before launch
1. **Booking form:** it currently opens a pre-filled email to `kegan.witzki@gmail.com`. Swap in Formspree or Netlify Forms to collect leads without relying on the visitor's email app.
2. **Reel:** the featured "Demo Reel" is from 2019. Replace the `data-id` on the first `.lite-yt` once a 2026 sizzle reel exists.
3. **Writing links:** all writing pieces point to his Medium profile. Swap in direct article URLs.
4. **Photos:** the Instagram images are 512–640px wide. Ask Kegan for full-resolution originals, especially the leather-jacket hero shot.
5. **Résumé:** the new 2026 credits come only from public Instagram captions and tags: Liquid Gold at Oddyssey Noir / AREA15, an LED robot act at an AREA15 Nevada Donor Network event, Van Gogh living art for Skin City, and STC Photos editorial. Have Kegan confirm the role titles and add his other AREA15 and Vegas work, which wasn't visible to a logged-out visitor.
6. **Cloudflare:** relax Bot Fight Mode so link previews and crawlers aren't blocked (see the audit).
