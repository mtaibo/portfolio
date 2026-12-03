// Content of the Editorial case studies. TPCloud, TPHome, HackUDC and Dotfiles reuse the site's own texts
// (src/content/index.js → projectDetail); Grade's come from its README and App Store listing. Only the flows, the
// gallery captions and the short facts are new here, and every one of them restates something in those sources.
import { content } from '../../content/index.js'
import { conceptContent, links, media as m } from '../data.js'
import gradeGuide from '../assets/grade-guide.webp'
import gradeDates from '../assets/grade-dates.webp'
import gradeSimulator from '../assets/grade-simulator.webp'
import loginLight from '../assets/tpcloud-login-light.webp'
import loginDark from '../assets/tpcloud-login-dark.webp'
import tphPhoneLight from '../assets/tphome-phone-light.webp'
import tphPhoneDark from '../assets/tphome-phone-dark.webp'

export const caseOrder = ['grade', 'tpcloud', 'tphome', 'hackudc26', 'dotfiles']

const phone = (src) => ({ src, w: 640, h: 1355 })
export const caseMedia = {
  gradeGuide: phone(gradeGuide),
  gradeDates: phone(gradeDates),
  gradeSimulator: phone(gradeSimulator),
  loginLight: { src: loginLight, w: 1400, h: 802 },
  loginDark: { src: loginDark, w: 1400, h: 802 },
  tphPhoneLight: { src: tphPhoneLight, w: 780, h: 1520 },
  tphPhoneDark: { src: tphPhoneDark, w: 780, h: 1520 },
}

const labels = {
  en: {
    back: 'Selected work', overview: 'Overview', does: 'What it does', built: 'How it’s built', hard: 'What was hard',
    modules: 'Modules', gallery: 'In pictures', next: 'Next project', previous: 'Previous project', all: 'All work',
    kind: 'What', role: 'Role', status: 'Status', year: 'Year', platforms: 'Runs on', stack: 'Stack', source: 'Source',
    demo: 'Real interface, demo content', store: 'App Store screenshots',
  },
  es: {
    back: 'Trabajo seleccionado', overview: 'Resumen', does: 'Qué hace', built: 'Cómo está hecho', hard: 'Lo difícil',
    modules: 'Módulos', gallery: 'En imágenes', next: 'Siguiente proyecto', previous: 'Proyecto anterior', all: 'Todo el trabajo',
    kind: 'Qué es', role: 'Papel', status: 'Estado', year: 'Año', platforms: 'Funciona en', stack: 'Tecnología', source: 'Código',
    demo: 'Interfaz real, contenido de demostración', store: 'Capturas del App Store',
  },
}

