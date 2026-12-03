<template>
  <div ref="root" class="cx-root ed">
    <a class="cx-skip" href="#main">{{ c.nav.skip }}</a>

    <!-- Masthead -->
    <header class="ed-head" :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen }">
      <div class="ed-wrap ed-head-in">
        <a href="#top" class="ed-mark" @click="menuOpen = false">{{ c.name }}</a>
        <nav class="ed-nav" :aria-label="c.nav.menu">
          <ul>
            <li><a href="#work">{{ c.nav.work }}</a></li>
            <li><a href="#about">{{ c.nav.about }}</a></li>
            <li><a :href="links.cv">{{ c.nav.cv }}</a></li>
            <li><a href="#contact">{{ c.nav.contact }}</a></li>
            <li><button type="button" class="ed-lang" :aria-label="c.nav.lang" @click="toggleLang">{{ c.nav.langShort }}</button></li>
          </ul>
        </nav>
        <button
          ref="menuButton"
          type="button"
          class="ed-menu-btn"
          :aria-expanded="menuOpen"
          aria-controls="ed-menu"
          @click="toggleMenu"
        >{{ menuOpen ? c.nav.close : c.nav.menu }}</button>
      </div>
      <div id="ed-menu" class="ed-menu" :class="{ 'is-open': menuOpen }" :inert="!menuOpen || undefined" @keydown.esc="closeMenu(true)">
        <ul class="ed-wrap">
          <li><a href="#work" @click="closeMenu()">{{ c.nav.work }}</a></li>
          <li><a href="#about" @click="closeMenu()">{{ c.nav.about }}</a></li>
          <li><a :href="links.cv" @click="closeMenu()">{{ c.nav.cv }}</a></li>
          <li><a href="#contact" @click="closeMenu()">{{ c.nav.contact }}</a></li>
          <li class="ed-menu-lang"><button type="button" @click="toggleLang">{{ c.nav.lang }}</button></li>
        </ul>
      </div>
    </header>

    <main id="main">
      <!-- Hero -->
      <section id="top" class="ed-hero ed-wrap" aria-labelledby="ed-title">
        <div class="ed-hero-text">
          <p class="ed-context" data-reveal>{{ c.role }}, {{ c.place }}</p>
          <h1 id="ed-title" class="ed-h1" data-reveal style="--cx-delay: 0.05s">
            <template v-for="(part, i) in c.statementParts" :key="i"><em v-if="i % 2 === 1">{{ part }}</em><template v-else>{{ part }}</template></template>
          </h1>
          <p class="ed-lede" data-reveal style="--cx-delay: 0.12s">{{ c.intro }}</p>

          <nav class="ed-toc" :aria-label="l.selected" data-reveal style="--cx-delay: 0.18s">
            <p class="ed-toc-title">{{ l.selected }}</p>
            <ol>
              <li v-for="(id, i) in projectOrder" :key="id">
                <a :href="`#${id}`">
                  <span class="ed-toc-n">0{{ i + 1 }}</span>
                  <span class="ed-toc-name">{{ p[id].name }}</span>
                  <span class="ed-toc-line">{{ c.disciplines[p[id].discipline].name }}</span>
                </a>
              </li>
            </ol>
          </nav>
        </div>

        <div class="ed-plate" aria-hidden="false">
          <figure class="ed-frag ed-frag-a" data-reveal style="--cx-delay: 0.1s">
            <img :src="m.grade.pass.src" :width="m.grade.pass.w" :height="m.grade.pass.h" :alt="altGrade" fetchpriority="high" class="ed-phone" />
            <figcaption><span>Fig. 1</span> Grade — {{ p.grade.screens[0].label }}</figcaption>
          </figure>
          <figure class="ed-frag ed-frag-b" data-reveal style="--cx-delay: 0.2s">
            <img :src="m.tpcloud.listLight.src" :width="m.tpcloud.listLight.w" :height="m.tpcloud.listLight.h" :alt="altTpcloud" />
            <figcaption><span>Fig. 2</span> TPCloud — Files</figcaption>
          </figure>
          <figure class="ed-frag ed-frag-c" data-reveal style="--cx-delay: 0.3s">
            <img :src="m.tphome.planLight.src" :width="m.tphome.planLight.w" :height="m.tphome.planLight.h" :alt="altTphome" />
            <figcaption><span>Fig. 3</span> TPHome — {{ lang === 'es' ? 'plano' : 'floor plan' }}</figcaption>
          </figure>
        </div>
      </section>

      <!-- Selected work -->
      <section id="work" class="ed-work" aria-labelledby="ed-work-title">
        <div class="ed-wrap ed-section-head">
          <h2 id="ed-work-title">{{ l.selected }}</h2>
          <span class="ed-count">03</span>
        </div>

        <!-- 01 Grade: the one dark spread, because the app itself is dark -->
        <article id="grade" class="ed-piece ed-piece-dark" data-anchor aria-labelledby="ed-grade">
          <div class="ed-wrap ed-piece-grid ed-piece-grade">
            <div class="ed-piece-text" data-reveal>
              <p class="ed-piece-n">01 <span>{{ c.disciplines.product.name }}</span></p>
              <h3 id="ed-grade" class="ed-piece-title">
                <img :src="m.grade.icon.src" width="56" height="56" alt="" class="ed-app-icon" loading="lazy" />
                Grade
              </h3>
              <p class="ed-stand">{{ p.grade.line }}</p>
              <p class="ed-body">{{ p.grade.body }}</p>
              <dl class="ed-meta">
                <div><dt>{{ l.role }}</dt><dd>{{ p.grade.role }}</dd></div>
                <div><dt>{{ l.platforms }}</dt><dd>{{ p.grade.platforms.join(', ') }}</dd></div>
                <div><dt>{{ l.status }}</dt><dd>{{ p.grade.status }} · {{ p.grade.version }}</dd></div>
                <div><dt>{{ l.stack }}</dt><dd class="ed-mono">{{ p.grade.stack.join(' · ') }}</dd></div>
              </dl>
              <ul class="ed-links">
                <li v-for="link in p.grade.links" :key="link.href">
                  <a :href="link.href" :class="{ 'is-primary': link.primary }" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
                </li>
              </ul>
            </div>
            <div class="ed-phones" role="list" :aria-label="l.store">
              <figure v-for="(s, i) in gradeShots" :key="s.key" class="ed-phone-fig" role="listitem" data-reveal :style="{ '--cx-delay': `${0.08 * i}s` }">
                <img :src="m.grade[s.key].src" :width="m.grade[s.key].w" :height="m.grade[s.key].h" :alt="`Grade — ${s.label}: ${s.caption}`" loading="lazy" decoding="async" class="ed-phone" />
                <figcaption><span>{{ s.label }}</span>{{ s.caption }}</figcaption>
              </figure>
            </div>
          </div>
        </article>

        <!-- 02 TPCloud -->
        <article id="tpcloud" class="ed-piece" data-anchor aria-labelledby="ed-tpcloud">
          <div class="ed-wrap ed-piece-grid ed-piece-tpcloud">
            <figure class="ed-window" data-reveal>
              <img :src="m.tpcloud.filesLight.src" :width="m.tpcloud.filesLight.w" :height="m.tpcloud.filesLight.h" :alt="altTpcloud" loading="lazy" decoding="async" />
              <figcaption><span>Fig. 4</span> TPCloud — Files, {{ lang === 'es' ? 'en el navegador' : 'in the browser' }}. {{ l.demo }}.</figcaption>
            </figure>
            <div class="ed-piece-text" data-reveal style="--cx-delay: 0.08s">
              <p class="ed-piece-n">02 <span>{{ c.disciplines.systems.name }}</span></p>
              <h3 id="ed-tpcloud" class="ed-piece-title">TPCloud</h3>
              <p class="ed-stand">{{ p.tpcloud.line }}</p>
              <p class="ed-body">{{ p.tpcloud.body }}</p>
              <dl class="ed-meta">
                <div><dt>{{ l.role }}</dt><dd>{{ p.tpcloud.role }}</dd></div>
                <div><dt>{{ l.status }}</dt><dd>{{ p.tpcloud.status }}</dd></div>
                <div><dt>{{ l.stack }}</dt><dd class="ed-mono">{{ p.tpcloud.stack.join(' · ') }}</dd></div>
              </dl>
              <ul class="ed-links">
                <li v-for="link in p.tpcloud.links" :key="link.href">
                  <router-link v-if="link.internal" :to="link.href" :class="{ 'is-primary': link.primary }">{{ link.label }}</router-link>
                  <a v-else :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
                </li>
              </ul>
            </div>
          </div>
          <div class="ed-wrap">
            <blockquote class="ed-pull" data-reveal>
              <p>
                <span class="ed-pull-num">{{ p.tpcloud.latency.home.split(' ')[0] }}<small>ms</small></span>
                <span class="ed-pull-vs">{{ lang === 'es' ? 'frente a' : 'against' }}</span>
                <span class="ed-pull-num is-muted">{{ p.tpcloud.latency.away.split(' ')[0] }}<small>ms</small></span>
              </p>
              <footer>{{ p.tpcloud.latency.note }}</footer>
            </blockquote>
          </div>
        </article>

        <!-- 03 TPHome -->
        <article id="tphome" class="ed-piece ed-piece-band" data-anchor aria-labelledby="ed-tphome">
          <div class="ed-wrap ed-piece-grid ed-piece-tphome">
            <div class="ed-piece-text" data-reveal>
              <p class="ed-piece-n">03 <span>{{ c.disciplines.integration.name }}</span></p>
              <h3 id="ed-tphome" class="ed-piece-title">TPHome</h3>
              <p class="ed-stand">{{ p.tphome.line }}</p>
              <p class="ed-body">{{ p.tphome.body }}</p>
              <dl class="ed-meta">
                <div><dt>{{ l.role }}</dt><dd>{{ p.tphome.role }}</dd></div>
                <div><dt>{{ l.status }}</dt><dd>{{ p.tphome.status }}</dd></div>
                <div><dt>{{ l.stack }}</dt><dd class="ed-mono">{{ p.tphome.stack.join(' · ') }}</dd></div>
              </dl>
              <ul class="ed-links">
                <li v-for="link in p.tphome.links" :key="link.href">
                  <router-link v-if="link.internal" :to="link.href" :class="{ 'is-primary': link.primary }">{{ link.label }}</router-link>
                  <a v-else :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
                </li>
              </ul>
            </div>
            <figure class="ed-plan" data-reveal style="--cx-delay: 0.08s">
              <img :src="m.tphome.planDark.src" :width="m.tphome.planDark.w" :height="m.tphome.planDark.h" :alt="altTphome" loading="lazy" decoding="async" />
              <figcaption><span>Fig. 5</span> TPHome — {{ lang === 'es' ? 'el panel con el plano de casa' : "the panel's floor plan of the house" }}. {{ l.demo }}.</figcaption>
            </figure>
          </div>
          <div class="ed-wrap">
            <ol class="ed-layers" :aria-label="lang === 'es' ? 'Cómo se conectan las partes' : 'How the parts connect'" data-reveal>
              <li v-for="(layer, i) in p.tphome.layers" :key="layer.name">
                <span class="ed-layer-n">{{ String.fromCharCode(97 + i) }}</span>
                <strong>{{ layer.name }}</strong>
                <span class="ed-mono">{{ layer.tech }}</span>
                <span class="ed-layer-body">{{ layer.body }}</span>
              </li>
            </ol>
          </div>
        </article>
      </section>

      <!-- Other work -->
      <section class="ed-other ed-wrap" aria-labelledby="ed-other-title">
        <div class="ed-section-head ed-section-head-flush">
          <h2 id="ed-other-title">{{ l.other }}</h2>
        </div>
        <ul class="ed-other-list">
          <li v-for="item in c.other" :key="item.href" data-reveal>
            <router-link :to="item.href">
              <span class="ed-other-name">{{ item.name }}</span>
              <span class="ed-other-body">{{ item.body }}</span>
              <span class="ed-other-meta ed-mono">{{ item.meta }}</span>
            </router-link>
          </li>
        </ul>
      </section>

      <!-- About -->
      <section id="about" class="ed-about ed-wrap" aria-labelledby="ed-about-title">
        <h2 id="ed-about-title" class="cx-sr">{{ l.about }}</h2>
        <p class="ed-about-head" data-reveal>{{ c.about.heading }}</p>
        <div class="ed-about-body" data-reveal style="--cx-delay: 0.08s">
          <p v-for="(para, i) in c.about.body" :key="i">{{ para }}</p>
          <ul class="ed-dims">
            <li v-for="(d, key) in c.disciplines" :key="key">
              <strong>{{ d.name }}</strong>
              <span>{{ d.body }}</span>
              <a :href="`#${d.proof}`">{{ p[d.proof].name }}</a>
            </li>
          </ul>
        </div>
      </section>
    </main>

    <!-- Contact -->
    <footer id="contact" class="ed-foot">
      <div class="ed-wrap">
        <p class="ed-foot-label">{{ l.contact }}</p>
        <a :href="links.mailto" class="ed-foot-mail">{{ links.email }}</a>
        <p class="ed-foot-looking">{{ c.looking }}</p>
        <div class="ed-foot-grid">
          <ul class="ed-foot-links">
            <li><a :href="links.github" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a :href="links.cv">{{ c.nav.cv }}</a></li>
          </ul>
          <p class="ed-foot-place">{{ l.location }}<br />© 2026 Miguel Taibo</p>
        </div>
        <ConceptSwitch class="ed-switch" current="editorial" :label="`${l.prototype} · ${l.compare}`" :all="l.allConcepts" />
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { links, media as m, projectOrder } from '../data.js'
import { useConcept } from '../useConcept.js'
import ConceptSwitch from '../ConceptSwitch.vue'

