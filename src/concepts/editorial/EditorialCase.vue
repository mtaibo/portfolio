<template>
  <div ref="root" class="cx-root ed" :data-theme="theme">
    <a class="cx-skip" href="#main">{{ c.nav.skip }}</a>
    <EdHeader :c="c" :theme="theme" :cv-href="cvHref" :toggle-lang="toggleLang" :toggle-theme="toggleTheme" current="work" />

    <main id="main">
      <!-- Title and facts -->
      <section class="ed-wrap ec-hero" aria-labelledby="ec-title">
        <nav class="ec-crumbs" aria-label="Breadcrumb" data-reveal>
          <router-link :to="{ path: HOME, hash: `#${anchor}` }">{{ L.back }}</router-link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ number }} {{ k.name }}</span>
        </nav>
        <div class="ec-hero-grid">
          <div class="ec-hero-text">
            <p class="ec-discipline" data-reveal><span>{{ number }}</span> {{ k.discipline }}</p>
            <h1 id="ec-title" class="ec-title" data-reveal style="--cx-delay: 0.04s">
              <img v-if="projectId === 'grade'" :src="m.grade.icon.src" width="72" height="72" alt="" class="ec-icon" />
              {{ k.name }}
            </h1>
            <p class="ec-line" data-reveal style="--cx-delay: 0.08s">{{ k.line }}</p>
            <p class="ec-summary" data-reveal style="--cx-delay: 0.12s">{{ k.summary }}</p>
          </div>
          <aside class="ec-facts" data-reveal style="--cx-delay: 0.1s">
            <dl class="ed-meta">
              <div><dt>{{ L.kind }}</dt><dd>{{ k.kind }}</dd></div>
              <div><dt>{{ L.role }}</dt><dd>{{ k.role }}</dd></div>
              <div><dt>{{ L.status }}</dt><dd>{{ k.status }}<template v-if="k.version"> · {{ k.version }}</template></dd></div>
              <div v-if="k.year"><dt>{{ L.year }}</dt><dd>{{ k.year }}</dd></div>
              <div><dt>{{ L.platforms }}</dt><dd>{{ k.platforms.join(', ') }}</dd></div>
              <div><dt>{{ L.stack }}</dt><dd class="ed-mono">{{ k.stack.join(' · ') }}</dd></div>
            </dl>
            <ul class="ed-links">
              <li v-for="link in k.links" :key="link.href">
                <a :href="link.href" :class="{ 'is-primary': link.primary }" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <!-- Lead picture: the real product where there is one, the flow where there isn't -->
      <section class="ec-lead" :class="{ 'ed-spread': projectId === 'grade' }" :aria-label="k.name">
        <div class="ed-wrap">
          <div v-if="projectId === 'grade'" class="ec-lead-phones">
            <figure v-for="(key, i) in ['pass', 'subjects', 'record']" :key="key" data-reveal :style="{ '--cx-delay': `${0.06 * i}s` }">
              <img :src="m.grade[key].src" :width="m.grade[key].w" :height="m.grade[key].h" :alt="`Grade — ${galleryCaption(key)}`" class="ed-phone" fetchpriority="high" />
            </figure>
          </div>
          <figure v-else-if="projectId === 'tpcloud'" class="ec-window" data-reveal>
            <img :src="themed(m.tpcloud.filesLight, m.tpcloud.filesDark).src" :width="m.tpcloud.filesLight.w" :height="m.tpcloud.filesLight.h" :alt="alt.tpcloud" fetchpriority="high" />
            <figcaption>TPCloud — Files. {{ L.demo }}.</figcaption>
          </figure>
          <figure v-else-if="projectId === 'tphome'" class="ec-window" data-reveal>
            <img :src="themed(m.tphome.mapLight, m.tphome.mapDark).src" :width="m.tphome.mapLight.w" :height="m.tphome.mapLight.h" :alt="alt.tphome" fetchpriority="high" />
            <figcaption>TPHome — {{ lang === 'es' ? 'el panel de la casa' : 'the house panel' }}. {{ L.demo }}.</figcaption>
          </figure>
          <figure v-else class="ec-flow-lead" data-reveal>
            <p class="ec-flow-title">{{ k.flowTitle }}</p>
            <ol class="ec-flow">
              <li v-for="(step, i) in k.flow" :key="step.name">
                <span class="ec-flow-n">{{ String.fromCharCode(97 + i) }}</span>
                <strong>{{ step.name }}</strong>
                <span class="ed-mono">{{ step.tech }}</span>
                <span class="ec-flow-body">{{ step.body }}</span>
              </li>
            </ol>
          </figure>
          <p v-if="projectId === 'grade'" class="ec-lead-caption">{{ L.store }}</p>
        </div>
      </section>

      <!-- The article -->
      <article class="ed-wrap ec-article">
        <section class="ec-sec" aria-labelledby="ec-s1">
          <h2 id="ec-s1" class="ec-sec-head"><span>01</span>{{ L.overview }}</h2>
          <div class="ec-sec-body">
            <p v-for="(para, i) in k.overview" :key="i" :class="{ 'ec-first': i === 0 }" data-reveal>{{ para }}</p>
          </div>
        </section>

        <section class="ec-sec" aria-labelledby="ec-s2">
          <h2 id="ec-s2" class="ec-sec-head"><span>02</span>{{ L.does }}</h2>
          <div class="ec-sec-body">
            <ol class="ec-features" data-reveal>
              <li v-for="(f, i) in k.features" :key="f"><span class="ec-features-n">{{ String(i + 1).padStart(2, '0') }}</span>{{ f }}</li>
            </ol>
          </div>
        </section>

        <section class="ec-sec" aria-labelledby="ec-s3">
          <h2 id="ec-s3" class="ec-sec-head"><span>03</span>{{ L.built }}</h2>
          <div class="ec-sec-body">
            <p data-reveal>{{ k.architecture }}</p>
            <figure v-if="['grade', 'tpcloud', 'tphome'].includes(projectId)" class="ec-flow-fig" data-reveal>
              <p class="ec-flow-title">{{ k.flowTitle }}</p>
              <ol class="ec-flow">
                <li v-for="(step, i) in k.flow" :key="step.name">
                  <span class="ec-flow-n">{{ String.fromCharCode(97 + i) }}</span>
                  <strong>{{ step.name }}</strong>
                  <span class="ed-mono">{{ step.tech }}</span>
                  <span class="ec-flow-body">{{ step.body }}</span>
                </li>
              </ol>
            </figure>
            <dl v-if="projectId === 'tpcloud'" class="ec-paths" data-reveal>
              <div v-for="item in c.projects.tpcloud.paths" :key="item.path">
                <dt><code>{{ item.path }}</code>{{ item.name }}</dt>
                <dd>{{ item.body }}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section class="ec-sec" aria-labelledby="ec-s4">
          <h2 id="ec-s4" class="ec-sec-head"><span>04</span>{{ L.hard }}</h2>
          <div class="ec-sec-body">
            <p class="ec-hard" data-reveal>{{ k.challenges }}</p>
          </div>
        </section>

        <section v-if="k.modules" class="ec-sec" aria-labelledby="ec-s5">
          <h2 id="ec-s5" class="ec-sec-head"><span>05</span>{{ L.modules }}</h2>
          <div class="ec-sec-body">
            <ul class="ec-modules">
              <li v-for="mod in k.modules" :key="mod.name" data-reveal>
                <a :href="mod.github" target="_blank" rel="noopener noreferrer">
                  <strong>{{ mod.name }}</strong>
                  <span>{{ mod.description }}</span>
                  <em>{{ L.source }}</em>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </article>

      <!-- Real screens -->
      <section v-if="hasGallery" class="ec-gallery" :class="{ 'ed-spread': projectId === 'grade' }" aria-labelledby="ec-gallery-title">
        <div class="ed-wrap">
          <div class="ed-section-head">
            <h2 id="ec-gallery-title">{{ L.gallery }}</h2>
            <span class="ed-count">{{ projectId === 'grade' ? L.store : L.demo }}</span>
          </div>
        </div>
        <div v-if="projectId === 'grade'" class="ec-strip" tabindex="0" :aria-label="L.store">
          <figure v-for="g in k.gallery" :key="g.key">
            <img :src="gradeShot(g.key).src" :width="640" :height="1355" :alt="`Grade — ${g.caption}`" loading="lazy" decoding="async" class="ed-phone" />
            <figcaption>{{ g.caption }}</figcaption>
          </figure>
        </div>
        <div v-else class="ed-wrap ec-duo">
          <template v-if="projectId === 'tpcloud'">
            <figure class="ec-duo-wide" data-reveal>
              <img :src="themed(caseMedia.loginLight, caseMedia.loginDark).src" width="1400" height="802" :alt="alt.login" loading="lazy" decoding="async" />
              <figcaption>{{ lang === 'es' ? 'El inicio de sesión: passkey, correo o el iPhone con un código QR.' : 'Sign-in: a passkey, email, or the iPhone with a QR code.' }}</figcaption>
            </figure>
            <figure class="ec-duo-phone" data-reveal style="--cx-delay: 0.08s">
              <img :src="themed(m.tpcloud.phoneLight, m.tpcloud.phoneDark).src" width="780" height="1688" :alt="alt.tpcloudPhone" loading="lazy" decoding="async" />
              <figcaption>{{ lang === 'es' ? 'Archivos en el móvil.' : 'Files on a phone.' }}</figcaption>
            </figure>
          </template>
          <template v-else-if="projectId === 'tphome'">
            <figure class="ec-duo-wide" data-reveal>
              <img :src="m.tphome.planDark.src" :width="m.tphome.planDark.w" :height="m.tphome.planDark.h" :alt="alt.tphome" loading="lazy" decoding="async" class="ec-dark-plate" />
              <figcaption>{{ lang === 'es' ? 'El plano: luces encendidas en amarillo, persianas como barras en las ventanas.' : 'The floor plan: lights on in yellow, blinds as bars on the windows.' }}</figcaption>
            </figure>
            <figure class="ec-duo-phone" data-reveal style="--cx-delay: 0.08s">
              <img :src="themed(caseMedia.tphPhoneLight, caseMedia.tphPhoneDark).src" width="780" height="1520" :alt="alt.tphomePhone" loading="lazy" decoding="async" />
              <figcaption>{{ lang === 'es' ? 'Las persianas en el móvil, cada una con su posición.' : 'The blinds on a phone, each at its position.' }}</figcaption>
            </figure>
          </template>
        </div>
      </section>

      <!-- Next and previous -->
      <nav class="ed-wrap ec-next" :aria-label="L.next">
        <router-link :to="caseRoute(prevId)" class="ec-next-prev">
          <span class="ec-next-label">{{ L.previous }}</span>
          <span class="ec-next-name">{{ nameOf(prevId) }}</span>
        </router-link>
        <router-link :to="caseRoute(nextId)" class="ec-next-next">
          <span class="ec-next-label">{{ L.next }}</span>
          <span class="ec-next-name">{{ nameOf(nextId) }}</span>
        </router-link>
        <router-link :to="{ path: HOME, hash: '#work' }" class="ec-next-all">{{ L.all }}</router-link>
      </nav>
    </main>

    <EdFooter :c="c" :cv-href="cvHref" />
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { media as m } from '../data.js'
import { caseLabels, caseMedia, caseOrder, getCase } from './cases.js'
import { useEditorial, HOME, caseRoute } from './useEditorial.js'
import EdHeader from './EdHeader.vue'
import EdFooter from './EdFooter.vue'

