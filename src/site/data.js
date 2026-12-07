// Shared media, composable shell, and human-voiced EN/ES content for migueltaibo.com.
import { computed, onBeforeUnmount, watchEffect } from 'vue'
import { links, media as baseMedia } from '../concepts/data.js'
import { content } from '../content/index.js'
import { useConcept } from '../concepts/useConcept.js'
import { useTheme } from '../concepts/useTheme.js'
import gradeGuide from '../concepts/assets/grade-guide.webp'
import gradeDates from '../concepts/assets/grade-dates.webp'
import gradeSimulator from '../concepts/assets/grade-simulator.webp'
import tpcLoginLight from '../concepts/assets/tpcloud-login-light.webp'
import tpcLoginDark from '../concepts/assets/tpcloud-login-dark.webp'
import tphPhoneLight from '../concepts/assets/tphome-phone-light.webp'
import tphPhoneDark from '../concepts/assets/tphome-phone-dark.webp'
import './site.css'

const phone = (src) => ({ src, w: 640, h: 1355 })
const mobile = (src) => ({ src, w: 780, h: 1688 })

export const siteMedia = {
  grade: {
    ...baseMedia.grade,
    guide: phone(gradeGuide),
    dates: phone(gradeDates),
    simulator: phone(gradeSimulator),
  },
  tpcloud: {
    ...baseMedia.tpcloud,
    loginLight: { src: tpcLoginLight, w: 1600, h: 900 },
    loginDark: { src: tpcLoginDark, w: 1600, h: 900 },
  },
  tphome: {
    ...baseMedia.tphome,
    phoneLight: mobile(tphPhoneLight),
    phoneDark: mobile(tphPhoneDark),
  },
}

export const projectOrder = ['grade', 'tpcloud', 'tphome', 'hackudc26', 'dotfiles']

const BG_LIGHT = '#fafafa'
const BG_DARK = '#0a0a0b'

// Connects fonts, theme, language, page background and Safari <meta name="theme-color">.
export function useSiteShell(root) {
  const { theme, toggleTheme } = useTheme()
  const bg = () => (theme.value === 'dark' ? BG_DARK : BG_LIGHT)

  const { lang, toggleLang } = useConcept({
    root,
    background: bg,
  })

  // Dynamically update <meta name="theme-color"> so Safari iOS status bar never flashes white in dark mode.
  let meta = null
  const prevValues = []
  const stopThemeMeta = watchEffect(() => {
    if (typeof document === 'undefined') return
    const color = bg()
    if (!meta) {
      document.querySelectorAll('meta[name="theme-color"]').forEach((el) => {
        prevValues.push({ el, media: el.getAttribute('media'), content: el.getAttribute('content') })
        el.removeAttribute('media')
      })
      meta = document.querySelector('meta[name="theme-color"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'theme-color'
        document.head.appendChild(meta)
      }
    }
    meta.setAttribute('content', color)
    document.documentElement.style.colorScheme = theme.value
  })
  onBeforeUnmount(() => {
    stopThemeMeta()
    prevValues.forEach(({ el, media, content: val }) => {
      if (media) el.setAttribute('media', media)
      if (val) el.setAttribute('content', val)
    })
  })

  const t = computed(() => siteCopy[lang.value === 'es' ? 'es' : 'en'])
  const cvHref = computed(() => (lang.value === 'es' ? links.cvEs : links.cv))
  const themed = (light, dark) => (theme.value === 'dark' ? dark : light)

  return { t, lang, toggleLang, theme, toggleTheme, cvHref, themed }
}