const root = ref(null)
const { c, lang, toggleLang } = useConcept({
  root,
  background: '#f2efe7',
  fonts: ['https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&display=swap'],
})
const p = computed(() => c.value.projects)
const l = computed(() => c.value.labels)
const gradeShots = computed(() => p.value.grade.screens.filter((s) => s.key !== 'grades'))

const altGrade = computed(() => (lang.value === 'es'
  ? 'Grade en un iPhone: la nota asegurada y lo que falta para aprobar Paradigmas de Programación'
  : 'Grade on an iPhone: the grade secured and what is still needed to pass a subject'))
const altTpcloud = computed(() => (lang.value === 'es'
  ? 'El explorador de archivos web de TPCloud con carpetas y documentos'
  : "TPCloud's web file browser with folders and documents"))
const altTphome = computed(() => (lang.value === 'es'
  ? 'El plano de la casa en el panel de TPHome, con luces y persianas'
  : "The house's floor plan in TPHome's panel, with lights and blinds"))

// Masthead: a hairline appears once the page moves.
const scrolled = ref(false)
let raf = 0
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => { scrolled.value = scrollY > 8; raf = 0 })
}

// Mobile menu
const menuOpen = ref(false)
const menuButton = ref(null)
function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) nextTick(() => document.querySelector('#ed-menu a')?.focus())
}
function closeMenu(returnFocus = false) {
  menuOpen.value = false
  if (returnFocus) menuButton.value?.focus()
}

