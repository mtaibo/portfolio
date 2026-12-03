// Content shared by the design concepts of the Dec 2026 redesign. The Editorial one (editorial/) is the live site:
// the router serves it at /, /story and /<project>. Product (product/) and Engineering (engineering/) are kept for
// reference and not routed, so they aren't in the build; to open them again, add lazy routes for them in
// src/router/index.js with meta: { concept: true }.
// Every fact below is checked against the repos, the README files or the App Store listing; nothing is invented.
import gradeIcon from './assets/grade-icon.webp'
import gradePass from './assets/grade-pass.webp'
import gradeSubjects from './assets/grade-subjects.webp'
import gradeGrades from './assets/grade-grades.webp'
import gradeRecord from './assets/grade-record.webp'
import tpcFilesLight from './assets/tpcloud-files-light.webp'
import tpcFilesDark from './assets/tpcloud-files-dark.webp'
import tpcListLight from './assets/tpcloud-list-light.webp'
import tpcListDark from './assets/tpcloud-list-dark.webp'
import tpcPhoneLight from './assets/tpcloud-files-phone-light.webp'
import tpcPhoneDark from './assets/tpcloud-files-phone-dark.webp'
import tphMapLight from './assets/tphome-map-light.webp'
import tphMapDark from './assets/tphome-map-dark.webp'
import tphPlanLight from './assets/tphome-plan-light.webp'
import tphPlanDark from './assets/tphome-plan-dark.webp'

// Image files with their intrinsic sizes, so the layout never jumps while they load.
const phone = (src) => ({ src, w: 640, h: 1355 })
const mobile = (src) => ({ src, w: 780, h: 1688 })

export const media = {
  grade: {
    icon: { src: gradeIcon, w: 256, h: 256 },
    pass: phone(gradePass),
    subjects: phone(gradeSubjects),
    grades: phone(gradeGrades),
    record: phone(gradeRecord),
  },
  tpcloud: {
    filesLight: { src: tpcFilesLight, w: 1600, h: 869 },
    filesDark: { src: tpcFilesDark, w: 1600, h: 869 },
    listLight: { src: tpcListLight, w: 1400, h: 704 },
    listDark: { src: tpcListDark, w: 1400, h: 704 },
    phoneLight: mobile(tpcPhoneLight),
    phoneDark: mobile(tpcPhoneDark),
  },
  tphome: {
    mapLight: { src: tphMapLight, w: 1600, h: 1166 },
    mapDark: { src: tphMapDark, w: 1600, h: 1166 },
    planLight: { src: tphPlanLight, w: 1200, h: 1071 },
    planDark: { src: tphPlanDark, w: 1200, h: 1071 },
  },
}

export const links = {
  email: 'contact@migueltaibo.com',
  mailto: 'mailto:contact@migueltaibo.com',
  // Provisional one-page CV (Dec 2026), in public/cv/.
  cv: '/cv/miguel-taibo-cv-en.pdf',
  cvEs: '/cv/miguel-taibo-cv-es.pdf',
  github: 'https://github.com/mtaibo',
  linkedin: 'https://www.linkedin.com/in/migueltaibo/',
  appStore: 'https://apps.apple.com/es/app/grade/id6829423794',
  gradeSite: 'https://grade.migueltaibo.com',
  gradeRepo: 'https://github.com/mtaibo/grade',
  tpcloudSite: 'https://tpcloud.migueltaibo.com',
  tpcloudRepo: 'https://github.com/mtaibo/tpcloud',
  tphomeRepo: 'https://github.com/mtaibo/tphome',
}

export const concepts = [
  { id: 'editorial', n: '01', path: '/concepts/editorial', name: 'Editorial', en: 'Fieldnotes: typography, rhythm and a curated selection.', es: 'Fieldnotes: tipografía, ritmo y una selección cuidada.' },
  { id: 'product', n: '02', path: '/concepts/product', name: 'Product', en: 'Showcase: each project presented as a real product.', es: 'Showcase: cada proyecto presentado como un producto real.' },
  { id: 'engineering', n: '03', path: '/concepts/engineering', name: 'Engineering', en: 'Index: structure, metadata and how the work connects.', es: 'Index: estructura, metadatos y cómo se conecta el trabajo.' },
]

