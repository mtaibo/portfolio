// Builds the one-page CV (EN and ES) with the site's look and prints it to PDF with Chromium.
// Output: public/cv/miguel-taibo-cv-<lang>.pdf. Needs playwright-core and a Chromium (set CHROMIUM to its path),
// e.g. from a scratch folder: npm i playwright-core && CHROMIUM=/path/to/chrome node cv/build.mjs
import { chromium } from 'playwright-core'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'cv')
const work = mkdtempSync(join(tmpdir(), 'cv-'))

const T = {
  en: {
    title: 'Miguel Taibo — CV',
    role: 'Software Engineering student, UDC',
    statement: ['I build ', 'products', ' and the ', 'systems', ' behind them.'],
    summary: "Second-year Software Engineering student who has spent years building complete systems on his own: a native app published on the App Store, a personal cloud that anyone can install from one file, and the firmware and backend that run the blinds in his house. Strongest in backend and systems architecture, comfortable from firmware to the interface.",
    looking: 'Looking for a job or an internship.',
    projectsH: 'Selected projects',
    educationH: 'Education',
    skillsH: 'Skills',
    languagesH: 'Languages',
    otherH: 'Also',
    projects: [
      {
        name: 'Grade', meta: 'iPhone · Mac · Apple Watch', status: 'On the App Store',
        line: 'An app that knows how each subject grades you and tells you what you need on the final.',
        points: [
          'Designed, built and released it alone: v1.0 on 10 Nov 2026, v1.1 two days later.',
          'A Swift calculation engine that models any grading scheme as a tree, tested against the grading rules of nine real subjects.',
          'SwiftUI apps for iPhone, Mac and Apple Watch with iCloud sync (CloudKit); no accounts, ads or tracking.',
        ],
        stack: 'Swift · SwiftUI · CloudKit · Swift Testing',
        link: 'apps.apple.com/es/app/grade/id6829423794',
      },
      {
        name: 'TPCloud', meta: 'Personal cloud · open source', status: 'In active development',
        line: 'My own cloud in one file: single sign-on, files, photo backup and native apps.',
        points: [
          'A Caddy gateway routes each module by path and checks every request against a FastAPI auth service (passkeys, password + TOTP, revocable sessions).',
          'Ships as one static Rust binary under systemd, no Docker; reachable at home, through Tailscale or at your own domain with no open ports.',
          'Web apps in Vue 3, native apps in SwiftUI (iPhone, Mac) and Rust (Linux), and a CLI; releases built on GitHub Actions.',
        ],
        stack: 'Rust · Python · FastAPI · Caddy · Vue · SwiftUI',
        link: 'github.com/mtaibo/tpcloud',
      },
      {
        name: 'TPHome', meta: 'Home automation', status: 'Running in my house',
        line: 'Custom firmware for the blind switches in my house, a binary MQTT protocol and a live floor plan.',
        points: [
          'C++ firmware for ESP8266 switches (80 KB of RAM) with OTA updates, no dynamic memory and time-based position tracking.',
          'FastAPI backend on a Raspberry Pi that turns REST commands into MQTT, stores state in SQLite and pushes it over WebSocket.',
        ],
        stack: 'C++ · PlatformIO · MQTT · FastAPI · SQLite · Vue',
        link: 'github.com/mtaibo/tphome',
      },
    ],
    other: [
      ['HackUDC 2026 — Inditex challenge', 'Team project in one weekend: visual fashion search with a fine-tuned CLIP model and FAISS, trained on CPU. Python, PyTorch, FastAPI.'],
      ['Dotfiles', 'One Nix flake that sets up my MacBook, my NixOS desktop and a Raspberry Pi with a single command.'],
    ],
    education: [['B.Sc. Software Engineering', 'Universidade da Coruña (UDC)', '2025 — present · 2nd year']],
    skills: [
      ['Languages', 'Python, Swift, C/C++, Rust, JavaScript, SQL'],
      ['Backend', 'FastAPI, REST, WebSocket, MQTT, auth (WebAuthn, TOTP)'],
      ['Apple', 'SwiftUI, CloudKit, iOS, macOS, watchOS'],
      ['Systems', 'Linux, systemd, Caddy, Cloudflare Tunnel, Tailscale, Nix, Git, GitHub Actions'],
      ['Embedded', 'ESP8266, PlatformIO, OTA'],
      ['Web', 'Vue 3, Vite, Tailwind'],
    ],
    languages: [['Spanish', 'Native'], ['English', 'B2 — Cambridge English: First, Grade C, 169/190 (June 2022)']],
  },
  es: {
    title: 'Miguel Taibo — CV',
    role: 'Estudiante de Ingeniería Informática, UDC',
    statement: ['Construyo ', 'productos', ' y los ', 'sistemas', ' que los sostienen.'],
    summary: 'Estudiante de segundo de Ingeniería Informática que lleva años construyendo sistemas completos por su cuenta: una app nativa publicada en el App Store, una nube personal que cualquiera puede instalar desde un archivo, y el firmware y el backend que mueven las persianas de su casa. Su fuerte es el backend y la arquitectura de sistemas, y se mueve con soltura del firmware a la interfaz.',
    looking: 'Busco trabajo o prácticas.',
    projectsH: 'Proyectos',
    educationH: 'Formación',
    skillsH: 'Tecnologías',
    languagesH: 'Idiomas',
    otherH: 'Además',
    projects: [
      {
        name: 'Grade', meta: 'iPhone · Mac · Apple Watch', status: 'En el App Store',
        line: 'Una app que sabe cómo te evalúa cada asignatura y te dice qué necesitas en el final.',
        points: [
          'Diseñada, desarrollada y publicada en solitario: v1.0 el 10 nov 2026 y v1.1 dos días después.',
          'Un motor de cálculo en Swift que modela cualquier sistema de evaluación como un árbol, probado con nueve guías docentes reales.',
          'Apps en SwiftUI para iPhone, Mac y Apple Watch con sincronización por iCloud (CloudKit); sin cuentas, anuncios ni seguimiento.',
        ],
        stack: 'Swift · SwiftUI · CloudKit · Swift Testing',
        link: 'apps.apple.com/es/app/grade/id6829423794',
      },
      {
        name: 'TPCloud', meta: 'Nube personal · código abierto', status: 'En desarrollo activo',
        line: 'Mi propia nube en un archivo: login único, archivos, copia de fotos y apps nativas.',
        points: [
          'Una pasarela Caddy enruta cada módulo por ruta y valida cada petición con un servicio de autenticación en FastAPI (passkeys, contraseña + TOTP, sesiones revocables).',
          'Se distribuye como un binario estático en Rust bajo systemd, sin Docker; accesible en casa, por Tailscale o en un dominio propio sin puertos abiertos.',
          'Apps web en Vue 3, apps nativas en SwiftUI (iPhone, Mac) y Rust (Linux) y un CLI; las versiones se compilan en GitHub Actions.',
        ],
        stack: 'Rust · Python · FastAPI · Caddy · Vue · SwiftUI',
        link: 'github.com/mtaibo/tpcloud',
      },
      {
        name: 'TPHome', meta: 'Domótica', status: 'Funcionando en mi casa',
        line: 'Firmware propio para los interruptores de persiana de mi casa, un protocolo MQTT binario y un plano en vivo.',
        points: [
          'Firmware en C++ para interruptores ESP8266 (80 KB de RAM) con OTA, sin memoria dinámica y con la posición calculada por tiempo.',
          'Backend FastAPI en una Raspberry Pi que traduce REST a MQTT, guarda el estado en SQLite y lo envía por WebSocket.',
        ],
        stack: 'C++ · PlatformIO · MQTT · FastAPI · SQLite · Vue',
        link: 'github.com/mtaibo/tphome',
      },
    ],
    other: [
      ['HackUDC 2026 — reto Inditex', 'En equipo, en un fin de semana: búsqueda visual de moda con un modelo CLIP ajustado y FAISS, entrenado en CPU. Python, PyTorch, FastAPI.'],
      ['Dotfiles', 'Un flake de Nix que configura mi MacBook, mi escritorio NixOS y una Raspberry Pi con un solo comando.'],
    ],
    education: [['Grado en Ingeniería Informática', 'Universidade da Coruña (UDC)', '2025 — actualidad · 2.º curso']],
    skills: [
      ['Lenguajes', 'Python, Swift, C/C++, Rust, JavaScript, SQL'],
      ['Backend', 'FastAPI, REST, WebSocket, MQTT, autenticación (WebAuthn, TOTP)'],
      ['Apple', 'SwiftUI, CloudKit, iOS, macOS, watchOS'],
      ['Sistemas', 'Linux, systemd, Caddy, Cloudflare Tunnel, Tailscale, Nix, Git, GitHub Actions'],
      ['Embebido', 'ESP8266, PlatformIO, OTA'],
      ['Web', 'Vue 3, Vite, Tailwind'],
    ],
    languages: [['Español', 'Nativo'], ['Inglés', 'B2 — Cambridge English: First, Grade C, 169/190 (junio de 2022)']],
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

function html(t, lang) {
  const st = t.statement.map((p, i) => (i % 2 ? `<em>${esc(p)}</em>` : esc(p))).join('')
  const projects = t.projects.map((p, i) => `
    <article class="proj">
      <header>
        <span class="n">0${i + 1}</span>
        <h3>${esc(p.name)}</h3>
        <span class="meta">${esc(p.meta)}</span>
        <span class="status">${esc(p.status)}</span>
      </header>
      <p class="line">${esc(p.line)}</p>
      <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="foot"><span class="stack">${esc(p.stack)}</span><a href="https://${p.link}">${esc(p.link.startsWith('apps.apple') ? 'App Store' : p.link)}</a></p>
    </article>`).join('')
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(t.title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=block" rel="stylesheet">
<style>
@page { size: A4; margin: 0; }
:root {
  --bg: #f2efe7; --bg-2: #e8e3d7; --fg: #161512; --fg-2: #45423b; --fg-3: #605c53;
  --rule: #d3ccbd; --accent: #263f5b; --accent-2: #527da5;
  --sans: 'Instrument Sans', system-ui, sans-serif; --serif: 'Instrument Serif', Georgia, serif; --mono: 'JetBrains Mono', ui-monospace, monospace;
}
* { box-sizing: border-box; }
html, body { margin: 0; background: var(--bg); color: var(--fg); font-family: var(--sans); -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; padding: 12mm 15mm 10mm; display: flex; flex-direction: column; overflow: hidden; }
a { color: inherit; text-decoration: none; }
.top { display: grid; grid-template-columns: 1fr auto; gap: 8mm; align-items: end; padding-bottom: 5mm; border-bottom: 1px solid var(--fg); }
.name { font-size: 30pt; font-weight: 600; letter-spacing: -0.035em; line-height: 1; margin: 0; }
.role { font: 400 8.5pt/1.4 var(--mono); color: var(--fg-3); margin: 2.5mm 0 0; }
.contact { list-style: none; margin: 0; padding: 0; font: 400 8.3pt/1.65 var(--mono); text-align: right; color: var(--fg-2); }
.contact b { font-weight: 500; color: var(--accent); }
.intro { display: grid; grid-template-columns: 74mm 1fr; gap: 8mm; padding: 4.2mm 0 4mm; border-bottom: 1px solid var(--rule); }
.statement { font-size: 17pt; line-height: 1.02; letter-spacing: -0.03em; font-weight: 600; margin: 0; }
.statement em { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -0.005em; color: var(--accent); }
.summary { font-size: 8.9pt; line-height: 1.45; color: var(--fg-2); margin: 0; }
.looking { font: italic 400 11pt/1.2 var(--serif); color: var(--accent); margin: 2mm 0 0; }
.body { display: grid; grid-template-columns: 1fr 52mm; gap: 8mm; padding-top: 4mm; flex: 1; }
h2 { font: 500 8pt/1 var(--mono); color: var(--fg-3); margin: 0 0 2.5mm; padding-bottom: 1.6mm; border-bottom: 1px solid var(--fg); letter-spacing: 0; }
.proj { padding: 0 0 2.6mm; margin-bottom: 2.6mm; border-bottom: 1px solid var(--rule); }
.proj:last-of-type { margin-bottom: 0; }
.proj header { display: grid; grid-template-columns: 7mm auto 1fr auto; align-items: baseline; gap: 2.5mm; }
.proj .n { font: 400 7.5pt var(--mono); color: var(--accent); }
.proj h3 { font-size: 13pt; font-weight: 600; letter-spacing: -0.02em; margin: 0; }
.proj .meta { font: 400 7.6pt var(--mono); color: var(--fg-3); }
.proj .status { font-size: 7.8pt; color: var(--accent); font-weight: 500; }
.line { font: italic 400 10.3pt/1.22 var(--serif); margin: 1mm 0 1.1mm 9.5mm; }
.proj ul { margin: 0 0 0 9.5mm; padding: 0 0 0 3.5mm; font-size: 8.4pt; line-height: 1.4; color: var(--fg-2); }
.proj li { margin: 0 0 0.4mm; }
.proj li::marker { color: var(--accent-2); }
.foot { display: flex; justify-content: space-between; gap: 4mm; margin: 1.4mm 0 0 9.5mm; font: 400 7.3pt/1.4 var(--mono); color: var(--fg-3); }
.foot a { color: var(--accent); white-space: nowrap; }
.also { margin-top: 3mm; }
.also div { display: grid; grid-template-columns: 9.5mm 1fr; font-size: 8.4pt; line-height: 1.45; color: var(--fg-2); margin-bottom: 1.4mm; }
.also b { grid-column: 2; color: var(--fg); font-weight: 600; }
.also span { grid-column: 2; }
aside section { margin-bottom: 5mm; }
.edu b { display: block; font-size: 9.3pt; font-weight: 600; }
.edu span { display: block; font-size: 8.6pt; color: var(--fg-2); line-height: 1.45; }
.edu small { display: block; font: 400 7.6pt/1.5 var(--mono); color: var(--fg-3); margin-top: 0.6mm; }
dl { margin: 0; }
dl div { padding: 1.5mm 0; border-bottom: 1px solid var(--rule); }
dl div:first-child { padding-top: 0; }
dt { font: 400 7.4pt/1.3 var(--mono); color: var(--fg-3); }
dd { margin: 0.6mm 0 0; font-size: 8.5pt; line-height: 1.4; }
.bottom { display: flex; justify-content: space-between; padding-top: 3mm; border-top: 1px solid var(--rule); font: 400 7.2pt var(--mono); color: var(--fg-3); }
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
    <div><p class="statement">${st}</p><p class="looking">${esc(t.looking)}</p></div>
    <p class="summary">${esc(t.summary)}</p>
  </div>
  <div class="body">
    <main>
      <h2>${esc(t.projectsH)}</h2>
      ${projects}
      <div class="also"><h2>${esc(t.otherH)}</h2>${t.other.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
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

const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {})
for (const lang of ['en', 'es']) {
  const file = `${work}/cv-${lang}.html`
  writeFileSync(file, html(T[lang], lang))
  const p = await b.newPage()
  await p.goto('file://' + file, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)
  const over = await p.evaluate(() => { const pg = document.querySelector('.page'); return pg.scrollHeight - pg.clientHeight })
  await p.pdf({ path: `${out}/miguel-taibo-cv-${lang}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true })
  console.log(lang, 'overflow', over)
}
await b.close()