onMounted(() => { addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
</script>

<style scoped>
.ed {
  --paper: #f2efe7;
  --paper-2: #e8e3d7;
  --ink: #161512;
  --ink-2: #45423b;
  --muted: #605c53;
  --rule: #d3ccbd;
  --accent: #a83a1c;
  --graphite: #171614;
  --graphite-2: #262420;
  --on-dark: #ede9df;
  --on-dark-2: #a6a196;
  --cx-focus: var(--accent);
  --cx-header: 72px;
  --sans: 'Instrument Sans', 'Inter', system-ui, sans-serif;
  --serif: 'Instrument Serif', 'Iowan Old Style', Georgia, serif;
  --mono: 'JetBrains Mono', ui-monospace, monospace;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 17px;
  line-height: 1.55;
}
.ed ::selection {
  background: var(--accent);
  color: var(--paper);
}

.ed-wrap {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 56px);
}
.ed-mono {
  font-family: var(--mono);
  font-size: 0.78em;
  letter-spacing: -0.01em;
}

/* Links: an underline that is always there and darkens on hover. */
:where(.ed) a {
  color: inherit;
  text-decoration: none;
}
.ed-links a,
.ed-dims a,
.ed-foot-links a,
.ed-nav a {
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 0% 1px;
  transition: background-size 0.35s ease, color 0.2s ease;
  padding-bottom: 2px;
}
.ed-links a:hover,
.ed-dims a:hover,
.ed-foot-links a:hover,
.ed-nav a:hover {
  background-size: 100% 1px;
}

/* ───────── Masthead ───────── */
.ed-head {
  position: sticky;
  top: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--paper) 92%, transparent);
  -webkit-backdrop-filter: saturate(1.2) blur(10px);
  backdrop-filter: saturate(1.2) blur(10px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s ease;
}
.ed-head.is-scrolled,
.ed-head.is-open {
  border-bottom-color: var(--rule);
}
.ed-head-in {
  display: flex;
  align-items: center;
  gap: 24px;
  height: var(--cx-header);
}
.ed-mark {
  font-weight: 600;
  font-size: 18px;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.ed-nav {
  margin-left: auto;
}
.ed-nav ul {
  display: flex;
  align-items: center;
  gap: 28px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 15px;
}
.ed-lang,
.ed-menu-btn {
  font: inherit;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--ink);
  background: none;
  border: 1px solid var(--rule);
  border-radius: 999px;
  padding: 6px 10px;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.ed-lang:hover,
.ed-menu-btn:hover {
  border-color: var(--ink);
}
.ed-menu-btn {
  display: none;
  margin-left: auto;
  font-family: var(--sans);
  font-size: 15px;
  padding: 8px 14px;
}
.ed-menu {
  display: none;
}

/* ───────── Hero ───────── */
.ed-hero {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  padding-top: clamp(40px, 7vw, 104px);
  padding-bottom: clamp(56px, 8vw, 120px);
  align-items: start;
}
.ed-hero-text {
  grid-column: 1 / span 7;
}
.ed-context {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--muted);
  margin: 0 0 28px;
}
.ed-h1 {
  font-size: clamp(42px, 6.4vw, 96px);
  line-height: 0.98;
  letter-spacing: -0.035em;
  font-weight: 600;
  margin: 0;
  max-width: 11.5ch;
  text-wrap: balance;
}
.ed-h1 em {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.01em;
  color: var(--accent);
}
.ed-lede {
  font-size: clamp(18px, 1.5vw, 21px);
  line-height: 1.5;
  color: var(--ink-2);
  max-width: 34em;
  margin: 32px 0 0;
}
.ed-toc {
  margin-top: clamp(40px, 5vw, 64px);
  max-width: 560px;
}
.ed-toc-title {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  margin: 0 0 10px;
}
.ed-toc ol {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--ink);
}
.ed-toc a {
  display: grid;
  grid-template-columns: 40px 1fr auto;
  align-items: baseline;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--rule);
  transition: padding 0.3s ease, color 0.2s ease;
}
.ed-toc a:hover {
  padding-left: 8px;
  color: var(--accent);
}
.ed-toc-n {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}
.ed-toc-name {
  font-weight: 600;
  font-size: 19px;
  letter-spacing: -0.01em;
}
.ed-toc-line {
  font-size: 14px;
  color: var(--muted);
  text-align: right;
}