const props = defineProps({ projectId: { type: String, required: true } })

const root = ref(null)
const { c, lang, toggleLang, theme, toggleTheme, cvHref, themed } = useEditorial(root)
const k = computed(() => getCase(props.projectId, lang.value))
const L = computed(() => caseLabels(lang.value))

// Moving from one case to the next reuses this page: whatever is new on it shows straight away.
watch(() => props.projectId, () => nextTick(() => {
  root.value?.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('cx-in'))
}))

const index = computed(() => caseOrder.indexOf(props.projectId))
const number = computed(() => String(index.value + 1).padStart(2, '0'))
const nextId = computed(() => caseOrder[(index.value + 1) % caseOrder.length])
const prevId = computed(() => caseOrder[(index.value - 1 + caseOrder.length) % caseOrder.length])
const nameOf = (id) => getCase(id, lang.value).name
// Back to where this project sits on the home; the secondary ones live in "Other work".
const anchor = computed(() => (['grade', 'tpcloud', 'tphome'].includes(props.projectId) ? props.projectId : 'work'))

const hasGallery = computed(() => ['grade', 'tpcloud', 'tphome'].includes(props.projectId))
const extraShots = { guide: caseMedia.gradeGuide, dates: caseMedia.gradeDates, simulator: caseMedia.gradeSimulator }
const gradeShot = (key) => m.grade[key] ?? extraShots[key]
const galleryCaption = (key) => k.value.gallery?.find((g) => g.key === key)?.caption ?? ''

