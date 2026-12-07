// Builds the one-page CV (EN and ES) matching the site's monochrome Swiss identity and prints it to PDF with Chromium.
// Output: public/cv/miguel-taibo-cv-<lang>.pdf. Uses playwright-core when available, or falls back to Chromium --headless.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'cv')
const work = mkdtempSync(join(tmpdir(), 'cv-'))

const T = {
  en: {
    title: 'Miguel Taibo — CV',
    role: 'Software Engineering student · UDC',
    statement: 'I build the software I use every day.',
    summary:
      'Second-year Software Engineering student at UDC in A Coruña. I build complete systems from scratch — a native Apple app on the App Store, a single-binary personal cloud on a Raspberry Pi 5, and custom C++17 firmware for the blind and light switches in my house. Strongest in backend and systems architecture, comfortable across every layer.',
    looking: 'Looking for a job or an internship.',
    projectsH: 'Projects',
    educationH: 'Education',
    skillsH: 'Skills',
    languagesH: 'Languages',
    otherH: 'Other work',
    projects: [
      {
        name: 'Grade',
        meta: 'iPhone · Mac · Apple Watch',
        status: 'Live on the App Store · v1.1',
        line: 'Knowing what you actually need on the final.',
        points: [
          'Designed, built and shipped solo to the App Store (Nov 2026) with zero external accounts, ads or tracking.',
          'Pure Swift evaluation engine modeling real university course guides as typed rule trees (minimums, caps, formulas, sittings), backed by 150+ Swift Testing suites.',
          'Native SwiftUI apps for iPhone, Mac and Apple Watch with private iCloud (CloudKit) sync.',
        ],
        stack: 'Swift · SwiftUI · CloudKit · Swift Testing',
        link: 'apps.apple.com/es/app/grade/id6829423794',
      },
      {
        name: 'TPCloud',
        meta: 'Personal cloud · open source',
        status: 'v0.7 · active',
        line: 'A personal cloud in a single Linux binary.',
        points: [
          'Caddy gateway behind Cloudflare Tunnel and Tailscale routing every module (/store, /photos, /home, /brain) behind one FastAPI auth service (WebAuthn passkeys, QR login, TOTP).',
          'Ships as one static Rust supervisor binary under systemd with no Docker and no open ports; runs on a Raspberry Pi 5.',
          'Includes resumable uploads, background iPhone photo backup, on-demand FUSE folders, an MCP second brain, web apps (Vue 3), native apps (SwiftUI, Rust) and a CLI.',
        ],
        stack: 'Rust · Python · FastAPI · Caddy · Vue · SwiftUI',
        link: 'github.com/mtaibo/tpcloud',
      },
      {
        name: 'TPHome',
        meta: 'Embedded & home automation',
        status: 'Running at home',
        line: 'No vendor cloud for the switches on my walls.',
        points: [
          'Custom C++17 firmware for ESP8266 blind controllers and BK7231N wall light switches: zero dynamic heap on 80 KB RAM, local OTA updates, multi-way switching, scenes and admin lock.',
          'Two-byte binary MQTT protocol and a FastAPI + SQLite backend bundled inside TPCloud driving a live SVG floor plan over WebSocket.',
        ],
        stack: 'C++17 · ESP8266 · BK7231N · MQTT · FastAPI · Vue',
        link: 'github.com/mtaibo/tphome',
      },
    ],
    other: [
      ['HackUDC 2026 — Inditex challenge', 'Team project built in one weekend: visual fashion search with a fine-tuned OpenCLIP model and FAISS, trained on CPU. Python, PyTorch, FastAPI.'],
      ['Dotfiles', 'One Nix flake configuring my MacBook (nix-darwin), NixOS Hyprland desktop and Raspberry Pi with shared shell and editor modules.'],
    ],
    education: [['B.Sc. Software Engineering', 'Universidade da Coruña (UDC)', '2025 — present · 2nd year']],
    skills: [
      ['Languages', 'Python, Swift, C/C++, Rust, JavaScript, SQL'],
      ['Backend', 'FastAPI, REST, WebSocket, MQTT, Auth (WebAuthn, TOTP), MCP'],
      ['Apple', 'SwiftUI, CloudKit, iOS, macOS, watchOS'],
      ['Systems', 'Linux, systemd, Caddy, Cloudflare Tunnel, Tailscale, Nix, Git, GitHub Actions'],
      ['Embedded', 'ESP8266, BK7231N, PlatformIO, OTA'],
      ['Web', 'Vue 3, Vite'],
    ],
    languages: [
      ['Spanish', 'Native'],
      ['Galician', 'Native'],
      ['English', 'B2 — Cambridge English: First, Grade C, 169/190 (June 2022)'],
    ],
  },
  es: {
    title: 'Miguel Taibo — CV',
    role: 'Estudiante de Ingeniería Informática · UDC',
    statement: 'Construyo el software que uso cada día.',
    summary:
      'Estudiante de segundo de Ingeniería Informática en la UDC (A Coruña). Construyo sistemas completos desde cero: una app nativa publicada en el App Store, una nube personal en un solo binario sobre una Raspberry Pi 5 y firmware propio en C++17 para los interruptores de persianas y luces de casa. Mi fuerte es el backend y la arquitectura de sistemas.',
    looking: 'Busco trabajo o prácticas.',
    projectsH: 'Proyectos',
    educationH: 'Formación',
    skillsH: 'Tecnologías',
    languagesH: 'Idiomas',
    otherH: 'Otros proyectos',
    projects: [
      {
        name: 'Grade',
        meta: 'iPhone · Mac · Apple Watch',
        status: 'En el App Store · v1.1',
        line: 'Saber exactamente qué necesitas en el final.',
        points: [
          'Diseñada, desarrollada y publicada en solitario en el App Store (nov 2026), sin cuentas externas, anuncios ni seguimiento.',
          'Motor de evaluación en Swift puro que modela guías docentes reales como árboles de reglas (mínimos, topes, fórmulas, convocatorias), cubierto por más de 150 tests en Swift Testing.',
          'Apps nativas en SwiftUI para iPhone, Mac y Apple Watch con sincronización privada por iCloud (CloudKit).',
        ],
        stack: 'Swift · SwiftUI · CloudKit · Swift Testing',
        link: 'apps.apple.com/es/app/grade/id6829423794',
      },
      {
        name: 'TPCloud',
        meta: 'Nube personal · código abierto',
        status: 'v0.7 · activo',
        line: 'Una nube personal en un único binario de Linux.',
        points: [
          'Pasarela Caddy tras Cloudflare Tunnel y Tailscale enrutando cada módulo (/store, /photos, /home, /brain) tras un servicio auth en FastAPI (passkeys WebAuthn, QR, TOTP).',
          'Se distribuye como un único binario estático en Rust bajo systemd, sin Docker ni puertos abiertos; corre en una Raspberry Pi 5.',
          'Incluye subidas reanudables, copia de fotos en segundo plano desde iPhone, carpetas bajo demanda con FUSE, segundo cerebro por MCP, apps web (Vue 3), apps nativas (SwiftUI, Rust) y CLI.',
        ],
        stack: 'Rust · Python · FastAPI · Caddy · Vue · SwiftUI',
        link: 'github.com/mtaibo/tpcloud',
      },
      {
        name: 'TPHome',
        meta: 'Firmware y domótica',
        status: 'Funcionando en casa',
        line: 'Sin nube de fabricantes en los interruptores de casa.',
        points: [
          'Firmware propio en C++17 para persianas (ESP8266) y luces (BK7231N): sin memoria dinámica en 80 KB de RAM, OTA local, conmutadas, escenas y bloqueo físico.',
          'Protocolo MQTT binario de dos bytes y backend FastAPI + SQLite integrado en TPCloud que alimenta un plano SVG en vivo por WebSocket.',
        ],
        stack: 'C++17 · ESP8266 · BK7231N · MQTT · FastAPI · Vue',
        link: 'github.com/mtaibo/tphome',
      },
    ],
    other: [
      ['HackUDC 2026 — reto Inditex', 'En equipo, en un fin de semana: búsqueda visual de moda con OpenCLIP ajustado y FAISS, entrenado en CPU. Python, PyTorch, FastAPI.'],
      ['Dotfiles', 'Un único flake de Nix que configura mi MacBook (nix-darwin), sobremesa con NixOS e Hyprland y la Raspberry Pi con módulos compartidos.'],
    ],
    education: [['Grado en Ingeniería Informática', 'Universidade da Coruña (UDC)', '2025 — actualidad · 2.º curso']],
    skills: [
      ['Lenguajes', 'Python, Swift, C/C++, Rust, JavaScript, SQL'],
      ['Backend', 'FastAPI, REST, WebSocket, MQTT, Auth (WebAuthn, TOTP), MCP'],
      ['Apple', 'SwiftUI, CloudKit, iOS, macOS, watchOS'],
      ['Sistemas', 'Linux, systemd, Caddy, Cloudflare Tunnel, Tailscale, Nix, Git, GitHub Actions'],
      ['Embebido', 'ESP8266, BK7231N, PlatformIO, OTA'],
      ['Web', 'Vue 3, Vite'],
    ],
    languages: [
      ['Español', 'Nativo'],
      ['Gallego', 'Nativo'],
      ['Inglés', 'B2 — Cambridge English: First, Grade C, 169/190 (junio de 2022)'],
    ],
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function html(t, lang) {
  const projects = t.projects
    .map(
      (p) => `
    <article class="proj">
      <header>
        <div class="proj-l">
          <h3>${esc(p.name)}</h3>
          <span class="meta">${esc(p.meta)}</span>
        </div>
        <span class="status">${esc(p.status)}</span>
      </header>
      <p class="line">${esc(p.line)}</p>
      <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="foot"><span class="stack">${esc(p.stack)}</span><a href="https://${p.link}">${esc(p.link.startsWith('apps.apple') ? 'App Store' : p.link)}</a></p>
    </article>`,
    )
    .join('')

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(t.title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500&display=block" rel="stylesheet">
<style>
@page { size: A4; margin: 0; }
:root {
  --bg: #ffffff;
  --fg: #101113;
  --fg-2: #4b505a;
  --fg-3: #787e8a;
  --line: #d6dae2;
  --accent: #2457d6;
  --display: 'Inter Tight', system-ui, sans-serif;
  --sans: 'Inter', system-ui, sans-serif;
  --mono: 'IBM Plex Mono', ui-monospace, monospace;
}
* { box-sizing: border-box; }
html, body { margin: 0; background: var(--bg); color: var(--fg); font-family: var(--sans); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; padding: 12.5mm 15mm 10.5mm; display: flex; flex-direction: column; overflow: hidden; }
a { color: inherit; text-decoration: none; }

.top { display: grid; grid-template-columns: 1fr auto; gap: 8mm; align-items: end; padding-bottom: 4.5mm; border-bottom: 1.5px solid var(--fg); }
.name { font-family: var(--display); font-size: 28pt; font-weight: 600; letter-spacing: -0.035em; line-height: 1; margin: 0; }
.role { font: 400 8.2pt/1.4 var(--mono); color: var(--fg-3); margin: 2mm 0 0; }
.contact { list-style: none; margin: 0; padding: 0; font: 400 8pt/1.65 var(--mono); text-align: right; color: var(--fg-2); }
.contact b { font-weight: 500; color: var(--accent); }

.intro { display: grid; grid-template-columns: 68mm 1fr; gap: 8mm; padding: 4.2mm 0 4.2mm; border-bottom: 1px solid var(--line); align-items: start; }
.statement { font-family: var(--display); font-size: 15.5pt; line-height: 1.08; letter-spacing: -0.03em; font-weight: 600; margin: 0; color: var(--fg); }
.looking { font-size: 8.4pt; font-weight: 500; color: var(--accent); margin: 2.2mm 0 0; }
.summary { font-size: 8.6pt; line-height: 1.48; color: var(--fg-2); margin: 0; }

.body { display: grid; grid-template-columns: 1fr 53mm; gap: 8.5mm; padding-top: 4.5mm; flex: 1; }
h2 { font: 500 7.6pt/1 var(--mono); color: var(--fg-3); margin: 0 0 2.6mm; padding-bottom: 1.6mm; border-bottom: 1px solid var(--fg); }

.proj { padding: 0 0 2.8mm; margin-bottom: 2.8mm; border-bottom: 1px solid var(--line); }
.proj:last-of-type { margin-bottom: 0; }
.proj header { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; }
.proj-l { display: flex; align-items: baseline; gap: 2.5mm; }
.proj h3 { font-family: var(--display); font-size: 12.8pt; font-weight: 600; letter-spacing: -0.02em; margin: 0; }
.proj .meta { font: 400 7.4pt var(--mono); color: var(--fg-3); }
.proj .status { font: 500 7.4pt var(--mono); color: var(--accent); white-space: nowrap; }
.line { font-family: var(--display); font-size: 9.6pt; font-weight: 500; color: var(--fg); margin: 0.9mm 0 1.2mm; }
.proj ul { margin: 0; padding: 0 0 0 3.6mm; font-size: 8.15pt; line-height: 1.42; color: var(--fg-2); }
.proj li { margin: 0 0 0.5mm; }
.proj li::marker { color: var(--accent); }
.foot { display: flex; justify-content: space-between; gap: 4mm; margin: 1.4mm 0 0; font: 400 7.1pt/1.4 var(--mono); color: var(--fg-3); }
.foot a { color: var(--accent); white-space: nowrap; }

.also { margin-top: 3.4mm; }
.also-item { margin-bottom: 1.8mm; font-size: 8.15pt; line-height: 1.44; color: var(--fg-2); }
.also-item b { display: block; color: var(--fg); font-weight: 600; font-family: var(--display); font-size: 9pt; }

aside section { margin-bottom: 4.8mm; }
.edu b { display: block; font-family: var(--display); font-size: 9.4pt; font-weight: 600; }
.edu span { display: block; font-size: 8.3pt; color: var(--fg-2); line-height: 1.45; }
.edu small { display: block; font: 400 7.3pt/1.5 var(--mono); color: var(--fg-3); margin-top: 0.6mm; }
dl { margin: 0; }
dl div { padding: 1.4mm 0; border-bottom: 1px solid var(--line); }
dl div:first-child { padding-top: 0; }
dt { font: 500 7.1pt/1.3 var(--mono); color: var(--fg-3); }
dd { margin: 0.6mm 0 0; font-size: 8.2pt; line-height: 1.4; color: var(--fg-2); }

.bottom { display: flex; justify-content: space-between; padding-top: 2.8mm; border-top: 1px solid var(--line); font: 400 7pt var(--mono); color: var(--fg-3); }
</style></head><body><div class="page">
  <div class="top">
    <div><h1 class="name">Miguel Taibo</h1><p class="role">${esc(t.role)} · A Coruña, ${lang === 'es' ? 'España' : 'Spain'}</p></div>
    <ul class="contact">
      <li><a href="mailto:contact@migueltaibo.com"><b>contact@migueltaibo.com</b></a></li>
      <li><a href="https://www.migueltaibo.com">www.migueltaibo.com</a></li>
      <li><a href="https://github.com/mtaibo">github.com/mtaibo</a></li>
      <li><a href="https://www.linkedin.com/in/migueltaibo/">linkedin.com/in/migueltaibo</a></li>
    </ul>
  </div>
  <div class="intro">
    <div><p class="statement">${esc(t.statement)}</p><p class="looking">${esc(t.looking)}</p></div>
    <p class="summary">${esc(t.summary)}</p>
  </div>
  <div class="body">
    <main>
      <h2>${esc(t.projectsH)}</h2>
      ${projects}
      <div class="also"><h2>${esc(t.otherH)}</h2>${t.other.map(([a, b]) => `<div class="also-item"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
    </main>
    <aside>
      <section class="edu"><h2>${esc(t.educationH)}</h2>${t.education.map(([a, b, c]) => `<b>${esc(a)}</b><span>${esc(b)}</span><small>${esc(c)}</small>`).join('')}</section>
      <section><h2>${esc(t.skillsH)}</h2><dl>${t.skills.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>
      <section><h2>${esc(t.languagesH)}</h2><dl>${t.languages.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>
    </aside>
  </div>
  <div class="bottom"><span>Miguel Taibo — CV</span><span>${lang === 'es' ? 'Diciembre de 2026' : 'December 2026'}</span></div>
</div></body></html>`
}

function findChromium() {
  if (process.env.CHROMIUM && existsSync(process.env.CHROMIUM)) return process.env.CHROMIUM
  const cache = join(homedir(), 'Library', 'Caches', 'ms-playwright')
  if (existsSync(cache)) {
    for (const dir of readdirSync(cache).filter((d) => d.startsWith('chromium-')).sort().reverse()) {
      const bin = join(cache, dir, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium')
      if (existsSync(bin)) return bin
    }
  }
  return null
}

const chromeBin = findChromium()
let pw = null
try { pw = await import('playwright-core') } catch {}

if (pw?.chromium) {
  const b = await pw.chromium.launch(chromeBin ? { executablePath: chromeBin } : {})
  for (const lang of ['en', 'es']) {
    const file = `${work}/cv-${lang}.html`
    writeFileSync(file, html(T[lang], lang))
    const p = await b.newPage()
    await p.goto('file://' + file, { waitUntil: 'networkidle' })
    await p.evaluate(() => document.fonts.ready)
    const over = await p.evaluate(() => {
      const pg = document.querySelector('.page')
      return pg.scrollHeight - pg.clientHeight
    })
    await p.pdf({ path: `${out}/miguel-taibo-cv-${lang}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true })
    console.log(lang, 'overflow', over)
  }
  await b.close()
} else if (chromeBin) {
  for (const lang of ['en', 'es']) {
    const file = `${work}/cv-${lang}.html`
    const pdfOut = `${out}/miguel-taibo-cv-${lang}.pdf`
    writeFileSync(file, html(T[lang], lang))
    execFileSync(chromeBin, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--virtual-time-budget=6000',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfOut}`,
      `file://${file}`,
    ], { stdio: 'inherit' })
    console.log(lang, 'printed', pdfOut)
  }
} else {
  console.error('Set CHROMIUM=/path/to/chromium or install playwright-core to print PDFs.')
  process.exit(1)
}