/* The plate: three real fragments laid out like a spread's picture column. */
.ed-plate {
  grid-column: 8 / span 5;
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  margin-top: 8px;
}
.ed-frag {
  margin: 0;
}
.ed-frag img {
  width: 100%;
  border: 1px solid var(--rule);
  background: #fff;
}
.ed-frag-b {
  grid-column: 4 / -1;
  grid-row: 1;
}
.ed-frag-b figcaption {
  text-align: right;
}
.ed-frag-a {
  grid-column: 1 / span 6;
  grid-row: 1 / span 2;
  margin-top: 34%;
  position: relative;
  z-index: 2;
}
.ed-frag-c {
  grid-column: 7 / -1;
  grid-row: 2;
  margin-top: 28px;
  margin-left: 12%;
}
.ed-frag-a img,
.ed-phone {
  border: 0 !important;
  background: none !important;
  border-radius: 12.5% / 5.95%;
  box-shadow: 0 30px 60px -30px rgb(22 21 18 / 0.45);
}
.ed-frag-c img {
  border-radius: 2px;
}
figcaption {
  font-family: var(--mono);
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--muted);
  margin-top: 10px;
}
figcaption span {
  color: var(--ink);
  margin-right: 6px;
}

/* ───────── Work ───────── */
.ed-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-top: 1px solid var(--ink);
  padding-top: 14px;
  padding-bottom: clamp(32px, 4vw, 56px);
}
.ed-section-head h2 {
  font-size: 15px;
  font-weight: 500;
  margin: 0;
  letter-spacing: 0;
}
.ed-count {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}
/* The rule sits inside the wrap, so it aligns with the text and not the viewport edge. */
.ed-work > .ed-section-head {
  border-top: 0;
  position: relative;
}
.ed-work > .ed-section-head::before {
  content: '';
  position: absolute;
  top: 0;
  left: clamp(16px, 4vw, 56px);
  right: clamp(16px, 4vw, 56px);
  border-top: 1px solid var(--ink);
}