const alt = computed(() => (lang.value === 'es'
  ? {
      tpcloud: 'El explorador de archivos de TPCloud en el navegador, con carpetas y documentos',
      tpcloudPhone: 'El explorador de archivos de TPCloud en un móvil',
      login: 'La página de inicio de sesión de TPCloud, con passkey, correo y un código QR',
      tphome: 'El panel de TPHome con el plano de la casa, luces y persianas',
      tphomePhone: 'Las persianas de TPHome en un móvil, cada una con su posición y sus botones',
    }
  : {
      tpcloud: "TPCloud's file browser in the browser, with folders and documents",
      tpcloudPhone: "TPCloud's file browser on a phone",
      login: "TPCloud's sign-in page, with a passkey, email and a QR code",
      tphome: "TPHome's panel with the house's floor plan, lights and blinds",
      tphomePhone: "TPHome's blinds on a phone, each with its position and buttons",
    }))
</script>

<style scoped>
/* Builds on editorial.css: same tokens, header, footer, meta and link styles. */

/* ───────── Hero ───────── */
.ec-hero {
  padding-top: clamp(28px, 4vw, 56px);
  padding-bottom: clamp(48px, 6vw, 88px);
}
.ec-crumbs {
  display: flex;
  gap: 10px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--fg-3);
}
.ec-crumbs a {
  color: var(--fg-2);
  background-image: linear-gradient(var(--accent-2), var(--accent-2));
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 100% 1px;
  padding-bottom: 1px;
}
.ec-crumbs a:hover {
  color: var(--accent);
}
.ec-hero-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  row-gap: 40px;
  margin-top: clamp(40px, 6vw, 88px);
  align-items: end;
}
.ec-hero-text {
  grid-column: 1 / span 7;
}
.ec-discipline {
  display: flex;
  gap: 14px;
  margin: 0 0 20px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--fg-3);
}
.ec-discipline span {
  color: var(--accent);
}
.ec-title {
  display: flex;
  align-items: center;
  gap: 0.22em;
  margin: 0;
  font-size: clamp(56px, 9vw, 136px);
  line-height: 0.9;
  letter-spacing: -0.045em;
  font-weight: 600;
}
.ec-icon {
  width: 0.62em;
  height: auto;
  border-radius: 22.5%;
  box-shadow: 0 0 0 1px var(--rule);
}
.ec-line {
  margin: 22px 0 0;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(26px, 2.8vw, 40px);
  line-height: 1.1;
  color: var(--accent);
  max-width: 20em;
  text-wrap: balance;
}
.ec-summary {
  margin: 22px 0 0;
  font-size: clamp(18px, 1.45vw, 21px);
  line-height: 1.5;
  color: var(--fg-2);
  max-width: 32em;
}
.ec-facts {
  grid-column: 9 / -1;
}
.ec-facts .ed-meta {
  margin-top: 0;
}