// Grade has no project page in the site yet: its texts come from the README and the App Store listing.
const grade = {
  en: {
    overview: [
      "University grading doesn't fit a generic planner. Every subject sets its own rules: minimums you need to average in, exam parts that exempt you from the final, coursework you can't recover, ordinary and extraordinary sittings, and weights that change with another part's grade.",
      'Grade models each subject as a tree of its real evaluation and answers one question for every subject: what do I need on the final? It shows what is secured, the best you can still get and what each pending part needs.',
    ],
    features: [
      'Weighted averages, sums of points or a subject’s own formula',
      'Minimums that fail the subject, cap the grade or send it to the extraordinary sitting',
      'Grades in points, percentages or letters, as each teacher gives them',
      'Ordinary and extraordinary sittings, with what carries over',
      'A calendar with hand-ins, tests and exams',
      'A simulator to try grades without touching the real ones',
      'A record with the credit-weighted average',
      'iCloud sync between iPhone and Mac, and an Apple Watch app',
    ],
    architecture: "The engine is a Swift package with no UI: it takes a subject's tree and the grades entered so far and returns numbers — what you have, the best case, whether you can still pass, and the grade you need, found by binary search. Everything about how a grade is typed is converted in the app before it gets there. Each device keeps a local JSON file; CloudKit keeps it in the user's private iCloud, one record per subject, and the Watch gets the current study from the iPhone.",
    challenges: "Every rule comes from a real subject: weights that move continuously with another grade, minimums on one part that fail the subject regardless of the average, minimums that cap the final grade at 4.5. When a subject didn't fit, the model changed instead of forcing the subject into it, and each case is tested against hand-calculated grades.",
  },
  es: {
    overview: [
      'Las notas en la universidad no caben en una agenda genérica. Las guías docentes ponen mínimos para hacer media, partes del examen que liberan del final, prácticas que no se recuperan, convocatoria ordinaria y extraordinaria, y pesos que cambian según la nota de otra parte.',
      'Grade modela cada asignatura como un árbol con su evaluación real y responde a una pregunta en cada una: ¿qué necesito en el final? Muestra lo que ya está asegurado, lo máximo que aún se puede sacar y lo que necesita cada parte pendiente.',
    ],
    features: [
      'Media ponderada, suma de puntos o la fórmula propia de la guía',
      'Mínimos que suspenden, limitan la nota o mandan a la extraordinaria',
      'Notas en puntos, porcentaje o letras, como las da cada profesor',
      'Convocatoria ordinaria y extraordinaria, con lo que se guarda',
      'Calendario con entregas, controles y exámenes',
      'Simulador para probar notas sin tocar las reales',
      'Expediente con la media ponderada por créditos',
      'Sincronización con iCloud entre iPhone y Mac, y app para Apple Watch',
    ],
    architecture: 'El motor es un paquete Swift sin interfaz: recibe el árbol de una asignatura y las notas puestas y devuelve números — lo que llevas, el mejor caso, si aún puedes aprobar y la nota que necesitas, calculada por búsqueda binaria. Cómo se escribe cada nota se convierte en la app antes de llegar al motor. Cada dispositivo guarda un JSON local; CloudKit lo mantiene en el iCloud privado del usuario, un registro por asignatura, y el Watch recibe el curso actual desde el iPhone.',
    challenges: 'Cada regla sale de una guía docente real: pesos que varían de forma continua con otra nota, mínimos en una parte que suspenden la asignatura aunque la media apruebe, mínimos que limitan la nota final a 4,5. Cuando una guía no encajaba, cambiaba el modelo en vez de forzar la guía, y cada caso se prueba con notas calculadas a mano.',
  },
}