.ed-piece {
  padding: clamp(56px, 8vw, 120px) 0;
}
.ed-piece-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  row-gap: 40px;
  align-items: start;
}
.ed-piece-n {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  margin: 0 0 18px;
  display: flex;
  gap: 14px;
}
.ed-piece-n span {
  color: inherit;
}
.ed-piece-title {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: clamp(44px, 5.6vw, 84px);
  line-height: 0.95;
  letter-spacing: -0.04em;
  font-weight: 600;
  margin: 0;
}
.ed-app-icon {
  width: clamp(40px, 4vw, 56px);
  height: auto;
  border-radius: 22.5%;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.12);
}
.ed-stand {
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(24px, 2.3vw, 32px);
  line-height: 1.15;
  margin: 18px 0 0;
  max-width: 22ch;
}
.ed-body {
  color: var(--ink-2);
  margin: 22px 0 0;
  max-width: 36em;
}
.ed-meta {
  margin: 28px 0 0;
  border-top: 1px solid var(--rule);
  font-size: 14px;
}
.ed-meta div {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--rule);
}
.ed-meta dt {
  color: var(--muted);
}
.ed-meta dd {
  margin: 0;
}
.ed-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 24px;
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
  font-size: 15px;
}
.ed-links a {
  background-size: 100% 1px;
  color: var(--ink-2);
}
.ed-links a:hover {
  color: var(--ink);
}
.ed-links a.is-primary {
  color: var(--accent);
  font-weight: 600;
}