/* ───────── Lead picture ───────── */
.ec-lead {
  padding: 0 0 clamp(56px, 7vw, 104px);
}
.ec-lead.ed-spread {
  padding: clamp(56px, 7vw, 104px) 0;
}
.ec-lead-phones {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 3vw, 48px);
  max-width: 980px;
  margin: 0 auto;
  align-items: start;
}
.ec-lead-phones figure {
  margin: 0;
}
.ec-lead-phones figure:nth-child(2) {
  margin-top: clamp(24px, 4vw, 64px);
}
.ec-lead-phones img {
  width: 100%;
}
.ec-lead-caption {
  margin: 24px 0 0;
  text-align: center;
  font-family: var(--mono);
  font-size: 11.5px;
  color: var(--fg-3);
}
.ec-lead-caption span {
  color: var(--fg);
  margin-right: 6px;
}
.ec-window {
  margin: 0;
}
.ec-window img {
  width: 100%;
  border: 1px solid var(--rule);
  border-radius: 10px;
  box-shadow: 0 50px 100px -60px var(--shadow);
}

/* The flow: a few real steps in a row, used as a figure. */
.ec-flow-lead,
.ec-flow-fig {
  margin: 0;
}
.ec-flow-fig {
  margin-top: 36px;
}
.ec-flow-title {
  margin: 0 0 16px;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(24px, 2.4vw, 34px);
  line-height: 1.15;
}
.ec-flow-fig .ec-flow-title {
  font-size: clamp(21px, 1.8vw, 26px);
}
.ec-flow {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--rule-strong);
  border-bottom: 1px solid var(--rule);
}
.ec-flow li {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 20px 20px 0;
}
.ec-flow li + li {
  padding-left: 20px;
  border-left: 1px solid var(--rule);
}
/* A small arrowhead on each joint says which way things move. */
.ec-flow li + li::before {
  content: '';
  position: absolute;
  left: -4px;
  top: 26px;
  width: 7px;
  height: 7px;
  border-top: 1px solid var(--accent-2);
  border-right: 1px solid var(--accent-2);
  background: var(--bg);
  transform: rotate(45deg);
}
.ec-flow-n {
  font-family: var(--serif);
  font-style: italic;
  font-size: 24px;
  line-height: 1;
  color: var(--accent-2);
  margin-bottom: 8px;
}
.ec-flow strong {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.ec-flow .ed-mono {
  color: var(--fg-3);
}
.ec-flow-body {
  margin-top: 6px;
  font-size: 15px;
  color: var(--fg-2);
}

/* ───────── Article ───────── */
.ec-article {
  padding-bottom: clamp(48px, 6vw, 96px);
}
.ec-sec {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  padding: clamp(28px, 3.5vw, 48px) 0 clamp(40px, 5vw, 72px);
  border-top: 1px solid var(--rule-strong);
}
.ec-sec-head {
  grid-column: 1 / span 4;
  display: flex;
  gap: 14px;
  align-items: baseline;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  position: sticky;
  top: calc(var(--cx-header) + 20px);
  align-self: start;
}
.ec-sec-head span {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--accent);
}
.ec-sec-body {
  grid-column: 5 / -1;
  font-size: 18px;
  line-height: 1.6;
  color: var(--fg-2);
}
.ec-sec-body > p {
  margin: 0 0 20px;
  max-width: 36em;
}
.ec-sec-body > p:last-child {
  margin-bottom: 0;
}
.ec-first {
  font-size: clamp(21px, 1.8vw, 26px);
  line-height: 1.45;
  color: var(--fg);
}
.ec-hard {
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(22px, 2vw, 29px);
  line-height: 1.35;
  color: var(--fg);
}
.ec-features {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(20px, 3vw, 48px);
  border-top: 1px solid var(--rule);
}
.ec-features li {
  display: grid;
  grid-template-columns: 36px 1fr;
  padding: 14px 0;
  border-bottom: 1px solid var(--rule);
  font-size: 16px;
  line-height: 1.5;
  color: var(--fg);
}
.ec-features-n {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--fg-3);
  padding-top: 3px;
}
.ec-paths {
  margin: 32px 0 0;
  border-top: 1px solid var(--rule);
  font-size: 15px;
}
.ec-paths div {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--rule);
}
.ec-paths dt {
  display: flex;
  gap: 14px;
  font-weight: 600;
  color: var(--fg);
}
.ec-paths code {
  font-family: var(--mono);
  font-size: 14px;
  font-weight: 400;
  color: var(--accent);
  min-width: 5.5em;
}
.ec-paths dd {
  margin: 0;
  color: var(--fg-2);
}
.ec-modules {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0;
  border-top: 1px solid var(--rule);
}
.ec-modules a {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr) auto;
  gap: 20px;
  align-items: baseline;
  padding: 18px 0;
  border-bottom: 1px solid var(--rule);
  transition: padding 0.3s ease, color 0.2s ease;
}
.ec-modules a:hover {
  padding-left: 8px;
}
.ec-modules a:hover strong {
  color: var(--accent);
}
.ec-modules strong {
  font-size: 18px;
  font-weight: 600;
  color: var(--fg);
  transition: color 0.2s ease;
}
.ec-modules span {
  font-size: 15px;
  color: var(--fg-2);
}
.ec-modules em {
  font-style: normal;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--accent);
}

