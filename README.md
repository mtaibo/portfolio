<div align="center">

# Portfolio

**My personal site, [migueltaibo.com](https://www.migueltaibo.com).**

<br/>

![Status](https://img.shields.io/badge/status-live-brightgreen)
![Made with](https://img.shields.io/badge/made%20with-Vue%20%7C%20Vite-blue)
![Hosted on](https://img.shields.io/badge/hosted%20on-Cloudflare-lightgrey)

</div>

---

This is the source of [migueltaibo.com](https://www.migueltaibo.com), my personal site: an editorial portfolio on warm paper and ink, with two blues as the only accent, in a light and a dark theme. It presents what I build — products and the systems behind them — through three projects shown with their real screens: Grade, TPCloud and TPHome. Everything can be read in English or Spanish.

## What's on the site

<table>
<tr>
<td width="33%" valign="top">

### 🏠 Home
Who I am in one screen, then the three projects as editorial pieces: Grade on a dark spread with its App Store screens, TPCloud with its web app and the paths behind its gateway, and TPHome with its floor plan and the layers a switch press goes through. Then other work, a short about and contact.

</td>
<td width="33%" valign="top">

### 🧩 Project pages
A case study per project — [Grade](https://www.migueltaibo.com/grade), [TPCloud](https://www.migueltaibo.com/tpcloud), [TPHome](https://www.migueltaibo.com/tphome), [HackUDC 2026](https://www.migueltaibo.com/hackudc26) and my [dotfiles](https://www.migueltaibo.com/dotfiles): the facts, a real screen or a flow, what it does, how it's built and what was hard.

</td>
<td width="33%" valign="top">

### 📖 Story and CV
How I got here, at [`/story`](https://www.migueltaibo.com/story), from LEGO to Grade, and a one-page CV in [English](https://www.migueltaibo.com/cv/miguel-taibo-cv-en.pdf) and [Spanish](https://www.migueltaibo.com/cv/miguel-taibo-cv-es.pdf).

</td>
</tr>
</table>

## How it's built

There's no CMS and no backend. The pages live in [`src/concepts/editorial/`](src/concepts/editorial/): the home, the case-study page and the story share one header, one footer and one stylesheet, `editorial.css`, whose colours are tokens with a light and a dark set. The theme follows the system until you pick one, and the choice is kept; `index.html` paints the right background before the app starts, so a reload never flashes.

The texts are in [`src/concepts/data.js`](src/concepts/data.js) and [`cases.js`](src/concepts/editorial/cases.js), which reuse the project texts and the story in [`src/content/index.js`](src/content/index.js). The screens are real: Grade's come from its App Store listing, and TPCloud's and TPHome's are their own web apps, built locally and shown with demo content.

[`src/concepts/`](src/concepts/) also keeps the two other directions explored for the redesign, Product and Engineering, which aren't routed. The CV is built from [`cv/build.mjs`](cv/build.mjs) with the same look.

```
src/
├── content/index.js        # Project texts and the story, in English and Spanish
├── composables/            # useLanguage
├── router/                 # /, /story and /<project>
└── concepts/
    ├── data.js             # Site texts, links and screenshots
    ├── useTheme.js         # Light / dark, saved choice or the system's
    ├── editorial/          # The live site: home, case studies, story, header, footer, editorial.css
    ├── product/            # Design concept, not routed
    └── engineering/        # Design concept, not routed
cv/build.mjs                # Prints the CV to public/cv/
```

The build is a static bundle served from Cloudflare's edge as Workers static assets, with single-page-app fallback so direct links like `/tphome` work.

## Tech stack

| Layer | Technology |
|---|---|
| **Framework** | Vue 3 · Vue Router |
| **Styling** | Hand-written CSS with design tokens · Instrument Sans, Instrument Serif and JetBrains Mono |
| **Build** | Vite |
| **Hosting** | Cloudflare Workers (static assets) |

## How to run

```bash
git clone https://github.com/mtaibo/portfolio
cd portfolio
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
```
