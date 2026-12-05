# keganwitzki.com refresh

A mobile-first, one-page entertainer site for Kegan Witzki (Las Vegas actor, comedian, immersive performer and musician), built on the **Nils (light)** template, plus a neon-lit audit of his current web presence.

Live preview (GitHub Pages): https://thecreatorie.github.io/keganwitzki/

| File | What it is |
| --- | --- |
| `index.html` | The new site on the Nils layout: hero with blob photo and spinning KW badge, "Hire Me" service carousel, about + skill bars, photo gallery, videos, latest work, venues, booking form |
| `resume.html` | Résumé in the Nils resume layout (prints cleanly to PDF), updated with 2026 AREA15 and immersive credits taken from his Instagram |
| `audit.html` | A neon-style audit of the current site, Instagram and Linktree, with a scorecard, missed opportunities and a 30-day plan |
| `nils/` | The Nils template's own CSS, JS, icon fonts and plugins (unchanged) |
| `assets/css/kegan.css`, `assets/js/kegan.js` | Kegan's additions on top of Nils: logo, badge, readability, mobile fixes, booking form |
| `assets/logo/kw-mark-ink.svg` | Ink "KW" monogram badge with rotating type (used on the hero) |
| `assets/logo/kw-mark.svg` | Neon version of the monogram, used on the audit |
| `assets/logo/favicon.svg` | Favicon version of the mark |
| `assets/img/og-image.jpg` | 1200×630 share image for link previews |

Static HTML, CSS and JS with no build step. Open `index.html` in a browser, or host the folder anywhere static (it is served from GitHub Pages now).

## Design notes
- Built directly on the Nils light template: light grey `#F4F5F7` page, Syne type, morphing blob portrait, round hamburger with a full-screen menu, services carousel, skill bars, full-width portfolio carousel, dated news rows, the "work together" band and the dark clients strip.
- Logo: a Nils-style wordmark ("KEGAN" heavy, "WITZKI" light, outlined sparkle in place of Nils' outlined "!"), plus a spinning "KW" badge on the hero photo.
- Mobile: body text 16–17px with darker grey for contrast, form inputs 16px (no iOS zoom), gallery captions shown on touch screens, a floating Book button, and fixes for two template bugs (the header vanishing after a jump to the top, and menu links overshooting their section).
- Videos open in the template's YouTube pop-up, so nothing loads from YouTube until you press play.

## Before launch
1. **Booking form:** it currently opens a pre-filled email to `kegan.witzki@gmail.com`. Swap in Formspree or Netlify Forms to collect leads without relying on the visitor's email app.
2. **Reel:** the featured "Demo Reel" is from 2019. Swap the first video link in `#videos` once a 2026 sizzle reel exists.
3. **Testimonials:** the "Where you've seen me" box lists credits, not quotes. Swap in real quotes from producers or clients when he has them.
4. **Photos:** the Instagram images are 512–640px wide. Ask Kegan for full-resolution originals, especially the leather-jacket hero shot.
5. **Résumé:** the new 2026 credits come only from public Instagram captions and tags: Liquid Gold at Oddyssey Noir / AREA15, an LED robot act at an AREA15 Nevada Donor Network event, Van Gogh living art for Skin City, and STC Photos editorial. Have Kegan confirm the role titles and add his other AREA15 and Vegas work, which wasn't visible to a logged-out visitor.
6. **Cloudflare:** relax Bot Fight Mode so link previews and crawlers aren't blocked (see the audit).