const en = {
  nav: { work: 'Work', about: 'About', cv: 'CV', contact: 'Contact', menu: 'Menu', close: 'Close', lang: 'Leer en español', langShort: 'ES', skip: 'Skip to content', toDark: 'Switch to dark theme', toLight: 'Switch to light theme', github: 'GitHub profile', elsewhere: 'Find me on' },
  name: 'Miguel Taibo',
  role: 'Software Engineering student',
  place: 'UDC · A Coruña',
  statement: 'I build products and the systems behind them.',
  statementParts: ['I build ', 'products', ' and the ', 'systems', ' behind them.'],
  intro: "I'm in my second year of Software Engineering at UDC, in A Coruña. I've shipped a native app to the App Store, I run my own cloud, and I wrote the firmware for the switches in my house.",
  looking: 'Looking for a job or an internship.',
  disciplines: {
    product: { name: 'Product Engineering', short: 'Product', proof: 'grade', body: 'Turning an idea into something people use: a finished interface, careful details, and the release itself.' },
    systems: { name: 'Systems & Infrastructure', short: 'Systems', proof: 'tpcloud', body: 'Backend, sign-in, storage, networking and deployment: the parts nobody sees, built to keep working.' },
    integration: { name: 'Software & Hardware Integration', short: 'Integration', proof: 'tphome', body: 'Firmware, protocols, a backend and an app that have to agree with each other, from a switch to a screen.' },
  },
  projects: {
    grade: {
      name: 'Grade',
      discipline: 'product',
      kind: 'Native app for iPhone, Mac and Apple Watch',
      status: 'On the App Store',
      version: 'v1.1',
      year: '2026',
      role: 'Solo: design, engine, apps and release',
      line: 'What do you need on the final?',
      summary: 'An app that knows how each subject grades you and tells you what you need on the final.',
      body: "University grading doesn't fit a generic planner: minimums you need to average in, parts that cap your grade, ordinary and extraordinary sittings. Grade models each subject's grading rules as a tree and answers one question for every subject. I modelled nine real subjects first and released it in November 2026.",
      facts: ['Free on the App Store', 'iCloud sync between iPhone and Mac', 'Apple Watch app to add grades', 'No accounts, ads or tracking'],
      stack: ['Swift', 'SwiftUI', 'CloudKit', 'Swift Testing'],
      platforms: ['iOS', 'macOS', 'watchOS'],
      links: [
        { label: 'View on the App Store', href: links.appStore, primary: true },
        { label: 'Read the case study', href: '/grade', internal: true },
        { label: 'Website', href: links.gradeSite },
        { label: 'Source', href: links.gradeRepo },
      ],
      screens: [
        { key: 'pass', label: 'To pass', caption: 'Your grade so far and what you still need, part by part.' },
        { key: 'subjects', label: 'Subjects', caption: 'Every subject at a glance, by year and term.' },
        { key: 'grades', label: 'Grades', caption: 'Type a grade and everything recalculates: points, percent or letters.' },
        { key: 'record', label: 'Record', caption: 'Your average and credits, kept up to date year by year.' },
      ],
    },
    tpcloud: {
      name: 'TPCloud',
      discipline: 'systems',
      kind: 'Personal cloud, installed from one file',
      status: 'Open source, in active development',
      version: 'v0.7',
      year: '2026',
      role: 'Solo: architecture, services, web and native apps',
      line: 'Your own cloud in one file.',
      summary: 'Single sign-on, files, photo backup and native apps, at home and from anywhere. Anyone can install it from one file; mine runs on a Raspberry Pi 5.',
      body: 'Every service on my server had its own login, its own port and its own way in. TPCloud puts them behind one gateway and one sign-in, each module on its own path, reachable at home, through Tailscale or at your own domain, with no open ports. It replaces Google Drive and iCloud Photos for me.',
      facts: ['One file, no Docker', 'Passkeys and 2FA', 'iPhone, Mac and Linux apps', 'No open ports'],
      stack: ['Rust', 'Python', 'FastAPI', 'Caddy', 'Vue', 'SwiftUI'],
      platforms: ['Linux server', 'Web', 'iOS', 'macOS', 'Linux'],
      latency: { home: '16 ms', away: '180 ms', note: 'About 16 ms a request at home, against about 180 ms around the internet, measured from my Mac.' },
      pathsTitle: 'One address, one sign-in, a path per module',
      pathsNote: 'Every request goes through the gateway, which asks the auth service before letting it in.',
      paths: [
        { path: '/login', name: 'Sign-in', body: 'Passkeys on the web, password and TOTP in the apps.' },
        { path: '/store', name: 'Files', body: 'Resumable uploads, share links and a PDF viewer.' },
        { path: '/photos', name: 'Photos', body: 'The gallery the iPhone backs up to in the background.' },
        { path: '/home', name: 'Home', body: "TPHome's panel, with the live floor plan." },
        { path: '/brain', name: 'Brain', body: 'My notes, read and written by AIs through MCP.' },
      ],
      modules: [
        { name: 'Gateway', body: 'Caddy routes each path and checks every request with auth.' },
        { name: 'Auth', body: 'Passkeys on the web, password and TOTP in the apps.' },
        { name: 'Store', body: 'Files, resumable uploads, share links and photo backup.' },
        { name: 'Apps', body: 'SwiftUI for iPhone and Mac, Rust for Linux, and a CLI.' },
      ],
      links: [
        { label: 'Read the case study', href: '/tpcloud', internal: true, primary: true },
        { label: 'Download', href: links.tpcloudSite },
        { label: 'Source', href: links.tpcloudRepo },
      ],
    },
    tphome: {
      name: 'TPHome',
      discipline: 'integration',
      kind: 'Home automation, from firmware to floor plan',
      status: 'Running in my house',
      version: '',
      year: '2026',
      role: 'Solo: firmware, protocol, backend and panel',
      line: 'My own firmware for the switches in my house.',
      summary: 'C++ firmware for commercial blind switches, a binary MQTT protocol, a FastAPI backend on a Raspberry Pi and a live floor plan of the house.',
      body: "Every device needed its own app and its own cloud, with no way to change how it behaved. I replaced the switches' factory firmware and built every layer above it. The chips have 80 KB of RAM, so the firmware avoids dynamic memory and tracks the blind's position from time alone.",
      facts: ['ESP8266 firmware with OTA updates', 'Binary MQTT protocol, 2-byte state', 'Live floor plan over WebSocket', 'Home tab of the TPCloud app'],
      stack: ['C++', 'MQTT', 'FastAPI', 'SQLite', 'Vue'],
      platforms: ['ESP8266', 'Raspberry Pi', 'Web', 'TPCloud app'],
      layers: [
        { name: 'Switch', tech: 'ESP8266 · C++', body: 'A press moves the blind; the first one down stops at 20 %.' },
        { name: 'Broker', tech: 'MQTT · Mosquitto', body: 'The switch publishes its state in two bytes.' },
        { name: 'API', tech: 'FastAPI · SQLite', body: 'Parses the state, stores it and pushes it on.' },
        { name: 'Panel', tech: 'Vue · WebSocket', body: 'The floor plan updates while the blind moves.' },
      ],
      links: [
        { label: 'Read the case study', href: '/tphome', internal: true, primary: true },
        { label: 'Source', href: links.tphomeRepo },
      ],
    },
  },
  // How the three relate, for the diagrams. Every edge is a real connection.
  relations: [
    { from: 'grade', to: 'tpcloud', label: 'Both ship SwiftUI apps' },
    { from: 'tpcloud', to: 'tphome', label: "TPHome's API ships inside TPCloud" },
  ],
  other: [
    { name: 'HackUDC 2026', body: 'Visual fashion search with a fine-tuned CLIP model and FAISS. Team project, one weekend.', meta: 'Python · PyTorch · FAISS', href: '/hackudc26' },
    { name: 'Dotfiles', body: 'One Nix flake that sets up my MacBook, my NixOS desktop and the Raspberry Pi.', meta: 'Nix · NixOS · nix-darwin', href: '/dotfiles' },
  ],
  approach: [
    { title: 'Understand the system', body: 'Grade started from the grading rules of nine real subjects, before a single screen existed.' },
    { title: 'Design the parts', body: "TPCloud's modules stay independent and share one sign-in through the gateway." },
    { title: 'Integrate them', body: "TPHome's switch, broker, API and panel all agree on a two-byte protocol I designed." },
    { title: 'Ship something usable', body: 'Grade went through TestFlight to the App Store; TPCloud installs from one file.' },
  ],
  about: {
    heading: 'Self-taught since I was twelve.',
    story: 'Read my story',
    body: [
      "I started with Python at twelve, then Linux, networking and the web. Today I study Software Engineering at UDC and spend the rest of my time building things I use every day.",
      'I like building every layer myself, from the interface people touch to the systems underneath, to understand how the whole thing works. Backend and systems architecture are where I am strongest.',
    ],
  },
  labels: {
    selected: 'Selected work',
    other: 'Other work',
    about: 'About',
    contact: 'Contact',
    approach: 'How I work',
    capabilities: 'What I do',
    role: 'Role',
    status: 'Status',
    stack: 'Stack',
    platforms: 'Platforms',
    year: 'Year',
    kind: 'What',
    open: 'Open',
    readMore: 'Read more',
    seeWork: 'See the work',
    getInTouch: 'Get in touch',
    demo: 'Real interface, demo content',
    store: 'App Store screenshots',
    location: 'A Coruña, Spain',
    prototype: 'Design prototype',
    compare: 'Compare',
    allConcepts: 'All concepts',
    proof: 'Shown in',
    light: 'Light',
    dark: 'Dark',
    press: 'Press the switch',
    pressAgain: 'Press again',
    index: 'Index',
    focus: 'Focus',
    author: 'Author',
    based: 'Based in',
    studying: 'Studying',
    seeking: 'Looking for',
    seekingValue: 'A job or an internship',
    email: 'Email',
  },
}