/* ───────── Gallery ───────── */
.ec-gallery {
  padding: clamp(56px, 7vw, 104px) 0;
  border-top: 1px solid var(--rule);
}
.ec-gallery.ed-spread {
  border-top: 0;
}
.ec-strip {
  display: flex;
  gap: clamp(16px, 2vw, 28px);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  --strip-pad: max(clamp(16px, 4vw, 56px), calc((100vw - 1360px) / 2 + 56px));
  padding: 4px var(--strip-pad) 12px;
  scroll-padding-inline: var(--strip-pad);
  scrollbar-width: none;
}
.ec-strip::-webkit-scrollbar {
  display: none;
}
.ec-strip figure {
  flex: 0 0 clamp(200px, 22vw, 290px);
  margin: 0;
  scroll-snap-align: start;
}
.ec-strip img {
  width: 100%;
}
.ec-strip figcaption {
  margin-top: 14px;
}
.ec-duo {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  row-gap: 40px;
  align-items: start;
}
.ec-duo figure {
  margin: 0;
}
.ec-duo-wide {
  grid-column: 1 / span 8;
}
.ec-duo-phone {
  grid-column: 10 / span 3;
}
.ec-duo img {
  width: 100%;
  border: 1px solid var(--rule);
  border-radius: 10px;
  background: var(--plate);
}
.ec-duo-phone img {
  border-radius: 22px;
}
.ec-dark-plate {
  background: #000 !important;
}