export const siteCopy = {
  en: {
    name: 'Miguel Taibo',
    location: 'A Coruña, Spain',
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      cv: 'CV',
      cvLong: 'Resume',
      menu: 'Menu',
      close: 'Close',
      lang: 'Leer en español',
      langShort: 'ES',
      skip: 'Skip to content',
      toDark: 'Switch to dark theme',
      toLight: 'Switch to light theme',
    },
    home: {
      context: 'Software Engineering student · UDC, A Coruña',
      statement: 'I build the software I use every day.',
      intro:
        'From a native app on the App Store to my own cloud on a Raspberry Pi and custom firmware for the switches at home. I like understanding and building every layer myself.',
      otherHeading: 'Other work',
      about: {
        heading: 'I like knowing what happens underneath.',
        story: 'Read my story',
        body: [
          "I started writing Python at twelve and moved into Linux and networking soon after. Almost everything here started as a real annoyance: university grading rules that don't fit a generic app, scattered logins on my server, or wall switches tied to a vendor's cloud.",
          'Backend, systems architecture and low-level plumbing are what I enjoy most, though I still build the interfaces myself so the whole thing feels finished. Outside code, I follow Formula 1 closely and have a hard time leaving a game without 100% completion.',
        ],
      },
      looking: 'Looking for a job or an internship.',
    },
    projects: {
      grade: {
        name: 'Grade',
        discipline: 'Native apps · Apple platforms',
        kind: 'Native app for iPhone, Mac and Apple Watch',
        role: 'Solo: design, engine, apps and release',
        status: 'Live on the App Store · v1.1',
        year: '2026',
        platforms: 'iOS · macOS · watchOS',
        line: 'Knowing what you actually need on the final.',
        body: "Generic planners break on real university rules: minimum exam marks to average in, grade caps when you miss a lab, ordinary and extraordinary sittings. I modeled nine UDC course guides as an evaluation tree, wrote the solver in Swift with over 150 tests, and shipped it natively for iPhone, Mac and Apple Watch with iCloud sync.",
        stack: ['Swift', 'SwiftUI', 'CloudKit', 'Swift Testing'],
        phones: [
          { key: 'pass', label: 'To pass', sub: 'Target mark per exam' },
          { key: 'subjects', label: 'Subjects', sub: 'By year and term' },
          { key: 'record', label: 'Record', sub: 'GPA and credits' },
        ],
        homeLinks: [
          { label: 'App Store', href: links.appStore, primary: true },
          { label: 'Read more', href: '/grade', internal: true },
          { label: 'Website', href: links.gradeSite },
          { label: 'GitHub', href: links.gradeRepo },
        ],
        detailLinks: [
          { label: 'App Store', href: links.appStore, primary: true },
          { label: 'Website', href: links.gradeSite },
          { label: 'GitHub', href: links.gradeRepo },
        ],
        overview: [
          "Generic student planners assume every subject is a simple weighted average. Real university course guides aren't: minimum scores you have to hit before parts average in, grade caps if you fail a lab, separate ordinary and extraordinary sittings, and weights that depend on another exam's score.",
          'Grade represents each subject as an evaluation tree of its real rules and answers one concrete question for every subject: what do I actually need on the final? It shows what you have already secured, your best possible grade, and the exact mark each pending part requires.',
        ],
        features: [
          'Weighted averages, point sums or custom arithmetic formulas per subject',
          'Minimums that fail a subject, cap the final mark or send you to the extraordinary sitting',
          'Points, percentages or letter scales depending on how each teacher grades',
          'Separate ordinary and extraordinary sittings, carrying over eligible marks',
          'Calendar with hand-ins, midterms and final exam dates',
          'Grade simulator to test scenarios without modifying your real marks',
          'Credit-weighted academic record across years and terms',
          'Private iCloud sync (CloudKit) across iPhone and Mac, plus an Apple Watch companion app',
        ],
        architecture:
          'The calculation engine lives in a standalone Swift package completely decoupled from SwiftUI. Given a subject rule tree and current marks, it evaluates guaranteed and maximum grades and runs a binary search to solve for the exact score needed on pending parts. Each device stores data locally and syncs privately through CloudKit with zero external accounts, ads or tracking.',
        challenges:
          'Every edge case came straight from real UDC course guides: weights that shift continuously based on another grade, exam minimums that cap the entire subject at 4.5, and non-recoverable coursework. Whenever a real subject broke the model, I reshaped the tree instead of hacking around it — backed by more than 150 Swift Testing suites verified against hand calculations.',
        flowTitle: 'From a course guide to the grade you need',
        flow: [
          { name: 'Rules', tech: 'Course guide', body: 'Real weights, minimums, caps and recovery rules.' },
          { name: 'Tree', tech: 'Typed Swift nodes', body: 'Subject modeled as groups, formulas and conditions.' },
          { name: 'Solver', tech: 'Pure Swift · 150+ tests', body: 'Binary-searches backwards for the needed final mark.' },
          { name: 'Apps', tech: 'SwiftUI · CloudKit', body: 'iPhone, Mac and Watch synced over private iCloud.' },
        ],
        gallery: [
          { key: 'pass', caption: 'What you need to pass, part by part.' },
          { key: 'subjects', caption: 'Every subject at a glance, by year and term.' },
          { key: 'grades', caption: 'Type a mark and dependent totals update immediately.' },
          { key: 'guide', caption: 'Weights, minimums, formulas and each subject’s rules.' },
          { key: 'dates', caption: 'Hand-ins, tests and exams on one calendar.' },
          { key: 'simulator', caption: 'Try scenarios before the exam without touching real marks.' },
          { key: 'record', caption: 'Credit-weighted average and credits, term by term.' },
        ],
      },
      tpcloud: {
        name: 'TPCloud',
        discipline: 'Self-hosted infrastructure',
        kind: 'Personal cloud in one Linux binary',
        role: 'Solo: architecture, services, web and native apps',
        status: 'Open source · v0.7',
        year: '2026',
        platforms: 'Linux · Web · iOS · macOS',
        line: 'A personal cloud in a single Linux binary.',
        body: "I got tired of maintaining separate logins, ports and containers on my Raspberry Pi 5. TPCloud bundles everything into one installable file with no Docker and no open ports: Caddy routes every module behind a single passkey sign-in — files, background iPhone photo backup, on-demand folders, my house panel, and an MCP second brain.",
        stack: ['Rust', 'Python', 'FastAPI', 'Caddy', 'Vue', 'SwiftUI'],
        homeLinks: [
          { label: 'Read more', href: '/tpcloud', internal: true, primary: true },
          { label: 'Download', href: links.tpcloudSite },
          { label: 'GitHub', href: links.tpcloudRepo },
        ],
        detailLinks: [
          { label: 'Download', href: links.tpcloudSite, primary: true },
          { label: 'GitHub', href: links.tpcloudRepo },
        ],
        routes: [
          { path: '/login', name: 'Sign-in', view: 'login', note: 'WebAuthn passkeys on the web, password and TOTP in native apps — one sliding session for every route.' },
          { path: '/store', name: 'Files', view: 'files', note: 'Caddy checks auth first, then routes to Store for resumable chunked uploads and share links.' },
          { path: '/photos', name: 'Photos', view: 'files', note: 'Background iPhone photo backup over the same gateway, replacing iCloud Photos.' },
          { path: '/home', name: 'Home', view: 'home', note: 'Proxies HTTP and WebSocket directly into the TPHome API bundled inside the binary.' },
          { path: '/brain', name: 'Brain', view: 'files', note: 'Markdown second brain exposed over MCP with per-branch permissions for AI assistants.' },
        ],
        overview: [
          'Every self-hosted service on my Raspberry Pi used to have its own port, its own login and its own Docker Compose stack. TPCloud merges them into one self-hostable system that anyone can install from a single Linux binary — replacing Google Drive, iCloud Photos and scattered admin panels.',
          'Everything sits behind one gateway and one sign-in, reachable on the home LAN, over Tailscale or at a custom domain through Cloudflare Tunnel without opening a single router port.',
        ],
        features: [
          'Single sign-on across every module with WebAuthn passkeys, QR phone sign-in or password + TOTP',
          'Single static Rust binary running under systemd with zero Docker dependencies',
          'Resumable chunked uploads, built-in PDF viewer, synced and on-demand FUSE folders, and share links',
          'Background iPhone photo backup deduplicated and organized by date',
          'Built-in Markdown second brain served over Model Context Protocol (MCP) with scoped per-branch grants',
          'Native apps in SwiftUI (iPhone, Mac) and Rust (Linux), plus a CLI and guided setup',
        ],
        architecture:
          'A static Rust supervisor binary runs Caddy, FastAPI services (auth, store, brain, and TPHome’s bundled API), Mosquitto and cloudflared as plain local processes under systemd. Caddy routes each module by path and validates every request against the shared auth service before forwarding traffic. On the home network, native clients discover the Pi over mDNS and switch automatically to the local address.',
        challenges:
          'Designing a session and passkey architecture that stays seamless across local LAN, Tailscale and public domains; keeping each module independent behind one gateway; and making background iOS photo uploads resilient when the OS suspends the app.',
        flowTitle: 'One request, from the outside in',
        flow: [
          { name: 'Client', tech: 'Browser · Apps · CLI', body: 'Reaches the server over LAN, Tailscale or a tunnel.' },
          { name: 'Gateway', tech: 'Caddy', body: 'Routes by path and asks auth before forwarding.' },
          { name: 'Auth', tech: 'FastAPI · WebAuthn', body: 'Passkeys, TOTP and revocable sliding sessions.' },
          { name: 'Module', tech: '/store · /photos · /home · /brain', body: 'Each service isolated on its own path.' },
        ],
        modules: [
          {
            name: 'Gateway & Auth',
            description: 'Caddy routing with forward-auth validation, WebAuthn passkeys, QR login, TOTP, activity log and session revocation.',
            github: 'https://github.com/mtaibo/tpcloud',
          },
          {
            name: 'Store & Photos',
            description: 'File storage with resumable chunked uploads, thumbnails, password-protected shares and background iPhone photo backup.',
            github: 'https://github.com/mtaibo/tpcloud/tree/main/services/store',
          },
          {
            name: 'Brain (MCP)',
            description: 'Personal Markdown knowledge base with web editor and an HTTP MCP server exposing branch-scoped notes to AI assistants.',
            github: 'https://github.com/mtaibo/tpcloud',
          },
          {
            name: 'Native apps & CLI',
            description: 'SwiftUI apps for iPhone and Mac, Rust desktop app for Linux, on-demand FUSE folders and the tpcloud command.',
            github: 'https://github.com/mtaibo/tpcloud/tree/main/apple',
          },
        ],
      },
      tphome: {
        name: 'TPHome',
        discipline: 'Embedded & home automation',
        kind: 'Home automation, from switch firmware to live floor plan',
        role: 'Solo: firmware, protocol, backend and panel',
        status: 'Running at home',
        year: '2026',
        platforms: 'ESP8266 · BK7231N · Raspberry Pi · Web · TPCloud app',
        line: 'No vendor cloud for the switches on my walls.',
        body: "I replaced the factory firmware on the blind and light switches in my house (ESP8266 and BK7231N) and wrote every layer above them: C++17 firmware with zero dynamic heap and local OTA updates, a two-byte binary MQTT protocol, a FastAPI backend bundled into TPCloud, and a live floor plan over WebSocket.",
        stack: ['C++17', 'ESP8266', 'BK7231N', 'MQTT', 'FastAPI', 'Vue'],
        homeLinks: [
          { label: 'Read more', href: '/tphome', internal: true, primary: true },
          { label: 'GitHub', href: links.tphomeRepo },
        ],
        detailLinks: [
          { label: 'GitHub', href: links.tphomeRepo, primary: true },
        ],
        steps: [
          { name: 'Switch', tech: 'ESP8266 · BK7231N', note: 'C++17 firmware with zero dynamic heap, local OTA updates, scenes and admin hardware lock.' },
          { name: 'Broker', tech: 'MQTT · 2 bytes', note: 'Publishes switch state in a two-byte binary frame over local Mosquitto — no JSON overhead.' },
          { name: 'API', tech: 'FastAPI · SQLite', note: 'Decodes frames on the Raspberry Pi, reconciles pin/channel config and broadcasts updates.' },
          { name: 'Panel', tech: 'Vue · WebSocket', note: 'Live SVG floor plan in the browser and inside the Home tab of the native TPCloud app.' },
        ],
        overview: [
          'Commercial Wi-Fi switches lock you into vendor apps and external clouds with no control over how they behave. I dumped the factory firmware across both the blind controllers (ESP8266) and the wall light switches (BK7231N) in my house and wrote the entire stack from scratch.',
          'Every device talks exclusively to a local Mosquitto broker on my Raspberry Pi. There is zero external cloud dependency — remote access works through TPCloud’s gateway behind my own sign-in.',
        ],
        features: [
          'Custom C++17 firmware for ESP8266 blinds and BK7231N light switches with local OTA updates',
          'Compact two-byte binary MQTT protocol designed from scratch (zero JSON parsing on 80 KB RAM)',
          'Time-calibrated blind positioning (first downward press stops cleanly at 20%)',
          'Multi-way master/satellite switching, 2-second hold scenes and admin hardware lock',
          'Automatic discovery and provisioning of freshly flashed switches straight from the panel',
          'Interactive SVG floor plan over WebSocket, also embedded as the Home tab of the TPCloud app',
        ],
        architecture:
          'Switches connect over local Wi-Fi to Mosquitto running on the Raspberry Pi. A FastAPI backend — bundled directly inside the TPCloud binary — translates REST requests into binary MQTT frames, decodes two-byte state reports, stores configuration and device state in SQLite, manages bulk OTA rollouts, and streams live updates to the web and iOS clients over WebSocket.',
        challenges:
          'Working inside 80 KB of RAM on the ESP8266 meant avoiding dynamic heap allocation and blocking loops completely, tracking blind travel purely by calibrated timing, and keeping multi-way light switches responsive across Wi-Fi drops and reconnections.',
        flowTitle: 'From wall press to live floor plan',
        flow: [
          { name: 'Switch', tech: 'ESP8266 · BK7231N', body: 'C++17 firmware handles buttons, relays, scenes and OTA.' },
          { name: 'Broker', tech: 'MQTT · 2 bytes', body: 'Local Mosquitto carries compact two-byte state packets.' },
          { name: 'API', tech: 'FastAPI · SQLite', body: 'Decodes frames, persists state and reconciles config.' },
          { name: 'Panel', tech: 'Vue · WebSocket', body: 'Live floor plan in the browser and TPCloud app.' },
        ],
      },
      hackudc26: {
        name: 'HackUDC 2026',
        discipline: 'Other work · Inditex challenge',
        kind: 'Visual fashion search',
        role: 'Team project, one weekend',
        status: 'Built at HackUDC 2026',
        year: '2026',
        platforms: 'Python · Web',
        line: 'Upload an outfit photo and find matching catalogue items.',
        body: 'Inditex challenge built in one weekend: upload an outfit photo and match catalogue items with a fine-tuned CLIP model and FAISS, trained without a local GPU.',
        stack: ['Python', 'PyTorch', 'CLIP', 'FAISS', 'FastAPI'],
        detailLinks: [
          { label: 'GitHub', href: 'https://github.com/mtaibo/hackUDC26_reto_inditex', primary: true },
        ],
        overview: [
          'Inditex provided thousands of full-outfit fashion photos alongside its product catalogue. The goal was to identify the matching catalogue items from a single image. We built the whole pipeline as a team in one weekend.',
        ],
        features: [
          'OpenCLIP ViT-B/32 fine-tuned on outfit–product pairs with contrastive loss',
          'FAISS inner-product index returning catalogue matches in milliseconds',
          'FastAPI backend accepting both uploaded files and image URLs',
          'Web interface with drag-and-drop upload and visual similarity scores',
          'Packaged with Docker Compose',
        ],
        architecture:
          'Every product in the catalogue is embedded once with the fine-tuned vision encoder and stored in a FAISS index. At query time, the uploaded outfit image goes through the same encoder and FAISS retrieves the closest products with their images and scores.',
        challenges:
          'We had no local GPU, so all fine-tuning ran on CPU in Google Colab. To finish training within the hackathon weekend without overfitting, we froze the backbone and only unfroze the last four transformer blocks of the image encoder.',
        flowTitle: 'From a photo to the closest catalogue items',
        flow: [
          { name: 'Photo', tech: 'File or URL', body: 'An outfit photo uploaded through the web UI.' },
          { name: 'Encoder', tech: 'OpenCLIP ViT-B/32', body: 'Fine-tuned on outfit–product pairs.' },
          { name: 'Index', tech: 'FAISS', body: 'Catalogue embedded once, queried in milliseconds.' },
          { name: 'Results', tech: 'FastAPI · Web', body: 'Matching products ranked by similarity.' },
        ],
      },
      dotfiles: {
        name: 'Dotfiles',
        discipline: 'Other work · Reproducible environments',
        kind: 'One Nix flake for three machines',
        role: 'Solo',
        status: 'Running on MacBook, desktop and Pi',
        year: '2026',
        platforms: 'macOS · NixOS · Raspberry Pi OS',
        line: 'Every machine rebuilt from one repository.',
        body: 'One Nix flake that keeps my MacBook, my NixOS Hyprland desktop and the Raspberry Pi configured with the same shell, editors and tools.',
        stack: ['Nix', 'NixOS', 'nix-darwin', 'Home Manager'],
        detailLinks: [
          { label: 'GitHub', href: 'https://github.com/mtaibo/dotfiles', primary: true },
        ],
        overview: [
          'I used to configure every machine by hand and no two setups ever matched. Now the whole environment lives as code in a single Nix flake: one command rebuilds my MacBook, my NixOS desktop or the Raspberry Pi from scratch.',
        ],
        features: [
          'Single flake combining nix-darwin, NixOS and standalone Home Manager',
          'Shared modules for Zsh, Starship, Kitty, Neovim and developer tooling',
          'Full Hyprland Wayland desktop and NVIDIA setup declared on NixOS',
          'One-line bootstrap for a fresh Raspberry Pi server',
          'Single update command that rebuilds the active host cleanly',
        ],
        architecture:
          'flake.nix declares one output per machine. Each host imports only the modules it needs: the MacBook and NixOS desktop share the full workstation stack, while the Raspberry Pi pulls only the shell and Neovim layer.',
        challenges:
          'Maintaining a single source of truth across macOS, NixOS and Raspberry Pi OS without drowning in platform-specific conditionals took several module rewrites before the structure scaled cleanly.',
        flowTitle: 'One flake, three machines',
        flow: [
          { name: 'flake.nix', tech: 'Nix flake', body: 'Declares shared modules and host outputs.' },
          { name: 'MacBook', tech: 'nix-darwin', body: 'Full shared shell, editor and macOS defaults.' },
          { name: 'Desktop', tech: 'NixOS · Hyprland', body: 'Full stack plus Wayland desktop and NVIDIA.' },
          { name: 'Raspberry Pi', tech: 'Home Manager', body: 'Lightweight shell and Neovim server setup.' },
        ],
      },
    },
    other: [
      {
        name: 'HackUDC 2026',
        body: 'Inditex challenge built in one weekend: upload an outfit photo and match catalogue items with a fine-tuned CLIP model and FAISS, trained without a local GPU.',
        meta: 'Python · PyTorch · CLIP · FAISS',
        href: '/hackudc26',
      },
      {
        name: 'Dotfiles',
        body: 'One Nix flake that keeps my MacBook, my NixOS Hyprland desktop and the Raspberry Pi configured with the same shell, editors and tools.',
        meta: 'Nix · NixOS · nix-darwin',
        href: '/dotfiles',
      },
    ],
    caseLabels: {
      back: 'Work',
      overview: 'Overview',
      does: 'What it does',
      built: 'How it’s built',
      hard: 'What was hard',
      modules: 'Modules',
      gallery: 'In pictures',
      previous: 'Previous',
      next: 'Next',
      all: 'All work',
      kind: 'What',
      role: 'Role',
      status: 'Status',
      platforms: 'Runs on',
      stack: 'Stack',
      source: 'GitHub',
      demo: 'Real interface, demo content',
      store: 'App Store screenshots',
      readMore: 'Read more',
      desktop: 'Desktop',
      mobile: 'Mobile',
      dragHint: 'Drag or scroll to explore',
      prevSlide: 'Previous image',
      nextSlide: 'Next image',
    },
    story: {
      crumbBack: 'About',
      heading: 'My story',
      subheading: 'How I got into programming and what I’ve built along the way.',
      chaptersLabel: 'Chapters',
      readMore: 'Read more',
      seeWork: 'See the work',
      endLine: 'Everything I build lives on GitHub and runs every day.',
      entries: [
        ...content.en.story.entries.map((e) =>
          e.title === 'TPHome'
            ? {
                ...e,
                body: 'I started Software Engineering at Universidade da Coruña and, alongside it, built TPHome from scratch: custom C++17 firmware, binary MQTT, a FastAPI backend and a live floor plan. Today it runs the blinds and light switches across my house.',
              }
            : e,
        ),
        {
          era: 'Autumn 2026',
          title: 'Grade',
          body: 'In October 2026 I started Grade, a native SwiftUI app for iPhone, Mac and Apple Watch that models real university course guides as a tree and tells you what you need on the final. I shipped it to the App Store in November.',
        },
      ],
    },
  },
  es: {
    name: 'Miguel Taibo',
    location: 'A Coruña, España',
    nav: {
      work: 'Proyectos',
      about: 'Sobre mí',
      contact: 'Contacto',
      cv: 'CV',
      cvLong: 'Currículum',
      menu: 'Menú',
      close: 'Cerrar',
      lang: 'Read in English',
      langShort: 'EN',
      skip: 'Saltar al contenido',
      toDark: 'Cambiar a tema oscuro',
      toLight: 'Cambiar a tema claro',
    },
    home: {
      context: 'Estudiante de Ingeniería Informática · UDC, A Coruña',
      statement: 'Construyo el software que uso cada día.',
      intro:
        'De una app publicada en el App Store a mi propia nube en una Raspberry Pi y el firmware de los interruptores de casa. Me gusta entender y construir cada capa del sistema.',
      otherHeading: 'Otros proyectos',
      about: {
        heading: 'Me gusta saber qué pasa por debajo.',
        story: 'Leer mi historia',
        body: [
          'Empecé con Python a los doce y pasé rápido a Linux y redes. Casi todo lo que hay aquí nació de una molestia real: guías docentes que no caben en una agenda, diez logins distintos en mi servidor o interruptores atados a la nube de un fabricante.',
          'Donde más disfruto es en backend, arquitectura de sistemas y capas bajas, aunque acabo haciendo también las interfaces para dejar las cosas terminadas. Fuera del código sigo bastante la Fórmula 1 y me cuesta dejar un videojuego sin completarlo al 100 %.',
        ],
      },
      looking: 'Busco trabajo o prácticas.',
    },
    projects: {
      grade: {
        name: 'Grade',
        discipline: 'Apps nativas · Apple',
        kind: 'App nativa para iPhone, Mac y Apple Watch',
        role: 'En solitario: diseño, motor, apps y publicación',
        status: 'En el App Store · v1.1',
        year: '2026',
        platforms: 'iOS · macOS · watchOS',
        line: 'Saber exactamente qué necesitas en el final.',
        body: 'Las agendas genéricas se rompen con las guías reales de la universidad: mínimos para hacer media, notas tope si falta una práctica, ordinaria y extraordinaria. Modelé nueve guías de la UDC como un árbol de evaluación, escribí el motor en Swift con más de 150 tests y la publiqué de forma nativa para iPhone, Mac y Apple Watch con iCloud.',
        stack: ['Swift', 'SwiftUI', 'CloudKit', 'Swift Testing'],
        phones: [
          { key: 'pass', label: 'Aprobar', sub: 'Nota necesaria en el final' },
          { key: 'subjects', label: 'Asignaturas', sub: 'Por curso y cuatrimestre' },
          { key: 'record', label: 'Expediente', sub: 'Media y créditos' },
        ],
        homeLinks: [
          { label: 'App Store', href: links.appStore, primary: true },
          { label: 'Ver más', href: '/grade', internal: true },
          { label: 'Web', href: links.gradeSite },
          { label: 'GitHub', href: links.gradeRepo },
        ],
        detailLinks: [
          { label: 'App Store', href: links.appStore, primary: true },
          { label: 'Web', href: links.gradeSite },
          { label: 'GitHub', href: links.gradeRepo },
        ],
        overview: [
          'Las agendas genéricas asumen que todas las asignaturas son una media ponderada simple. Las guías reales de la universidad no funcionan así: exigen notas mínimas para hacer media, imponen topes si falta una práctica, separan ordinaria y extraordinaria o cambian el peso de una parte según la nota del examen.',
          'Grade modela cada asignatura como un árbol con sus reglas reales y responde a una pregunta concreta en cada una: ¿qué necesito exactamente en el final? Muestra lo que ya tienes asegurado, el máximo al que optas y qué nota necesita cada parte pendiente.',
        ],
        features: [
          'Medias ponderadas, sumas de puntos o fórmulas aritméticas propias de cada guía',
          'Mínimos que suspenden la asignatura, limitan la nota final o mandan a la extraordinaria',
          'Notas en puntos, porcentaje o letras según cómo evalúe cada profesor',
          'Convocatoria ordinaria y extraordinaria separadas, arrastrando las partes liberadas',
          'Calendario unificado de entregas, controles y exámenes finales',
          'Simulador para probar escenarios antes del examen sin alterar tus notas reales',
          'Expediente con media ponderada por créditos curso a curso',
          'Sincronización privada por iCloud (CloudKit) entre iPhone y Mac, más app en Apple Watch',
        ],
        architecture:
          'El motor de cálculo vive en un paquete Swift independiente, completamente desacoplado de SwiftUI. A partir del árbol de evaluación y las notas introducidas calcula la nota asegurada, el mejor caso y resuelve por búsqueda binaria qué hace falta en las partes pendientes. Cada dispositivo guarda los datos en local y sincroniza por iCloud privado sin cuentas externas, anuncios ni seguimiento.',
        challenges:
          'Cada regla salió de guías reales de la UDC: pesos que varían de forma continua con otra nota, mínimos en un bloque que limitan la nota final a 4,5 o prácticas no recuperables. Cuando una asignatura rompía el modelo, rediseñaba el árbol en lugar de poner parches — con más de 150 tests en Swift Testing contrastados a mano.',
        flowTitle: 'De la guía docente a la nota que necesitas',
        flow: [
          { name: 'Guía', tech: 'Guía docente', body: 'Pesos, mínimos, topes y recuperación reales.' },
          { name: 'Árbol', tech: 'Nodos en Swift', body: 'Asignatura modelada con grupos, fórmulas y reglas.' },
          { name: 'Motor', tech: 'Swift puro · >150 tests', body: 'Resuelve hacia atrás la nota necesaria en el final.' },
          { name: 'Apps', tech: 'SwiftUI · CloudKit', body: 'iPhone, Mac y Watch sincronizados por iCloud.' },
        ],
        gallery: [
          { key: 'pass', caption: 'Lo que necesitas para aprobar, parte por parte.' },
          { key: 'subjects', caption: 'Tus asignaturas de un vistazo, por curso y cuatrimestre.' },
          { key: 'grades', caption: 'Pon una nota y se recalcula todo al momento.' },
          { key: 'guide', caption: 'Pesos, mínimos, fórmulas y reglas propias de la guía.' },
          { key: 'dates', caption: 'Entregas, controles y exámenes en un calendario.' },
          { key: 'simulator', caption: 'Prueba notas antes del examen sin tocar las reales.' },
          { key: 'record', caption: 'La media y los créditos, cuatrimestre a cuatrimestre.' },
        ],
      },
      tpcloud: {
        name: 'TPCloud',
        discipline: 'Infraestructura propia',
        kind: 'Nube personal en un único binario de Linux',
        role: 'En solitario: arquitectura, servicios, web y apps nativas',
        status: 'Código abierto · v0.7',
        year: '2026',
        platforms: 'Linux · Web · iOS · macOS',
        line: 'Una nube personal en un único binario de Linux.',
        body: 'Me cansé de mantener logins sueltos, puertos y contenedores en mi Raspberry Pi 5. TPCloud empaqueta todo en un solo archivo instalable, sin Docker ni puertos abiertos: Caddy enruta cada módulo tras un único acceso con passkeys —archivos, copia de fotos en segundo plano desde el iPhone, carpetas bajo demanda, el panel de casa y un segundo cerebro por MCP.',
        stack: ['Rust', 'Python', 'FastAPI', 'Caddy', 'Vue', 'SwiftUI'],
        homeLinks: [
          { label: 'Ver más', href: '/tpcloud', internal: true, primary: true },
          { label: 'Descargar', href: links.tpcloudSite },
          { label: 'GitHub', href: links.tpcloudRepo },
        ],
        detailLinks: [
          { label: 'Descargar', href: links.tpcloudSite, primary: true },
          { label: 'GitHub', href: links.tpcloudRepo },
        ],
        routes: [
          { path: '/login', name: 'Acceso', view: 'login', note: 'Passkeys WebAuthn en web, contraseña y TOTP en apps nativas: una sesión para todas las rutas.' },
          { path: '/store', name: 'Archivos', view: 'files', note: 'Caddy valida primero con auth y enruta a Store para subidas reanudables y enlaces compartidos.' },
          { path: '/photos', name: 'Fotos', view: 'files', note: 'Copia automática de fotos desde el iPhone en segundo plano sustituyendo a Fotos de iCloud.' },
          { path: '/home', name: 'Casa', view: 'home', note: 'Enruta HTTP y WebSocket directamente a la API de TPHome empaquetada dentro del binario.' },
          { path: '/brain', name: 'Brain', view: 'files', note: 'Segundo cerebro en Markdown accesible por MCP con permisos por rama para asistentes de IA.' },
        ],
        overview: [
          'Cada servicio de mi Raspberry Pi tenía antes su propio puerto, su login y su archivo de Docker Compose. TPCloud los reúne en un único sistema autoalojable que cualquiera puede instalar desde un solo binario de Linux, sustituyendo a Google Drive, Fotos de iCloud y varios paneles sueltos.',
          'Todo vive tras una pasarela y un único acceso, disponible en la red local de casa, por Tailscale o en un dominio propio mediante Cloudflare Tunnel sin abrir un solo puerto en el router.',
        ],
        features: [
          'Inicio de sesión único para todos los módulos con passkeys WebAuthn, QR desde el iPhone o contraseña + TOTP',
          'Un único binario estático en Rust supervisado por systemd, sin depender de Docker',
          'Subidas reanudables por bloques, visor PDF integrado, carpetas sincronizadas o bajo demanda por FUSE y enlaces compartidos',
          'Copia automática de fotos desde el iPhone en segundo plano, deduplicada y ordenada por fecha',
          'Segundo cerebro en Markdown servido por Model Context Protocol (MCP) con permisos por rama',
          'Apps nativas en SwiftUI (iPhone y Mac) y Rust (Linux), además de un CLI e instalador guiado',
        ],
        architecture:
          'Un binario supervisor en Rust levanta Caddy, los servicios FastAPI (auth, store, brain y la API embebida de TPHome), Mosquitto y cloudflared como procesos locales bajo systemd. Caddy enruta cada módulo por ruta y valida cada petición con el servicio de auth antes de dejarla pasar. En casa, las apps detectan el servidor por mDNS y usan la red local directamente.',
        challenges:
          'Diseñar un sistema de sesiones y passkeys que funcione igual en red local, Tailscale y dominio público; mantener cada módulo desacoplado tras una pasarela única; y conseguir que la copia de fotos en iOS aguante cuando el sistema suspende la app en segundo plano.',
        flowTitle: 'Una petición, de fuera hacia dentro',
        flow: [
          { name: 'Cliente', tech: 'Navegador · Apps · CLI', body: 'Conecta por red local, Tailscale o túnel.' },
          { name: 'Pasarela', tech: 'Caddy', body: 'Enruta por ruta y consulta primero a auth.' },
          { name: 'Auth', tech: 'FastAPI · WebAuthn', body: 'Passkeys, TOTP y sesiones deslizantes revocables.' },
          { name: 'Módulo', tech: '/store · /photos · /home · /brain', body: 'Cada servicio aislado en su propia ruta.' },
        ],
        modules: [
          {
            name: 'Pasarela y Auth',
            description: 'Enrutado en Caddy con validación forward-auth, passkeys WebAuthn, acceso por QR, TOTP, registro de actividad y revocación de sesiones.',
            github: 'https://github.com/mtaibo/tpcloud',
          },
          {
            name: 'Store y Fotos',
            description: 'Almacenamiento con subidas reanudables por bloques, miniaturas, enlaces con contraseña y copia de fotos desde el iPhone.',
            github: 'https://github.com/mtaibo/tpcloud/tree/main/services/store',
          },
          {
            name: 'Brain (MCP)',
            description: 'Base de conocimiento personal en Markdown con editor web y servidor MCP sobre HTTP con permisos por rama para asistentes de IA.',
            github: 'https://github.com/mtaibo/tpcloud',
          },
          {
            name: 'Apps nativas y CLI',
            description: 'Apps SwiftUI para iPhone y Mac, app de escritorio en Rust para Linux, carpetas bajo demanda con FUSE y el comando tpcloud.',
            github: 'https://github.com/mtaibo/tpcloud/tree/main/apple',
          },
        ],
      },
      tphome: {
        name: 'TPHome',
        discipline: 'Firmware y domótica',
        kind: 'Domótica propia, del firmware al plano en vivo',
        role: 'En solitario: firmware, protocolo, backend y panel',
        status: 'Funcionando en casa',
        year: '2026',
        platforms: 'ESP8266 · BK7231N · Raspberry Pi · Web · App de TPCloud',
        line: 'Sin nube de fabricantes en los interruptores de casa.',
        body: 'Sustituí el firmware de fábrica en los interruptores de persianas y luces de mi casa (ESP8266 y BK7231N) y construí todo lo que hay encima: firmware en C++17 sin memoria dinámica y con OTA local, un protocolo MQTT binario de dos bytes, backend en FastAPI integrado en TPCloud y un plano en vivo por WebSocket.',
        stack: ['C++17', 'ESP8266', 'BK7231N', 'MQTT', 'FastAPI', 'Vue'],
        homeLinks: [
          { label: 'Ver más', href: '/tphome', internal: true, primary: true },
          { label: 'GitHub', href: links.tphomeRepo },
        ],
        detailLinks: [
          { label: 'GitHub', href: links.tphomeRepo, primary: true },
        ],
        steps: [
          { name: 'Interruptor', tech: 'ESP8266 · BK7231N', note: 'Firmware C++17 sin memoria dinámica, OTA local, escenas y bloqueo físico desde administración.' },
          { name: 'Broker', tech: 'MQTT · 2 bytes', note: 'Publica el estado en una trama binaria de dos bytes sobre Mosquitto local, sin sobrecarga JSON.' },
          { name: 'API', tech: 'FastAPI · SQLite', note: 'Decodifica las tramas en la Raspberry Pi, reconcilia la configuración y reparte cambios.' },
          { name: 'Panel', tech: 'Vue · WebSocket', note: 'Plano SVG en vivo en el navegador y en la pestaña Casa de la app nativa de TPCloud.' },
        ],
        overview: [
          'Los interruptores Wi-Fi comerciales te atan a la app y a la nube del fabricante sin poder cambiar cómo reaccionan. Quité el firmware de fábrica tanto en los interruptores de persianas (ESP8266) como en los de luces (BK7231N) de mi casa y construí todas las capas desde cero.',
          'Todos los dispositivos hablan únicamente con un broker Mosquitto local en mi Raspberry Pi, sin ninguna dependencia de servidores externos. El acceso desde fuera pasa por la pasarela de TPCloud tras el mismo login.',
        ],
        features: [
          'Firmware propio en C++17 para persianas (ESP8266) y luces (BK7231N) con actualizaciones OTA en red local',
          'Protocolo MQTT binario de dos bytes diseñado desde cero, sin sobrecarga JSON en chips de 80 KB de RAM',
          'Cálculo de posición por tiempo calibrado (la primera pulsación hacia abajo para al 20 %)',
          'Conmutadas maestro/satélite, escenas por pulsación larga de 2 segundos y bloqueo físico por administración',
          'Detección y aprovisionamiento automático de interruptores nuevos directamente desde el panel',
          'Plano SVG interactivo en tiempo real por WebSocket, integrado también en la app nativa de TPCloud',
        ],
        architecture:
          'Los interruptores se conectan por Wi-Fi a Mosquitto en la Raspberry Pi. Un backend en FastAPI —empaquetado dentro del propio binario de TPCloud— traduce comandos REST a tramas MQTT binarias, decodifica estados de dos bytes, guarda configuración y estado en SQLite, coordina actualizaciones OTA por lotes y empuja los cambios en tiempo real por WebSocket.',
        challenges:
          'Trabajar en 80 KB de RAM en los ESP8266 obligó a prescindir por completo de memoria dinámica y código bloqueante, calcular el recorrido de cada persiana solo con tiempo calibrado y mantener la respuesta instantánea de las luces conmutadas incluso ante caídas de Wi-Fi.',
        flowTitle: 'De la pulsación en la pared al plano en vivo',
        flow: [
          { name: 'Interruptor', tech: 'ESP8266 · BK7231N', body: 'Firmware C++17 para pulsadores, relés, escenas y OTA.' },
          { name: 'Broker', tech: 'MQTT · 2 bytes', body: 'Mosquitto local transporta tramas binarias compactas.' },
          { name: 'API', tech: 'FastAPI · SQLite', body: 'Decodifica tramas, guarda estado y reconcilia ajustes.' },
          { name: 'Panel', tech: 'Vue · WebSocket', body: 'Plano en vivo en el navegador y la app de TPCloud.' },
        ],
      },
      hackudc26: {
        name: 'HackUDC 2026',
        discipline: 'Otros proyectos · Reto Inditex',
        kind: 'Búsqueda visual de moda',
        role: 'En equipo, en un fin de semana',
        status: 'Hecho en HackUDC 2026',
        year: '2026',
        platforms: 'Python · Web',
        line: 'Subes la foto de un conjunto y encuentra las prendas del catálogo.',
        body: 'Reto de Inditex hecho en equipo en un fin de semana: subes la foto de un conjunto y busca prendas parecidas en el catálogo con CLIP ajustado y FAISS, entrenado sin GPU local.',
        stack: ['Python', 'PyTorch', 'CLIP', 'FAISS', 'FastAPI'],
        detailLinks: [
          { label: 'GitHub', href: 'https://github.com/mtaibo/hackUDC26_reto_inditex', primary: true },
        ],
        overview: [
          'Inditex dio miles de fotos de conjuntos completos junto con su catálogo de productos. El objetivo era identificar qué prendas aparecen en una foto cualquiera a partir solo de la imagen. Construimos el sistema completo en equipo durante un fin de semana.',
        ],
        features: [
          'OpenCLIP ViT-B/32 ajustado con pares de look y producto mediante pérdida contrastiva',
          'Índice FAISS de producto interno con búsqueda en milisegundos sobre el catálogo',
          'Backend en FastAPI con subida por archivo o URL',
          'Interfaz web con arrastrar y soltar y puntuación de similitud visual',
          'Empaquetado con Docker Compose',
        ],
        architecture:
          'Cada producto del catálogo se codifica una vez con el encoder ajustado y se indexa en FAISS. En cada búsqueda la imagen pasa por el mismo encoder y FAISS devuelve los productos más cercanos con su foto y puntuación.',
        challenges:
          'No teníamos GPU local, así que todo el ajuste se entrenó en CPU en Google Colab. Para encajarlo en el fin de semana del hackathon congelamos la base del modelo y descongelamos solo los cuatro últimos bloques del encoder visual.',
        flowTitle: 'De una foto a los productos más parecidos',
        flow: [
          { name: 'Foto', tech: 'Archivo o URL', body: 'Una foto de conjunto subida desde la web.' },
          { name: 'Encoder', tech: 'OpenCLIP ViT-B/32', body: 'Ajustado sobre pares de look y producto.' },
          { name: 'Índice', tech: 'FAISS', body: 'Catálogo indexado una vez, buscado en milisegundos.' },
          { name: 'Resultados', tech: 'FastAPI · Web', body: 'Productos ordenados por similitud visual.' },
        ],
      },
      dotfiles: {
        name: 'Dotfiles',
        discipline: 'Otros proyectos · Entornos reproducibles',
        kind: 'Un flake de Nix para tres máquinas',
        role: 'En solitario',
        status: 'En mi MacBook, sobremesa y Pi',
        year: '2026',
        platforms: 'macOS · NixOS · Raspberry Pi OS',
        line: 'Cada máquina se reconstruye desde un repositorio.',
        body: 'Un único flake de Nix que mantiene sincronizados mi MacBook, mi sobremesa con NixOS e Hyprland y la Raspberry Pi con la misma shell, editores y herramientas.',
        stack: ['Nix', 'NixOS', 'nix-darwin', 'Home Manager'],
        detailLinks: [
          { label: 'GitHub', href: 'https://github.com/mtaibo/dotfiles', primary: true },
        ],
        overview: [
          'Antes configuraba cada máquina a mano y ninguna acababa igual que otra. Ahora todo el entorno está definido como código en un único flake de Nix: un comando deja listos mi MacBook, mi sobremesa con NixOS o la Raspberry Pi desde cero.',
        ],
        features: [
          'Un solo flake con configuraciones de nix-darwin, NixOS y Home Manager',
          'Módulos compartidos para Zsh, Starship, Kitty, Neovim y herramientas de desarrollo',
          'Escritorio completo con Hyprland y NVIDIA declarado en NixOS',
          'Arranque en una línea para dejar lista una Raspberry Pi recién instalada',
          'Un comando único para reconstruir y actualizar la máquina actual',
        ],
        architecture:
          'flake.nix declara una salida por máquina. Cada host importa solo lo que necesita: el MacBook y el sobremesa comparten todo el entorno de trabajo, mientras que la Raspberry Pi carga únicamente la shell y Neovim.',
        challenges:
          'Mantener una única fuente de verdad entre macOS, NixOS y Raspberry Pi OS sin llenar la configuración de casos especiales requirió varias reescrituras hasta dar con una estructura modular limpia.',
        flowTitle: 'Un flake, tres máquinas',
        flow: [
          { name: 'flake.nix', tech: 'Flake de Nix', body: 'Declara módulos compartidos y salidas por host.' },
          { name: 'MacBook', tech: 'nix-darwin', body: 'Entorno completo compartido y ajustes de macOS.' },
          { name: 'Sobremesa', tech: 'NixOS · Hyprland', body: 'Todo lo anterior más escritorio Wayland y NVIDIA.' },
          { name: 'Raspberry Pi', tech: 'Home Manager', body: 'Configuración ligera de shell y Neovim.' },
        ],
      },
    },
    other: [
      {
        name: 'HackUDC 2026',
        body: 'Reto de Inditex hecho en equipo en un fin de semana: subes la foto de un conjunto y busca prendas parecidas en el catálogo con CLIP ajustado y FAISS, entrenado sin GPU local.',
        meta: 'Python · PyTorch · CLIP · FAISS',
        href: '/hackudc26',
      },
      {
        name: 'Dotfiles',
        body: 'Un único flake de Nix que mantiene sincronizados mi MacBook, mi sobremesa con NixOS e Hyprland y la Raspberry Pi con la misma shell, editores y herramientas.',
        meta: 'Nix · NixOS · nix-darwin',
        href: '/dotfiles',
      },
    ],
    caseLabels: {
      back: 'Proyectos',
      overview: 'Resumen',
      does: 'Qué hace',
      built: 'Cómo está hecho',
      hard: 'Lo difícil',
      modules: 'Módulos',
      gallery: 'En imágenes',
      previous: 'Anterior',
      next: 'Siguiente',
      all: 'Todos los proyectos',
      kind: 'Qué es',
      role: 'Papel',
      status: 'Estado',
      platforms: 'Funciona en',
      stack: 'Tecnología',
      source: 'GitHub',
      demo: 'Interfaz real, contenido de demostración',
      store: 'Capturas del App Store',
      readMore: 'Ver más',
      desktop: 'Ordenador',
      mobile: 'Móvil',
      dragHint: 'Arrastra o desliza para ver más',
      prevSlide: 'Imagen anterior',
      nextSlide: 'Siguiente imagen',
    },
    story: {
      crumbBack: 'Sobre mí',
      heading: 'Mi historia',
      subheading: 'Cómo empecé a programar y qué he ido construyendo desde entonces.',
      chaptersLabel: 'Capítulos',
      readMore: 'Ver más',
      seeWork: 'Ver proyectos',
      endLine: 'Todo lo que construyo está en GitHub y lo uso a diario.',
      entries: [
        ...content.es.story.entries.map((e) =>
          e.title === 'TPHome'
            ? {
                ...e,
                body: 'Empecé Ingeniería Informática en la Universidade da Coruña y, en paralelo, construí TPHome desde cero: firmware en C++17, MQTT binario, backend en FastAPI y plano en vivo. Hoy mueve las persianas y las luces de mi casa.',
              }
            : e,
        ),
        {
          era: 'Otoño de 2026',
          title: 'Grade',
          body: 'En octubre de 2026 empecé Grade, una app nativa en SwiftUI para iPhone, Mac y Apple Watch que modela guías docentes reales como un árbol y te dice qué necesitas en el final. La publiqué en el App Store en noviembre.',
        },
      ],
    },
  },
}