const extra = {
  en: {
    grade: {
      flowTitle: 'From a subject’s rules to the grade you need',
      flow: [
        { name: 'Rules', tech: 'Course guide · PDF', body: 'How the subject is graded, read and turned into rules.' },
        { name: 'Tree', tech: 'Grade · Group · Formula', body: 'The subject as weighted parts, minimums and formulas.' },
        { name: 'Engine', tech: 'Swift package', body: 'What you have, the best case and what you need.' },
        { name: 'Apps', tech: 'SwiftUI · CloudKit', body: 'iPhone, Mac and Watch, synced through private iCloud.' },
      ],
      gallery: [
        { key: 'pass', caption: 'What you need to pass, part by part.' },
        { key: 'subjects', caption: 'Every subject at a glance, by year and term.' },
        { key: 'grades', caption: 'Type a grade and everything recalculates.' },
        { key: 'guide', caption: 'Weights, minimums, formulas and each subject’s own rules.' },
        { key: 'dates', caption: 'Hand-ins, tests and exams on one calendar.' },
        { key: 'simulator', caption: 'Try grades before the exam without touching the real ones.' },
        { key: 'record', caption: 'The average and credits, term by term.' },
      ],
    },
    tpcloud: {
      flowTitle: 'One request, from the outside in',
      flow: [
        { name: 'Client', tech: 'Browser · apps · CLI', body: 'At home, through Tailscale or at your own domain.' },
        { name: 'Gateway', tech: 'Caddy', body: 'Routes each path and asks auth first.' },
        { name: 'Auth', tech: 'FastAPI', body: 'Passkeys, password and TOTP, revocable sessions.' },
        { name: 'Module', tech: '/store · /photos · /home', body: 'Each service on its own path, behind one sign-in.' },
      ],
    },
    tphome: {
      flowTitle: 'A press, through every layer',
      flow: conceptContent.en.projects.tphome.layers.map((l) => ({ name: l.name, tech: l.tech, body: l.body })),
    },
    hackudc26: {
      name: 'HackUDC 2026', kind: 'Visual fashion search · Inditex challenge', role: 'Team project, one weekend', status: 'Built at HackUDC 2026', year: '2026',
      platforms: ['Python', 'Web'], line: 'Give it a photo of an outfit and it finds the products.',
      flowTitle: 'From a photo to the closest products',
      flow: [
        { name: 'Photo', tech: 'File or URL', body: 'An editorial photo of a whole outfit.' },
        { name: 'Encoder', tech: 'OpenCLIP ViT-B/32', body: 'Fine-tuned on outfit–product pairs.' },
        { name: 'Index', tech: 'FAISS', body: 'The catalogue, embedded once, searched in milliseconds.' },
        { name: 'Results', tech: 'FastAPI · web', body: 'Products ranked by visual similarity.' },
      ],
    },
    dotfiles: {
      kind: 'One Nix flake for three machines', role: 'Solo', status: 'On my MacBook, desktop and Pi', year: '',
      platforms: ['macOS', 'NixOS', 'Raspberry Pi OS'], line: 'Every machine rebuilt from one repository.',
      flowTitle: 'One flake, three machines',
      flow: [
        { name: 'flake.nix', tech: 'Nix flake', body: 'One configuration per machine.' },
        { name: 'MacBook', tech: 'nix-darwin', body: 'The full set of shared modules.' },
        { name: 'Desktop', tech: 'NixOS · Hyprland', body: 'The full set, plus the desktop and NVIDIA.' },
        { name: 'Raspberry Pi', tech: 'Home Manager', body: 'Just the shell and Neovim.' },
      ],
    },
  },
  es: {
    grade: {
      flowTitle: 'De la guía docente a la nota que necesitas',
      flow: [
        { name: 'Guía', tech: 'Guía docente · PDF', body: 'La parte de evaluación, leída y convertida en reglas.' },
        { name: 'Árbol', tech: 'Grade · Group · Formula', body: 'La asignatura como partes con peso, mínimos y fórmulas.' },
        { name: 'Motor', tech: 'Paquete Swift', body: 'Lo que llevas, el mejor caso y lo que necesitas.' },
        { name: 'Apps', tech: 'SwiftUI · CloudKit', body: 'iPhone, Mac y Watch, sincronizados por iCloud privado.' },
      ],
      gallery: [
        { key: 'pass', caption: 'Lo que necesitas para aprobar, parte por parte.' },
        { key: 'subjects', caption: 'Tus asignaturas de un vistazo, por curso y cuatrimestre.' },
        { key: 'grades', caption: 'Pon una nota y se recalcula todo.' },
        { key: 'guide', caption: 'Pesos, mínimos, fórmulas y reglas propias de la guía.' },
        { key: 'dates', caption: 'Entregas, controles y exámenes en un calendario.' },
        { key: 'simulator', caption: 'Prueba notas antes del examen sin tocar las reales.' },
        { key: 'record', caption: 'La media y los créditos, curso a curso.' },
      ],
    },
    tpcloud: {
      flowTitle: 'Una petición, de fuera hacia dentro',
      flow: [
        { name: 'Cliente', tech: 'Navegador · apps · CLI', body: 'En casa, por Tailscale o en tu propio dominio.' },
        { name: 'Pasarela', tech: 'Caddy', body: 'Enruta cada ruta y pregunta antes a auth.' },
        { name: 'Auth', tech: 'FastAPI', body: 'Passkeys, contraseña y TOTP, sesiones revocables.' },
        { name: 'Módulo', tech: '/store · /photos · /home', body: 'Cada servicio en su ruta, tras un único login.' },
      ],
    },
    tphome: {
      flowTitle: 'Una pulsación, por todas las capas',
      flow: conceptContent.es.projects.tphome.layers.map((l) => ({ name: l.name, tech: l.tech, body: l.body })),
    },
    hackudc26: {
      name: 'HackUDC 2026', kind: 'Búsqueda visual de moda · reto Inditex', role: 'En equipo, en un fin de semana', status: 'Hecho en la HackUDC 2026', year: '2026',
      platforms: ['Python', 'Web'], line: 'Le das la foto de un look y encuentra los productos.',
      flowTitle: 'De una foto a los productos más parecidos',
      flow: [
        { name: 'Foto', tech: 'Archivo o URL', body: 'Una foto editorial de un look completo.' },
        { name: 'Codificador', tech: 'OpenCLIP ViT-B/32', body: 'Ajustado con pares de look y producto.' },
        { name: 'Índice', tech: 'FAISS', body: 'El catálogo, codificado una vez y buscado en milisegundos.' },
        { name: 'Resultados', tech: 'FastAPI · web', body: 'Productos ordenados por parecido visual.' },
      ],
    },
    dotfiles: {
      kind: 'Un flake de Nix para tres máquinas', role: 'En solitario', status: 'En mi MacBook, escritorio y Pi', year: '',
      platforms: ['macOS', 'NixOS', 'Raspberry Pi OS'], line: 'Cada máquina se reconstruye desde un repositorio.',
      flowTitle: 'Un flake, tres máquinas',
      flow: [
        { name: 'flake.nix', tech: 'Flake de Nix', body: 'Una configuración por máquina.' },
        { name: 'MacBook', tech: 'nix-darwin', body: 'Todos los módulos compartidos.' },
        { name: 'Escritorio', tech: 'NixOS · Hyprland', body: 'Todos, más el escritorio y NVIDIA.' },
        { name: 'Raspberry Pi', tech: 'Home Manager', body: 'Solo la shell y Neovim.' },
      ],
    },
  },
}