/* ───────── Next / previous ───────── */
.ec-next {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: clamp(16px, 2vw, 32px);
  padding-top: clamp(40px, 5vw, 72px);
  padding-bottom: clamp(56px, 7vw, 104px);
  border-top: 1px solid var(--rule-strong);
}
.ec-next a {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ec-next-next {
  text-align: right;
  align-items: flex-end;
}
.ec-next-label {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--fg-3);
}
.ec-next-name {
  font-size: clamp(36px, 5vw, 72px);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
  transition: color 0.2s ease;
}
.ec-next a:hover .ec-next-name {
  color: var(--accent);
}
.ec-next-all {
  grid-column: 1 / -1;
  justify-self: center;
  margin-top: clamp(32px, 4vw, 56px);
  font-size: 15px;
  color: var(--fg-2) !important;
  background-image: linear-gradient(var(--accent-2), var(--accent-2));
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 100% 1px;
  padding-bottom: 2px;
}
.ec-next-all:hover {
  color: var(--accent) !important;
}

/* ───────── Responsive ───────── */
@media (max-width: 960px) {
  .ec-hero-text,
  .ec-facts {
    grid-column: 1 / -1;
  }
  .ec-sec-head {
    grid-column: 1 / -1;
    position: static;
    margin-bottom: 20px;
  }
  .ec-sec-body {
    grid-column: 1 / -1;
  }
  .ec-flow {
    grid-template-columns: 1fr 1fr;
  }
  .ec-flow li:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
  .ec-flow li:nth-child(3)::before {
    display: none;
  }
  .ec-flow li:nth-child(n + 3) {
    border-top: 1px solid var(--rule);
  }
  .ec-duo-wide {
    grid-column: 1 / -1;
  }
  .ec-duo-phone {
    grid-column: 1 / span 6;
  }
}
@media (max-width: 760px) {
  .ec-sec-body {
    font-size: 17px;
  }
  .ec-features {
    grid-template-columns: 1fr;
  }
  .ec-flow {
    grid-template-columns: 1fr;
  }
  .ec-flow li,
  .ec-flow li + li {
    padding: 16px 0;
    border-left: 0;
  }
  .ec-flow li + li {
    border-top: 1px solid var(--rule);
  }
  .ec-flow li + li::before {
    left: 12px;
    top: -4px;
    transform: rotate(135deg);
  }
  .ec-lead-phones {
    gap: 10px;
  }
  .ec-paths div,
  .ec-modules a {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .ec-duo-phone {
    grid-column: 1 / span 9;
  }
  .ec-strip figure {
    flex-basis: 62%;
  }
  .ec-next {
    grid-template-columns: 1fr;
    row-gap: 28px;
  }
  .ec-next-next {
    text-align: left;
    align-items: flex-start;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ec-modules a,
  .ec-next-name {
    transition: none !important;
  }
}
</style>