/* 01 · dark spread */
.ed-piece-dark {
  background: var(--graphite);
  color: var(--on-dark);
  --cx-focus: var(--on-dark);
}
.ed-piece-dark .ed-piece-n,
.ed-piece-dark .ed-meta dt,
.ed-piece-dark figcaption {
  color: var(--on-dark-2);
}
.ed-piece-dark figcaption span {
  color: var(--on-dark);
}
.ed-piece-dark .ed-body,
.ed-piece-dark .ed-links a {
  color: #cfcabf;
}
.ed-piece-dark .ed-links a:hover {
  color: var(--on-dark);
}
.ed-piece-dark .ed-links a.is-primary {
  color: #f0a58d;
}
.ed-piece-dark .ed-meta,
.ed-piece-dark .ed-meta div {
  border-color: #34312c;
}
.ed-piece-dark ::selection {
  background: var(--on-dark);
  color: var(--graphite);
}
.ed-piece-grade .ed-piece-text {
  grid-column: 1 / span 5;
}
.ed-phones {
  grid-column: 7 / span 6;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 1.6vw, 24px);
  align-items: start;
}
.ed-phone-fig {
  margin: 0;
}
.ed-phone-fig:nth-child(2) {
  margin-top: 64px;
}
.ed-phone-fig:nth-child(3) {
  margin-top: 128px;
}
.ed-phone-fig img {
  width: 100%;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.ed-phone-fig:hover img {
  transform: translateY(-6px);
}
.ed-phone-fig figcaption span {
  display: block;
  margin-bottom: 2px;
}

/* 02 · TPCloud */
.ed-piece-tpcloud .ed-window {
  grid-column: 1 / span 7;
  margin: 0;
}
.ed-window img {
  width: 100%;
  border: 1px solid var(--rule);
  border-radius: 6px;
  box-shadow: 0 40px 80px -50px rgb(22 21 18 / 0.5);
}
.ed-piece-tpcloud .ed-piece-text {
  grid-column: 9 / span 4;
}
.ed-pull {
  margin: clamp(56px, 7vw, 96px) 0 0;
  padding: 28px 0 0;
  border-top: 1px solid var(--ink);
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  align-items: end;
}
.ed-pull p {
  grid-column: 1 / span 8;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 0.25em;
  font-size: clamp(64px, 9vw, 140px);
  line-height: 0.9;
  letter-spacing: -0.05em;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.ed-pull-num small {
  font-size: 0.36em;
  letter-spacing: -0.02em;
  margin-left: 0.08em;
}
.ed-pull-vs {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  font-size: 0.32em;
  letter-spacing: 0;
  color: var(--accent);
}
.ed-pull-num.is-muted {
  color: #8a8374;
}
.ed-pull footer {
  grid-column: 9 / span 4;
  font-size: 15px;
  color: var(--ink-2);
  max-width: 28em;
}

/* 03 · TPHome */
.ed-piece-band {
  background: var(--paper-2);
}
.ed-piece-tphome .ed-piece-text {
  grid-column: 1 / span 5;
}
.ed-plan {
  grid-column: 7 / span 6;
  margin: 0;
}
.ed-plan img {
  width: 100%;
  background: #000;
  border-radius: 6px;
}
.ed-layers {
  list-style: none;
  margin: clamp(48px, 6vw, 88px) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--ink);
}
.ed-layers li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 20px 0 0;
  position: relative;
}
.ed-layers li + li {
  padding-left: 20px;
  border-left: 1px solid var(--rule);
}
.ed-layer-n {
  font-family: var(--serif);
  font-style: italic;
  font-size: 22px;
  color: var(--accent);
  line-height: 1;
  margin-bottom: 8px;
}
.ed-layers strong {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.ed-layers .ed-mono {
  color: var(--muted);
}
.ed-layer-body {
  font-size: 15px;
  color: var(--ink-2);
  margin-top: 6px;
}

/* ───────── Other work ───────── */
.ed-other {
  padding-top: clamp(72px, 9vw, 136px);
}
.ed-section-head-flush {
  padding-bottom: 8px;
}
.ed-other-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.ed-other-list a {
  display: grid;
  grid-template-columns: minmax(160px, 3fr) 6fr 3fr;
  gap: 24px;
  align-items: baseline;
  padding: 20px 0;
  border-bottom: 1px solid var(--rule);
  transition: color 0.2s ease, padding 0.3s ease;
}
.ed-other-list a:hover {
  color: var(--accent);
  padding-left: 8px;
}
.ed-other-name {
  font-weight: 600;
  font-size: 19px;
}
.ed-other-body {
  color: var(--ink-2);
  font-size: 15px;
}
.ed-other-meta {
  color: var(--muted);
  text-align: right;
}

/* ───────── About ───────── */
.ed-about {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  padding-top: clamp(80px, 10vw, 160px);
  padding-bottom: clamp(80px, 10vw, 160px);
}
.ed-about-head {
  grid-column: 1 / span 5;
  margin: 0;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(40px, 5vw, 76px);
  line-height: 1;
  letter-spacing: -0.015em;
  text-wrap: balance;
}
.ed-about-body {
  grid-column: 7 / span 6;
  font-size: 18px;
  color: var(--ink-2);
}
.ed-about-body > p {
  margin: 0 0 18px;
  max-width: 34em;
}
.ed-dims {
  list-style: none;
  margin: 36px 0 0;
  padding: 0;
  border-top: 1px solid var(--ink);
  font-size: 15px;
}
.ed-dims li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--rule);
}
.ed-dims strong {
  color: var(--ink);
  font-weight: 600;
}
.ed-dims span {
  grid-row: 2;
  color: var(--muted);
}
.ed-dims a {
  grid-row: 1 / span 2;
  align-self: center;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--accent);
  background-size: 100% 1px;
}