const es = {
  nav: { work: 'Trabajo', about: 'Sobre mí', cv: 'CV', contact: 'Contacto', menu: 'Menú', close: 'Cerrar', lang: 'Read in English', langShort: 'EN', skip: 'Saltar al contenido', toDark: 'Cambiar a tema oscuro', toLight: 'Cambiar a tema claro', github: 'Perfil de GitHub', elsewhere: 'También en' },
  name: 'Miguel Taibo',
  role: 'Estudiante de Ingeniería Informática',
  place: 'UDC · A Coruña',
  statement: 'Construyo productos y los sistemas que los sostienen.',
  statementParts: ['Construyo ', 'productos', ' y los ', 'sistemas', ' que los sostienen.'],
  intro: 'Estudio segundo de Ingeniería Informática en la UDC, en A Coruña. He publicado una app nativa en el App Store, tengo mi propia nube y escribí el firmware de los interruptores de mi casa.',
  looking: 'Busco trabajo o prácticas.',
  disciplines: {
    product: { name: 'Ingeniería de producto', short: 'Producto', proof: 'grade', body: 'Convertir una idea en algo que la gente usa: una interfaz terminada, los detalles cuidados y la publicación.' },
    systems: { name: 'Sistemas e infraestructura', short: 'Sistemas', proof: 'tpcloud', body: 'Backend, inicio de sesión, almacenamiento, red y despliegue: lo que no se ve, hecho para seguir funcionando.' },
    integration: { name: 'Integración software y hardware', short: 'Integración', proof: 'tphome', body: 'Firmware, protocolos, un backend y una app que tienen que entenderse, del interruptor a la pantalla.' },
  },
  projects: {
    grade: {
      name: 'Grade',
      discipline: 'product',
      kind: 'App nativa para iPhone, Mac y Apple Watch',
      status: 'En el App Store',
      version: 'v1.1',
      year: '2026',
      role: 'En solitario: diseño, motor, apps y publicación',
      line: '¿Qué necesitas en el final?',
      summary: 'Una app que sabe cómo te evalúa cada asignatura y te dice qué necesitas en el final.',
      body: 'Las notas en la universidad no caben en una agenda genérica: mínimos para hacer media, partes que limitan la nota, convocatoria ordinaria y extraordinaria. Grade modela cada guía docente como un árbol y responde a una pregunta en cada asignatura. La construí a partir de nueve guías reales y la publiqué en noviembre de 2026.',
      facts: ['Gratis en el App Store', 'Sincronización con iCloud entre iPhone y Mac', 'App para Apple Watch para poner notas', 'Sin cuentas, anuncios ni seguimiento'],
      stack: ['Swift', 'SwiftUI', 'CloudKit', 'Swift Testing'],
      platforms: ['iOS', 'macOS', 'watchOS'],
      links: [
        { label: 'Ver en el App Store', href: links.appStore, primary: true },
        { label: 'Leer el caso', href: '/grade', internal: true },
        { label: 'Web', href: links.gradeSite },
        { label: 'Código', href: links.gradeRepo },
      ],
      screens: [
        { key: 'pass', label: 'Aprobar', caption: 'Tu nota y lo que te falta en cada parte.' },
        { key: 'subjects', label: 'Asignaturas', caption: 'Tus asignaturas de un vistazo, por curso y cuatrimestre.' },
        { key: 'grades', label: 'Notas', caption: 'Pon una nota y se recalcula todo: puntos, porcentaje o letras.' },
        { key: 'record', label: 'Expediente', caption: 'Tu media y tus créditos, siempre al día.' },
      ],
    },
    tpcloud: {
      name: 'TPCloud',
      discipline: 'systems',
      kind: 'Nube personal que se instala desde un archivo',
      status: 'Código abierto, en desarrollo activo',
      version: 'v0.7',
      year: '2026',
      role: 'En solitario: arquitectura, servicios, web y apps nativas',
      line: 'Tu propia nube en un solo archivo.',
      summary: 'Login único, archivos, copia de fotos y apps nativas, en casa y desde fuera. Cualquiera puede instalarla desde un archivo; la mía corre en una Raspberry Pi 5.',
      body: 'Cada servicio de mi servidor tenía su login, su puerto y su forma de entrar. TPCloud los pone detrás de una pasarela y un único inicio de sesión, cada módulo en su ruta, accesible en casa, por Tailscale o en tu propio dominio, sin puertos abiertos. Para mí sustituye a Google Drive y a Fotos de iCloud.',
      facts: ['Un archivo, sin Docker', 'Passkeys y 2FA', 'Apps para iPhone, Mac y Linux', 'Sin puertos abiertos'],
      stack: ['Rust', 'Python', 'FastAPI', 'Caddy', 'Vue', 'SwiftUI'],
      platforms: ['Servidor Linux', 'Web', 'iOS', 'macOS', 'Linux'],
      latency: { home: '16 ms', away: '180 ms', note: 'Unos 16 ms por petición en casa, frente a unos 180 ms dando la vuelta por internet, medido desde mi Mac.' },
      pathsTitle: 'Una dirección, un inicio de sesión, una ruta por módulo',
      pathsNote: 'Cada petición pasa por la pasarela, que pregunta al servicio de autenticación antes de dejarla entrar.',
      paths: [
        { path: '/login', name: 'Inicio de sesión', body: 'Passkeys en la web, contraseña y TOTP en las apps.' },
        { path: '/store', name: 'Archivos', body: 'Subidas reanudables, enlaces para compartir y visor de PDF.' },
        { path: '/photos', name: 'Fotos', body: 'La galería a la que el iPhone hace copia en segundo plano.' },
        { path: '/home', name: 'Casa', body: 'El panel de TPHome, con el plano en vivo.' },
        { path: '/brain', name: 'Brain', body: 'Mis notas, que las IAs leen y escriben por MCP.' },
      ],
      modules: [
        { name: 'Pasarela', body: 'Caddy enruta cada ruta y valida cada petición con auth.' },
        { name: 'Auth', body: 'Passkeys en la web, contraseña y TOTP en las apps.' },
        { name: 'Store', body: 'Archivos, subidas reanudables, enlaces y copia de fotos.' },
        { name: 'Apps', body: 'SwiftUI para iPhone y Mac, Rust para Linux y un CLI.' },
      ],
      links: [
        { label: 'Leer el caso', href: '/tpcloud', internal: true, primary: true },
        { label: 'Descargar', href: links.tpcloudSite },
        { label: 'Código', href: links.tpcloudRepo },
      ],
    },
    tphome: {
      name: 'TPHome',
      discipline: 'integration',
      kind: 'Domótica, del firmware al plano',
      status: 'Funcionando en mi casa',
      version: '',
      year: '2026',
      role: 'En solitario: firmware, protocolo, backend y panel',
      line: 'Mi propio firmware para los interruptores de mi casa.',
      summary: 'Firmware en C++ para interruptores comerciales de persianas, un protocolo MQTT binario, un backend FastAPI en una Raspberry Pi y un plano de la casa en tiempo real.',
      body: 'Cada dispositivo necesitaba su app y su nube, sin forma de cambiar cómo se comportaba. Sustituí el firmware de fábrica de los interruptores y construí todas las capas por encima. Los chips tienen 80 KB de RAM, así que el firmware evita la memoria dinámica y calcula la posición de la persiana solo a partir del tiempo.',
      facts: ['Firmware ESP8266 con OTA', 'Protocolo MQTT binario, estado en 2 bytes', 'Plano en vivo por WebSocket', 'Pestaña Casa de la app de TPCloud'],
      stack: ['C++', 'MQTT', 'FastAPI', 'SQLite', 'Vue'],
      platforms: ['ESP8266', 'Raspberry Pi', 'Web', 'App de TPCloud'],
      layers: [
        { name: 'Interruptor', tech: 'ESP8266 · C++', body: 'Una pulsación mueve la persiana; la primera hacia abajo para al 20 %.' },
        { name: 'Broker', tech: 'MQTT · Mosquitto', body: 'El interruptor publica su estado en dos bytes.' },
        { name: 'API', tech: 'FastAPI · SQLite', body: 'Interpreta el estado, lo guarda y lo reenvía.' },
        { name: 'Panel', tech: 'Vue · WebSocket', body: 'El plano se actualiza mientras la persiana se mueve.' },
      ],
      links: [
        { label: 'Leer el caso', href: '/tphome', internal: true, primary: true },
        { label: 'Código', href: links.tphomeRepo },
      ],
    },
  },
  relations: [
    { from: 'grade', to: 'tpcloud', label: 'Las dos tienen apps en SwiftUI' },
    { from: 'tpcloud', to: 'tphome', label: 'La API de TPHome va dentro de TPCloud' },
  ],
  other: [
    { name: 'HackUDC 2026', body: 'Búsqueda visual de moda con un modelo CLIP ajustado y FAISS. En equipo, en un fin de semana.', meta: 'Python · PyTorch · FAISS', href: '/hackudc26' },
    { name: 'Dotfiles', body: 'Un flake de Nix que configura mi MacBook, mi escritorio NixOS y la Raspberry Pi.', meta: 'Nix · NixOS · nix-darwin', href: '/dotfiles' },
  ],
  approach: [
    { title: 'Entender el sistema', body: 'Grade empezó con nueve guías docentes reales antes de que existiera una sola pantalla.' },
    { title: 'Diseñar las piezas', body: 'Los módulos de TPCloud son independientes y comparten un único inicio de sesión a través de la pasarela.' },
    { title: 'Integrarlas', body: 'El interruptor, el broker, la API y el panel de TPHome se entienden con un protocolo de dos bytes que diseñé.' },
    { title: 'Entregar algo usable', body: 'Grade pasó por TestFlight hasta el App Store; TPCloud se instala desde un archivo.' },
  ],
  about: {
    heading: 'Autodidacta desde los doce.',
    story: 'Leer mi historia',
    body: [
      'Empecé con Python a los doce, luego Linux, redes y la web. Hoy estudio Ingeniería Informática en la UDC y dedico el resto del tiempo a construir cosas que uso a diario.',
      'Me gusta construir cada capa yo mismo, de la interfaz que se toca a los sistemas que hay debajo, para entender cómo funciona el conjunto. El backend y la arquitectura de sistemas son mi fuerte.',
    ],
  },
  labels: {
    selected: 'Trabajo seleccionado',
    other: 'Otros proyectos',
    about: 'Sobre mí',
    contact: 'Contacto',
    approach: 'Cómo trabajo',
    capabilities: 'Qué hago',
    role: 'Papel',
    status: 'Estado',
    stack: 'Tecnología',
    platforms: 'Plataformas',
    year: 'Año',
    kind: 'Qué es',
    open: 'Abrir',
    readMore: 'Ver más',
    seeWork: 'Ver el trabajo',
    getInTouch: 'Contactar',
    demo: 'Interfaz real, contenido de demostración',
    store: 'Capturas del App Store',
    location: 'A Coruña, España',
    prototype: 'Prototipo de diseño',
    compare: 'Comparar',
    allConcepts: 'Todas las propuestas',
    proof: 'Se ve en',
    light: 'Claro',
    dark: 'Oscuro',
    press: 'Pulsa el interruptor',
    pressAgain: 'Pulsa otra vez',
    index: 'Índice',
    focus: 'En detalle',
    author: 'Autor',
    based: 'Desde',
    studying: 'Estudia',
    seeking: 'Busca',
    seekingValue: 'Trabajo o prácticas',
    email: 'Correo',
  },
}

export const conceptContent = { en, es }
export const projectOrder = ['grade', 'tpcloud', 'tphome']