const disciplineOf = { grade: 'product', tpcloud: 'systems', tphome: 'integration' }

// Everything one case page needs, in one language.
export function getCase(id, lang) {
  const L = lang === 'es' ? 'es' : 'en'
  const site = content[L].projectDetail.projects[id]
  const item = content[L].projects.items.find((i) => i.id === id)
  const concept = conceptContent[L].projects[id]
  const x = extra[L][id]
  const base = concept ?? {}
  const disciplines = conceptContent[L].disciplines
  const isGrade = id === 'grade'
  return {
    id,
    name: base.name ?? x.name ?? site.name,
    discipline: disciplineOf[id] ? disciplines[disciplineOf[id]].name : (L === 'es' ? 'Otros proyectos' : 'Other work'),
    kind: base.kind ?? x.kind,
    role: base.role ?? x.role,
    status: base.status ?? x.status,
    version: base.version ?? '',
    year: base.year ?? x.year,
    platforms: base.platforms ?? x.platforms,
    stack: base.stack ?? site.tech,
    line: base.line ?? x.line,
    summary: base.summary ?? item?.tagline ?? site.description,
    overview: isGrade ? grade[L].overview : [site.overview],
    features: isGrade ? grade[L].features : site.features,
    architecture: isGrade ? grade[L].architecture : site.architecture,
    challenges: isGrade ? grade[L].challenges : site.challenges,
    modules: site?.modules ?? null,
    flowTitle: x.flowTitle,
    flow: x.flow,
    gallery: x.gallery ?? null,
    links: isGrade
      ? [{ label: concept.links[0].label, href: links.appStore, primary: true }, { label: concept.links[2].label, href: links.gradeSite }, { label: labels[L].source, href: links.gradeRepo }]
      : [
          ...(id === 'tpcloud' ? [{ label: concept.links[1].label, href: links.tpcloudSite, primary: true }] : []),
          { label: labels[L].source, href: site.github, primary: id !== 'tpcloud' },
        ],
  }
}

export const caseLabels = (lang) => labels[lang === 'es' ? 'es' : 'en']
export { m as media }