/* ───────── Footer ───────── */
.ed-foot {
  background: var(--graphite);
  color: var(--on-dark);
  padding: clamp(64px, 8vw, 120px) 0 40px;
  --cx-focus: var(--on-dark);
}
.ed-foot ::selection {
  background: var(--on-dark);
  color: var(--graphite);
}
.ed-foot-label {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--on-dark-2);
  margin: 0 0 18px;
}
.ed-foot-mail {
  display: inline-block;
  font-size: clamp(30px, 6.2vw, 92px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1;
  border-bottom: 1px solid #4a463f;
  padding-bottom: 8px;
  transition: border-color 0.3s ease, color 0.3s ease;
  overflow-wrap: anywhere;
}
.ed-foot-mail:hover {
  border-color: var(--on-dark);
}
.ed-foot-looking {
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(20px, 2vw, 26px);
  color: #cfcabf;
  margin: 24px 0 0;
}
.ed-foot-grid {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 24px;
  flex-wrap: wrap;
  margin-top: clamp(56px, 7vw, 96px);
  padding-top: 20px;
  border-top: 1px solid #34312c;
}
.ed-foot-links {
  display: flex;
  gap: 28px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ed-foot-place {
  margin: 0;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--on-dark-2);
  text-align: right;
}
.ed-switch {
  margin-top: 40px;
  color: var(--on-dark-2);
}

/* ───────── Responsive ───────── */
@media (max-width: 960px) {
  .ed-hero-text,
  .ed-plate {
    grid-column: 1 / -1;
  }
  .ed-plate {
    margin-top: 56px;
    max-width: 640px;
  }
  .ed-piece-grade .ed-piece-text,
  .ed-phones,
  .ed-piece-tpcloud .ed-window,
  .ed-piece-tpcloud .ed-piece-text,
  .ed-piece-tphome .ed-piece-text,
  .ed-plan,
  .ed-about-head,
  .ed-about-body {
    grid-column: 1 / -1;
  }
  .ed-about-head {
    margin-bottom: 32px;
  }
  .ed-pull p,
  .ed-pull footer {
    grid-column: 1 / -1;
  }
  .ed-pull footer {
    margin-top: 20px;
  }
  .ed-layers {
    grid-template-columns: 1fr 1fr;
    row-gap: 28px;
  }
  .ed-layers li:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
}
@media (max-width: 760px) {
  .ed {
    --cx-header: 60px;
    font-size: 16px;
  }
  .ed-nav {
    display: none;
  }
  .ed-menu-btn {
    display: inline-block;
  }
  .ed-menu {
    display: block;
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    background: var(--paper);
    border-bottom: 1px solid var(--rule);
    max-height: 0;
    overflow: hidden;
    visibility: hidden;
    transition: max-height 0.35s cubic-bezier(0.2, 0.7, 0.2, 1), visibility 0s linear 0.35s;
  }
  .ed-menu.is-open {
    max-height: 420px;
    visibility: visible;
    transition: max-height 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
  .ed-menu ul {
    list-style: none;
    margin: 0;
    padding-top: 8px;
    padding-bottom: 20px;
  }
  .ed-menu a {
    display: block;
    font-size: 30px;
    font-weight: 600;
    letter-spacing: -0.03em;
    padding: 10px 0;
    border-bottom: 1px solid var(--rule);
  }
  .ed-menu-lang button {
    margin-top: 16px;
    font: inherit;
    font-size: 15px;
    background: none;
    border: 0;
    padding: 8px 0;
    color: var(--ink-2);
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }
  .ed-context {
    margin-bottom: 20px;
  }
  .ed-lede {
    margin-top: 22px;
  }
  .ed-toc-line {
    display: none;
  }
  .ed-toc a {
    grid-template-columns: 36px 1fr;
    padding: 12px 0;
  }

  /* Phones scroll sideways instead of shrinking into unreadable columns. */
  .ed-phones {
    display: flex;
    gap: 14px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin: 0 calc(-1 * clamp(16px, 4vw, 56px));
    padding: 0 clamp(16px, 4vw, 56px) 8px;
    scrollbar-width: none;
  }
  .ed-phone-fig {
    flex: 0 0 64%;
    scroll-snap-align: center;
    margin-top: 0 !important;
  }
  .ed-meta div {
    grid-template-columns: 96px 1fr;
  }
  .ed-pull p {
    font-size: clamp(56px, 18vw, 96px);
  }
  .ed-layers {
    grid-template-columns: 1fr;
  }
  .ed-layers li,
  .ed-layers li + li {
    padding: 16px 0 0;
    border-left: 0;
  }
  .ed-layers li + li {
    border-top: 1px solid var(--rule);
  }
  .ed-other-list a {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .ed-other-meta {
    text-align: left;
  }
  .ed-foot-place {
    text-align: left;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ed-phone-fig img,
  .ed-toc a,
  .ed-other-list a,
  .ed-menu {
    transition: none !important;
  }
  .ed-phone-fig:hover img {
    transform: none;
  }
}
</style>
