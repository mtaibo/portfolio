<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
  <img alt="Portfolio: Source of migueltaibo.com and its matching A4 CV generator." src="./assets/hero-light.svg" width="840" />
</picture>

<p>
  <a href="https://www.migueltaibo.com"><strong>migueltaibo.com</strong></a> &nbsp;·&nbsp;
  <a href="https://www.migueltaibo.com/cv/miguel-taibo-cv-en.pdf">Resume (EN)</a> &nbsp;·&nbsp;
  <a href="https://www.migueltaibo.com/cv/miguel-taibo-cv-es.pdf">CV (ES)</a> &nbsp;·&nbsp;
  <a href="https://www.migueltaibo.com/story">Story</a>
</p>

Source of [migueltaibo.com](https://www.migueltaibo.com), my personal site: a monochrome Swiss layout with an anecdotal blue accent, light and dark themes, and full English and Spanish copy. Showcases [Grade](https://github.com/mtaibo/grade), [TPCloud](https://github.com/mtaibo/tpcloud), [TPHome](https://github.com/mtaibo/tphome), HackUDC 2026 and Dotfiles, alongside the script that prints my matching single-page A4 resumes.

<p>
  <sub>
    <strong>Contents</strong> &nbsp;·&nbsp;
    <a href="#why-i-built-it">Why I built it</a> &nbsp;·&nbsp;
    <a href="#what-it-does">What it does</a> &nbsp;·&nbsp;
    <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
    <a href="#how-it-was-built">How it was built</a> &nbsp;·&nbsp;
    <a href="#how-to-run">How to run</a>
  </sub>
</p>

## Why I built it

I wanted one visual identity shared across my website, resume, LinkedIn and GitHub repositories, focused on real working software rather than templates.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/why-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/why-light.svg" />
  <img alt="Why Portfolio was built this way: monochrome Swiss identity, real interfaces only, bilingual by default, zero backend." src="./assets/why-light.svg" width="840" />
</picture>

## What it does

No CMS and no backend. Full-viewport sections, a symmetric topbar handoff, draggable Desktop/Mobile project galleries and a scroll-reactive `/story` timeline all compile to static assets on Cloudflare's edge.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/flow-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/flow-light.svg" />
  <img alt="How Portfolio works: bilingual data and real captures to Vue 3 site, matching A4 CV generator, deployed on Cloudflare Workers." src="./assets/flow-light.svg" width="840" />
</picture>

## Architecture

The live site lives in `src/site/` with one tokenised stylesheet (`site.css`) and pre-mount theme painting in `index.html` to eliminate reload flashes. `cv/build.mjs` renders matching EN/ES PDFs via headless Chromium.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/architecture-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/architecture-light.svg" />
  <img alt="Portfolio repository layout across src/site, src/content, src/router, src/concepts and cv/build.mjs." src="./assets/architecture-light.svg" width="840" />
</picture>

<p>
  <sub>
    <strong>Browse</strong> &nbsp;·&nbsp;
    <a href="src/site/">src/site</a> &nbsp;·&nbsp;
    <a href="src/content/">src/content</a> &nbsp;·&nbsp;
    <a href="src/concepts/">src/concepts</a> &nbsp;·&nbsp;
    <a href="cv/build.mjs">cv/build.mjs</a>
  </sub>
</p>

## How it was built

Started in May 2026 and refined over 70 commits through multiple visual explorations (two kept unrouted in `src/concepts/` for reference) before landing on the monochrome Swiss redesign in December 2026, built alongside Claude and Antigravity.

## How to run

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/run-dev-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/run-dev-light.svg" />
  <img alt="01 Local dev and CV build: run Vite locally, build dist/, or regenerate EN and ES CV PDFs." src="./assets/run-dev-light.svg" width="840" />
</picture>

```bash
git clone https://github.com/mtaibo/portfolio && cd portfolio && npm install && npm run dev
```

```bash
node cv/build.mjs
```

Live at **[migueltaibo.com](https://www.migueltaibo.com)**.

---

<sub>Part of <a href="https://www.migueltaibo.com">migueltaibo.com</a> &nbsp;·&nbsp; <a href="https://github.com/mtaibo">GitHub</a> &nbsp;·&nbsp; <a href="https://github.com/mtaibo/mtaibo">Profile README</a></sub>
