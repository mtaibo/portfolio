<template>
  <div ref="root" class="cx-root en">
    <a class="cx-skip" href="#main">{{ c.nav.skip }}</a>

    <header class="en-head">
      <div class="en-wrap en-head-in">
        <a href="#top" class="en-mark">
          <span class="en-mono-box" aria-hidden="true">MT</span>
          <span>{{ c.name }}</span>
        </a>
        <nav class="en-nav" :aria-label="c.nav.menu">
          <a href="#work" :aria-current="active === 'work' ? 'true' : undefined"><span class="en-nav-n">01</span>{{ c.nav.work }}</a>
          <a href="#about" :aria-current="active === 'about' ? 'true' : undefined"><span class="en-nav-n">04</span>{{ c.nav.about }}</a>
          <a :href="links.cv">{{ c.nav.cv }}</a>
          <a href="#contact">{{ c.nav.contact }}</a>
          <button type="button" class="en-lang" :aria-label="c.nav.lang" @click="toggleLang">{{ c.nav.langShort }}</button>
        </nav>
      </div>
    </header>

    <main id="main">
      <!-- 00 · Author sheet -->
      <section id="top" class="en-hero" aria-labelledby="en-title">
        <div class="en-gridlines" aria-hidden="true"><i v-for="n in 12" :key="n"></i></div>
        <div class="en-wrap">
          <div class="en-rowhead" data-reveal>
            <span>00</span>
            <span>{{ l.author }}</span>
            <span class="en-rowhead-r">migueltaibo.com</span>
          </div>
          <div class="en-hero-grid">
            <dl class="en-card" data-reveal>
              <div><dt>{{ l.author }}</dt><dd>{{ c.name }}</dd></div>
              <div><dt>{{ l.studying }}</dt><dd>{{ c.role }}, UDC</dd></div>
              <div><dt>{{ l.based }}</dt><dd>{{ l.location }}</dd></div>
              <div><dt>{{ l.seeking }}</dt><dd>{{ l.seekingValue }}</dd></div>
              <div><dt>{{ l.email }}</dt><dd><a :href="links.mailto">{{ links.email }}</a></dd></div>
            </dl>

            <div class="en-statement">
              <h1 id="en-title" class="en-h1" data-reveal style="--cx-delay: 0.05s">{{ c.statement }}</h1>
              <p class="en-lede" data-reveal style="--cx-delay: 0.1s">{{ c.intro }}</p>
            </div>

            <div class="en-chain" data-reveal style="--cx-delay: 0.15s">
              <p class="en-chain-title">{{ l.capabilities }}</p>
              <ol>
                <template v-for="(id, i) in projectOrder" :key="id">
                  <li class="en-node">
                    <button type="button" @click="focusProject(id, true)">
                      <span class="en-node-cat">{{ c.disciplines[p[id].discipline].short }}</span>
                      <span class="en-node-name">{{ p[id].name }}</span>
                    </button>
                  </li>
                  <li v-if="i < projectOrder.length - 1" class="en-edge" :class="{ 'is-none': !relation(id, projectOrder[i + 1]) }">
                    <span>{{ relation(id, projectOrder[i + 1]) }}</span>
                  </li>
                </template>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <!-- 01 · Index -->
      <section id="work" class="en-index" aria-labelledby="en-index-title">
        <div class="en-wrap">
          <div class="en-rowhead" data-reveal>
            <span>01</span>
            <h2 id="en-index-title">{{ l.index }}</h2>
            <span class="en-rowhead-r">{{ lang === 'es' ? 'Elige un proyecto para verlo' : 'Select a project to preview it' }}</span>
          </div>

          <div class="en-index-grid">
            <div>
              <div class="en-thead" aria-hidden="true">
                <span>No.</span><span>{{ lang === 'es' ? 'Proyecto' : 'Project' }}</span><span>{{ l.status }}</span><span>{{ l.year }}</span>
              </div>
              <div class="en-rows" role="tablist" aria-orientation="vertical" :aria-label="l.index" @keydown="onRowKey">
                <div v-for="(id, i) in projectOrder" :key="id" class="en-row-wrap" data-reveal :style="{ '--cx-delay': `${0.05 * i}s` }">
                  <button
                    :id="`en-tab-${id}`"
                    type="button"
                    role="tab"
                    class="en-row"
                    :aria-selected="selected === id"
                    :tabindex="selected === id ? 0 : -1"
                    aria-controls="en-preview"
                    @click="selected = id"
                    @focus="selected = id"
                    @mouseenter="hoverSelect(id)"
                  >
                    <span class="en-row-n">0{{ i + 1 }}</span>
                    <span class="en-row-main">
                      <span class="en-row-name">{{ p[id].name }}</span>
                      <span class="en-row-sum">{{ p[id].summary }}</span>
                      <span class="en-row-meta">
                        <span>{{ c.disciplines[p[id].discipline].name }}</span>
                        <span>{{ p[id].stack.slice(0, 4).join(' · ') }}</span>
                      </span>
                    </span>
                    <span class="en-row-status"><i :class="`is-${id}`" aria-hidden="true"></i>{{ p[id].status }}</span>
                    <span class="en-row-year">{{ p[id].year }}</span>
                  </button>
                  <!-- On phones the preview lives inside each entry. -->
                  <div class="en-inline" aria-hidden="true">
                    <div class="en-plate">
                      <template v-if="id === 'grade'">
                        <div class="en-phones">
                          <img :src="m.grade.pass.src" :width="m.grade.pass.w" :height="m.grade.pass.h" alt="" loading="lazy" decoding="async" class="en-phone" />
                          <img :src="m.grade.subjects.src" :width="m.grade.subjects.w" :height="m.grade.subjects.h" alt="" loading="lazy" decoding="async" class="en-phone" />
                        </div>
                      </template>
                      <img v-else-if="id === 'tpcloud'" :src="m.tpcloud.listLight.src" :width="m.tpcloud.listLight.w" :height="m.tpcloud.listLight.h" alt="" loading="lazy" decoding="async" class="en-shot" />
                      <img v-else :src="m.tphome.planLight.src" :width="m.tphome.planLight.w" :height="m.tphome.planLight.h" alt="" loading="lazy" decoding="async" class="en-shot" />
                    </div>
                    <a :href="primaryLink(id).href" class="en-open" :tabindex="-1" @click.stop>{{ primaryLink(id).label }}</a>
                  </div>
                </div>
              </div>

              <div class="en-other" data-reveal>
                <p class="en-other-title">{{ l.other }}</p>
                <ul>
                  <li v-for="(item, i) in c.other" :key="item.href">
                    <router-link :to="item.href">
                      <span class="en-row-n">0{{ i + 4 }}</span>
                      <span class="en-other-name">{{ item.name }}</span>
                      <span class="en-other-body">{{ item.body }}</span>
                      <span class="en-other-meta">{{ item.meta }}</span>
                    </router-link>
                  </li>
                </ul>
              </div>
            </div>

            <aside id="en-preview" class="en-preview" role="tabpanel" :aria-labelledby="`en-tab-${selected}`">
              <Transition name="en-fade" mode="out-in">
                <figure :key="selected" class="en-preview-fig">
                  <div class="en-plate en-plate-lg">
                    <span class="en-crop en-crop-tl" aria-hidden="true"></span>
                    <span class="en-crop en-crop-br" aria-hidden="true"></span>
                    <div v-if="selected === 'grade'" class="en-phones">
                      <img :src="m.grade.pass.src" :width="m.grade.pass.w" :height="m.grade.pass.h" :alt="alt.grade" class="en-phone" />
                      <img :src="m.grade.subjects.src" :width="m.grade.subjects.w" :height="m.grade.subjects.h" alt="" class="en-phone" />
                    </div>
                    <img v-else-if="selected === 'tpcloud'" :src="m.tpcloud.filesLight.src" :width="m.tpcloud.filesLight.w" :height="m.tpcloud.filesLight.h" :alt="alt.tpcloud" class="en-shot" />
                    <img v-else :src="m.tphome.mapLight.src" :width="m.tphome.mapLight.w" :height="m.tphome.mapLight.h" :alt="alt.tphome" class="en-shot" />
                  </div>
                  <figcaption>
                    <span>fig. 0{{ projectOrder.indexOf(selected) + 1 }}</span>
                    <span>{{ p[selected].name }} — {{ selected === 'grade' ? l.store : l.demo }}</span>
                  </figcaption>
                  <div class="en-preview-foot">
                    <p>{{ p[selected].line }}</p>
                    <a :href="primaryLink(selected).href" class="en-open">{{ primaryLink(selected).label }}</a>
                  </div>
                </figure>
              </Transition>
            </aside>
          </div>
        </div>
      </section>

      <!-- 02 · Focus -->
      <section id="focus" class="en-focus" aria-labelledby="en-focus-title">
        <div class="en-wrap">
          <div class="en-rowhead en-rowhead-dark" data-reveal>
            <span>02</span>
            <h2 id="en-focus-title">{{ l.focus }}</h2>
            <div class="en-focus-tabs" role="tablist" :aria-label="l.focus" @keydown="onFocusKey">
              <button
                v-for="(id, i) in projectOrder"
                :id="`en-ftab-${id}`"
                :key="id"
                type="button"
                role="tab"
                :aria-selected="selected === id"
                :tabindex="selected === id ? 0 : -1"
                aria-controls="en-focus-panel"
                @click="selected = id"
              ><span>0{{ i + 1 }}</span> {{ p[id].name }}</button>
            </div>
          </div>

          <div id="en-focus-panel" role="tabpanel" :aria-labelledby="`en-ftab-${selected}`">
            <Transition name="en-fade" mode="out-in">
              <div :key="selected" class="en-focus-grid">
                <div class="en-focus-text">
                  <p class="en-focus-cat">{{ c.disciplines[p[selected].discipline].name }}</p>
                  <h3 class="en-focus-name">{{ p[selected].name }}</h3>
                  <p class="en-focus-line">{{ p[selected].line }}</p>
                  <p class="en-focus-body">{{ p[selected].body }}</p>
                  <table class="en-spec">
                    <tbody>
                      <tr><th scope="row">{{ l.kind }}</th><td>{{ p[selected].kind }}</td></tr>
                      <tr><th scope="row">{{ l.role }}</th><td>{{ p[selected].role }}</td></tr>
                      <tr><th scope="row">{{ l.platforms }}</th><td>{{ p[selected].platforms.join(', ') }}</td></tr>
                      <tr><th scope="row">{{ l.stack }}</th><td class="en-td-mono">{{ p[selected].stack.join(' · ') }}</td></tr>
                      <tr><th scope="row">{{ l.status }}</th><td>{{ p[selected].status }}<template v-if="p[selected].version"> · {{ p[selected].version }}</template></td></tr>
                    </tbody>
                  </table>
                  <ul class="en-links">
                    <li v-for="link in p[selected].links" :key="link.href">
                      <router-link v-if="link.internal" :to="link.href">{{ link.label }}</router-link>
                      <a v-else :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
                    </li>
                  </ul>
                </div>

                <div class="en-focus-visual">
                  <template v-if="selected === 'grade'">
                    <div class="en-phones en-phones-3">
                      <figure v-for="s in focusScreens" :key="s.key">
                        <img :src="m.grade[s.key].src" :width="m.grade[s.key].w" :height="m.grade[s.key].h" :alt="`Grade — ${s.label}: ${s.caption}`" loading="lazy" decoding="async" class="en-phone" />
                        <figcaption>{{ s.label }}</figcaption>
                      </figure>
                    </div>
                  </template>
                  <template v-else-if="selected === 'tpcloud'">
                    <img :src="m.tpcloud.filesDark.src" :width="m.tpcloud.filesDark.w" :height="m.tpcloud.filesDark.h" :alt="alt.tpcloud" loading="lazy" decoding="async" class="en-shot en-shot-dark" />
                    <ul class="en-mods">
                      <li v-for="mod in p.tpcloud.modules" :key="mod.name"><strong>{{ mod.name }}</strong><span>{{ mod.body }}</span></li>
                    </ul>
                  </template>
                  <template v-else>
                    <img :src="m.tphome.mapDark.src" :width="m.tphome.mapDark.w" :height="m.tphome.mapDark.h" :alt="alt.tphome" loading="lazy" decoding="async" class="en-shot en-shot-dark" />
                    <ol class="en-flow" :aria-label="lang === 'es' ? 'Cómo se conectan las partes' : 'How the parts connect'">
                      <li v-for="layer in p.tphome.layers" :key="layer.name"><strong>{{ layer.name }}</strong><span>{{ layer.tech }}</span></li>
                    </ol>
                  </template>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </section>

      <!-- 03 · Approach -->
      <section class="en-approach" aria-labelledby="en-approach-title">
        <div class="en-wrap">
          <div class="en-rowhead" data-reveal>
            <span>03</span>
            <h2 id="en-approach-title">{{ l.approach }}</h2>
          </div>
          <ol class="en-steps">
            <li v-for="(step, i) in c.approach" :key="step.title" data-reveal :style="{ '--cx-delay': `${0.06 * i}s` }">
              <span class="en-step-n">{{ i + 1 }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
            </li>
          </ol>
        </div>
      </section>

      <!-- 04 · About and contact -->
      <section id="about" class="en-about" aria-labelledby="en-about-title">
        <div class="en-wrap">
          <div class="en-rowhead" data-reveal>
            <span>04</span>
            <h2 id="en-about-title">{{ l.about }}</h2>
          </div>
          <div class="en-about-grid">
            <div data-reveal>
              <p class="en-about-head">{{ c.about.heading }}</p>
              <p v-for="(para, i) in c.about.body" :key="i" class="en-about-p">{{ para }}</p>
            </div>
            <div id="contact" data-anchor data-reveal style="--cx-delay: 0.08s">
              <p class="en-contact-title">{{ l.contact }} — {{ c.looking }}</p>
              <ul class="en-contact">
                <li><a :href="links.mailto"><span>{{ l.email }}</span><span>{{ links.email }}</span></a></li>
                <li><a :href="links.github" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>github.com/mtaibo</span></a></li>
                <li><a :href="links.linkedin" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span>in/migueltaibo</span></a></li>
                <li><a :href="links.cv"><span>{{ c.nav.cv }}</span><span>{{ lang === 'es' ? 'Pedir por correo' : 'Ask by email' }}</span></a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="en-foot">
      <div class="en-wrap en-foot-in">
        <span>© 2026 Miguel Taibo</span>
        <ConceptSwitch current="engineering" :label="`${l.prototype} · ${l.compare}`" :all="l.allConcepts" />
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { links, media as m, projectOrder } from '../data.js'
import { useActiveSection, useConcept } from '../useConcept.js'
import ConceptSwitch from '../ConceptSwitch.vue'

const root = ref(null)
const { c, lang, toggleLang } = useConcept({
  root,
  background: '#f1f0ec',
  fonts: ['https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap'],
})
const p = computed(() => c.value.projects)
const l = computed(() => c.value.labels)
const focusScreens = computed(() => p.value.grade.screens.filter((s) => s.key !== 'subjects'))
const alt = computed(() => (lang.value === 'es'
  ? {
      grade: 'Grade en un iPhone: la nota de una asignatura y la lista de asignaturas',
      tpcloud: 'El explorador de archivos de TPCloud en el navegador',
      tphome: 'El panel de TPHome con el plano de la casa, luces y persianas',
    }
  : {
      grade: "Grade on an iPhone: a subject's grade and the list of subjects",
      tpcloud: "TPCloud's file browser in the browser",
      tphome: "TPHome's panel with the house's floor plan, lights and blinds",
    }))

const active = ref('')
useActiveSection(['work', 'about'], active)

const selected = ref('grade')
const relation = (a, b) => c.value.relations.find((r) => (r.from === a && r.to === b) || (r.from === b && r.to === a))?.label
const primaryLink = (id) => p.value[id].links[0]

// Hover previews only where there is a real pointer, so a tap never changes the selection twice.
const finePointer = typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches
const hoverSelect = (id) => { if (finePointer) selected.value = id }

function focusProject(id, scroll) {
  selected.value = id
  if (scroll) document.getElementById('work')?.scrollIntoView()
  nextTick(() => document.getElementById(`en-tab-${id}`)?.focus({ preventScroll: true }))
}

function roving(e, prefix) {
  const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
  const i = projectOrder.indexOf(selected.value)
  let next
  if (e.key in keys) next = (i + keys[e.key] + projectOrder.length) % projectOrder.length
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = projectOrder.length - 1
  else return
  e.preventDefault()
  selected.value = projectOrder[next]
  nextTick(() => document.getElementById(`${prefix}${projectOrder[next]}`)?.focus())
}
const onRowKey = (e) => roving(e, 'en-tab-')
const onFocusKey = (e) => roving(e, 'en-ftab-')
</script>

<style scoped>
.en {
  --base: #f1f0ec;
  --base-2: #e7e5df;
  --line: #cfccc4;
  --line-2: #dedbd4;
  --ink: #121211;
  --ink-2: #3f3e3a;
  --muted: #5d5b55;
  --dark: #121211;
  --dark-2: #1c1c1a;
  --dark-line: #2e2d2a;
  --on-dark: #ecebe6;
  --on-dark-2: #a09e97;
  --accent: #2148dc;
  --accent-dark: #86a2ff;
  --cx-header: 57px;
  --cx-focus: var(--accent);
  --sans: 'IBM Plex Sans', 'Inter', system-ui, sans-serif;
  --mono: 'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace;
  background: var(--base);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.55;
}
.en ::selection {
  background: var(--accent);
  color: #fff;
}
.en-wrap {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 clamp(16px, 3vw, 40px);
}
:where(.en) a {
  color: inherit;
  text-decoration: none;
}

/* ───────── Header ───────── */
.en-head {
  position: sticky;
  top: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--base) 94%, transparent);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.en-head-in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 56px;
}
.en-mark {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  font-size: 16px;
}
.en-mono-box {
  display: inline-grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid var(--ink);
  font: 500 11px/1 var(--mono);
  letter-spacing: 0.02em;
}
.en-nav {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
}
.en-nav a {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 8px 12px;
  border: 1px solid transparent;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.en-nav a:hover {
  border-color: var(--line);
}
.en-nav a[aria-current] {
  border-color: var(--ink);
}
.en-nav-n {
  font: 400 11px/1 var(--mono);
  color: var(--muted);
}
.en-lang {
  margin-left: 8px;
  font: 500 12px/1 var(--mono);
  padding: 9px 10px;
  background: none;
  border: 1px solid var(--line);
  color: var(--ink);
  cursor: pointer;
}
.en-lang:hover {
  border-color: var(--ink);
}

/* Section heads: number, title and a note on one ruled line. */
.en-rowhead {
  display: grid;
  grid-template-columns: 56px auto 1fr;
  align-items: baseline;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid var(--ink);
  font: 400 12px/1.4 var(--mono);
  color: var(--muted);
}
.en-rowhead > span:first-child {
  color: var(--accent);
}
.en-rowhead h2,
.en-rowhead > span:nth-child(2) {
  font: 500 13px/1.4 var(--mono);
  color: var(--ink);
  margin: 0;
}
.en-rowhead-r {
  text-align: right;
}

/* ───────── Hero ───────── */
.en-hero {
  position: relative;
  padding: clamp(28px, 4vw, 48px) 0 clamp(64px, 8vw, 112px);
  overflow: hidden;
}
.en-gridlines {
  position: absolute;
  inset: 0;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 clamp(16px, 3vw, 40px);
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: clamp(16px, 2vw, 28px);
  pointer-events: none;
}
.en-gridlines i {
  border-left: 1px solid rgb(18 18 17 / 0.05);
  border-right: 1px solid rgb(18 18 17 / 0.05);
}
.en-hero .en-wrap {
  position: relative;
}
.en-hero-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 28px);
  row-gap: 40px;
  margin-top: clamp(40px, 6vw, 88px);
  align-items: start;
}
.en-card {
  grid-column: 1 / span 3;
  margin: 0;
  font-size: 14px;
  border-top: 1px solid var(--ink);
}
.en-card div {
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
}
.en-card dt {
  font: 400 11px/1.4 var(--mono);
  color: var(--muted);
}
.en-card dd {
  margin: 2px 0 0;
}
.en-card a {
  text-decoration: underline;
  text-decoration-color: var(--line);
  text-underline-offset: 3px;
}
.en-card a:hover {
  text-decoration-color: var(--ink);
}
.en-statement {
  grid-column: 4 / span 6;
}
.en-h1 {
  font-weight: 500;
  font-size: clamp(38px, 4.6vw, 70px);
  line-height: 1.02;
  letter-spacing: -0.03em;
  margin: 0;
  text-wrap: balance;
}
.en-lede {
  font-size: clamp(17px, 1.3vw, 19px);
  color: var(--ink-2);
  max-width: 34em;
  margin: 28px 0 0;
}
.en-chain {
  grid-column: 10 / span 3;
}
.en-chain-title {
  font: 400 11px/1.4 var(--mono);
  color: var(--muted);
  margin: 0 0 10px;
  padding-top: 10px;
  border-top: 1px solid var(--ink);
}
.en-chain ol {
  list-style: none;
  margin: 0;
  padding: 0;
}
.en-node button {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  width: 100%;
  padding: 12px 14px;
  background: #fff;
  border: 1px solid var(--line);
  font: inherit;
  color: var(--ink);
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.en-node button:hover {
  border-color: var(--ink);
}
.en-node-cat {
  font: 400 11px/1 var(--mono);
  color: var(--muted);
}
.en-node-name {
  font-weight: 600;
}
.en-edge {
  position: relative;
  padding: 12px 0 12px 28px;
  font: 400 11.5px/1.4 var(--mono);
  color: var(--ink-2);
}
.en-edge::before {
  content: '';
  position: absolute;
  left: 14px;
  top: 0;
  bottom: 0;
  border-left: 1px solid var(--ink);
}
.en-edge.is-none::before {
  border-left-style: dashed;
  border-color: var(--line);
}

/* ───────── Index ───────── */
.en-index {
  padding-bottom: clamp(72px, 9vw, 128px);
}
.en-index-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: clamp(24px, 3vw, 48px);
  margin-top: 8px;
  align-items: start;
}
.en-thead,
.en-row {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) 180px 56px;
  gap: 16px;
}
.en-thead {
  padding: 10px 0;
  font: 400 11px/1 var(--mono);
  color: var(--muted);
  border-bottom: 1px solid var(--line);
}
.en-rows {
  border-bottom: 1px solid var(--line);
}
.en-row-wrap + .en-row-wrap {
  border-top: 1px solid var(--line);
}
.en-row {
  width: 100%;
  padding: 22px 0;
  text-align: left;
  background: none;
  border: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  position: relative;
  transition: background-color 0.25s ease, padding 0.3s ease;
}
.en-row::before {
  content: '';
  position: absolute;
  left: 0;
  top: -1px;
  bottom: -1px;
  width: 3px;
  background: var(--accent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.3s ease;
}
.en-row[aria-selected='true'] {
  background: var(--base-2);
  padding-left: 14px;
}
.en-row[aria-selected='true']::before {
  transform: scaleY(1);
}
.en-row-n {
  font: 400 12px/1.9 var(--mono);
  color: var(--muted);
}
.en-row[aria-selected='true'] .en-row-n {
  color: var(--accent);
}
.en-row-main {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.en-row-name {
  font-size: clamp(24px, 2.2vw, 30px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}
.en-row-sum {
  color: var(--ink-2);
  max-width: 44em;
}
.en-row-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  font: 400 12px/1.5 var(--mono);
  color: var(--muted);
}
.en-row-status {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  font-size: 14px;
  line-height: 1.4;
}
.en-row-status i {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--muted);
  transform: translateY(-1px);
}
.en-row-status i.is-grade {
  background: #1f9d55;
}
.en-row-status i.is-tpcloud {
  background: var(--accent);
}
.en-row-status i.is-tphome {
  background: #d98a00;
}
.en-row-year {
  font: 400 12px/1.9 var(--mono);
  color: var(--muted);
  text-align: right;
}
.en-inline {
  display: none;
}

.en-preview {
  position: sticky;
  top: calc(var(--cx-header) + 24px);
}
.en-preview-fig {
  margin: 0;
}
.en-plate {
  position: relative;
  background: var(--base-2);
  border: 1px solid var(--line);
  padding: clamp(16px, 2vw, 28px);
  display: grid;
  place-items: center;
}
.en-plate-lg {
  aspect-ratio: 5 / 4;
}
.en-crop {
  position: absolute;
  width: 12px;
  height: 12px;
  border-color: var(--ink);
  border-style: solid;
}
.en-crop-tl {
  top: -1px;
  left: -1px;
  border-width: 1px 0 0 1px;
}
.en-crop-br {
  bottom: -1px;
  right: -1px;
  border-width: 0 1px 1px 0;
}
.en-phones {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(10px, 1.4vw, 20px);
  width: 78%;
}
.en-plate-lg .en-phones {
  width: auto;
  height: 100%;
  grid-template-columns: repeat(2, auto);
}
.en-plate-lg .en-phones img {
  height: 100%;
  width: auto;
  max-height: 100%;
}
.en-phone {
  border-radius: 12.5% / 5.95%;
  box-shadow: 0 24px 40px -24px rgb(0 0 0 / 0.5);
}
.en-shot {
  width: 100%;
  border: 1px solid var(--line);
  background: #fff;
}
.en-plate-lg .en-shot {
  max-height: 100%;
  object-fit: contain;
}
.en-preview figcaption {
  display: flex;
  gap: 12px;
  margin-top: 10px;
  font: 400 11.5px/1.4 var(--mono);
  color: var(--muted);
}
.en-preview figcaption span:first-child {
  color: var(--ink);
}
.en-preview-foot {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-top: 20px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}
.en-preview-foot p {
  margin: 0;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.en-open {
  flex: none;
  font: 500 13px/1 var(--mono);
  padding: 10px 14px;
  border: 1px solid var(--ink);
  transition: background-color 0.2s ease, color 0.2s ease;
}
.en-open:hover {
  background: var(--ink);
  color: var(--base);
}
.en-other {
  margin-top: clamp(48px, 6vw, 72px);
}
.en-other-title {
  font: 400 12px/1 var(--mono);
  color: var(--muted);
  margin: 0 0 8px;
}
.en-other ul {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}
.en-other a {
  display: grid;
  grid-template-columns: 56px 160px minmax(0, 1fr) auto;
  gap: 16px;
  align-items: baseline;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
  transition: background-color 0.2s ease;
}
.en-other a:hover {
  background: var(--base-2);
}
.en-other-name {
  font-weight: 600;
  font-size: 15px;
}
.en-other-body {
  color: var(--ink-2);
}
.en-other-meta {
  font: 400 11.5px/1 var(--mono);
  color: var(--muted);
}

/* ───────── Focus (dark) ───────── */
.en-focus {
  background: var(--dark);
  color: var(--on-dark);
  padding: 0 0 clamp(72px, 9vw, 128px);
  --cx-focus: var(--accent-dark);
}
.en-focus ::selection {
  background: var(--accent-dark);
  color: var(--dark);
}
.en-rowhead-dark {
  border-top-color: transparent;
  color: var(--on-dark-2);
  padding: 20px 0;
  border-bottom: 1px solid var(--dark-line);
  grid-template-columns: 56px auto 1fr;
}
.en-rowhead-dark > span:first-child {
  color: var(--accent-dark);
}
.en-rowhead-dark h2 {
  color: var(--on-dark);
}
.en-focus-tabs {
  justify-self: end;
  display: flex;
  gap: 0;
  border: 1px solid var(--dark-line);
}
.en-focus-tabs button {
  font: 400 12px/1 var(--mono);
  padding: 10px 14px;
  background: none;
  border: 0;
  color: var(--on-dark-2);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.en-focus-tabs button + button {
  border-left: 1px solid var(--dark-line);
}
.en-focus-tabs button span {
  opacity: 0.6;
}
.en-focus-tabs button[aria-selected='true'] {
  background: var(--on-dark);
  color: var(--dark);
}
.en-focus-grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(32px, 5vw, 80px);
  padding-top: clamp(40px, 5vw, 72px);
  align-items: start;
}
.en-focus-cat {
  font: 400 12px/1 var(--mono);
  color: var(--accent-dark);
  margin: 0 0 16px;
}
.en-focus-name {
  font-size: clamp(48px, 6vw, 88px);
  line-height: 0.95;
  letter-spacing: -0.04em;
  font-weight: 600;
  margin: 0;
}
.en-focus-line {
  font-size: clamp(20px, 1.8vw, 24px);
  line-height: 1.3;
  margin: 16px 0 0;
  color: var(--on-dark);
}
.en-focus-body {
  color: #c7c5bf;
  margin: 20px 0 0;
  max-width: 36em;
}
.en-spec {
  width: 100%;
  margin-top: 28px;
  border-collapse: collapse;
  font-size: 14px;
}
.en-spec th,
.en-spec td {
  text-align: left;
  vertical-align: top;
  padding: 10px 0;
  border-top: 1px solid var(--dark-line);
}
.en-spec tr:last-child th,
.en-spec tr:last-child td {
  border-bottom: 1px solid var(--dark-line);
}
.en-spec th {
  width: 112px;
  font: 400 11.5px/1.7 var(--mono);
  color: var(--on-dark-2);
}
.en-td-mono {
  font: 400 12.5px/1.6 var(--mono);
}
.en-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  margin: 28px 0 0;
  padding: 0;
}
.en-links a {
  display: inline-block;
  font: 500 13px/1 var(--mono);
  padding: 11px 14px;
  border: 1px solid #45433f;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}
.en-links li:first-child a {
  background: var(--on-dark);
  color: var(--dark);
  border-color: var(--on-dark);
}
.en-links a:hover {
  border-color: var(--on-dark);
}
.en-links li:first-child a:hover {
  background: #fff;
}
.en-focus-visual figure {
  margin: 0;
}
.en-phones-3 {
  width: 100%;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.en-phones-3 figure:nth-child(2) {
  margin-top: 48px;
}
.en-phones-3 figcaption {
  font: 400 11.5px/1 var(--mono);
  color: var(--on-dark-2);
  margin-top: 12px;
}
.en-shot-dark {
  border-color: var(--dark-line);
  background: #000;
}
.en-mods,
.en-flow {
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--dark-line);
}
.en-mods li,
.en-flow li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 14px 0 0;
  font-size: 13.5px;
  color: #c7c5bf;
}
.en-mods li + li,
.en-flow li + li {
  padding-left: 14px;
  border-left: 1px solid var(--dark-line);
}
.en-mods strong,
.en-flow strong {
  color: var(--on-dark);
  font-weight: 600;
  font-size: 15px;
}
.en-flow span {
  font: 400 11.5px/1.4 var(--mono);
  color: var(--on-dark-2);
}
.en-flow li + li strong::before {
  content: '→ ';
  color: var(--accent-dark);
  font-weight: 400;
}

/* ───────── Approach ───────── */
.en-approach {
  padding: clamp(72px, 9vw, 128px) 0;
}
.en-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
}
.en-steps li {
  padding: 20px 24px 0 0;
  position: relative;
}
.en-steps li + li {
  padding-left: 24px;
  border-left: 1px solid var(--line);
}
.en-step-n {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--ink);
  border-radius: 50%;
  font: 500 13px/1 var(--mono);
}
.en-steps h3 {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 18px 0 8px;
}
.en-steps p {
  color: var(--ink-2);
  margin: 0;
  font-size: 15px;
}

/* ───────── About ───────── */
.en-about {
  padding-bottom: clamp(72px, 9vw, 128px);
}
.en-about-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 28px);
  row-gap: 48px;
  margin-top: clamp(32px, 4vw, 56px);
}
.en-about-grid > div:first-child {
  grid-column: 1 / span 6;
}
.en-about-grid > div:last-child {
  grid-column: 8 / span 5;
}
.en-about-head {
  font-size: clamp(30px, 3.2vw, 46px);
  line-height: 1.08;
  letter-spacing: -0.025em;
  font-weight: 500;
  margin: 0;
}
.en-about-p {
  color: var(--ink-2);
  margin: 18px 0 0;
  max-width: 36em;
}
.en-contact-title {
  font: 400 12px/1.5 var(--mono);
  color: var(--muted);
  margin: 0 0 10px;
}
.en-contact {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--ink);
}
.en-contact a {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
  transition: padding 0.25s ease, background-color 0.2s ease;
}
.en-contact a:hover {
  background: var(--base-2);
  padding-left: 10px;
  padding-right: 10px;
}
.en-contact a span:first-child {
  font-weight: 600;
}
.en-contact a span:last-child {
  font: 400 13px/1.6 var(--mono);
  color: var(--ink-2);
  text-align: right;
}
.en-foot {
  border-top: 1px solid var(--line);
  padding: 20px 0 32px;
  color: var(--muted);
  font-size: 13px;
}
.en-foot-in {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
}

/* Transitions between projects */
.en-fade-enter-active,
.en-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.25s ease;
}
.en-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.en-fade-leave-to {
  opacity: 0;
}

/* ───────── Responsive ───────── */
@media (max-width: 1080px) {
  .en-card {
    grid-column: 1 / span 4;
    grid-row: 2;
  }
  .en-statement {
    grid-column: 1 / -1;
    grid-row: 1;
  }
  .en-chain {
    grid-column: 6 / -1;
    grid-row: 2;
  }
  .en-index-grid {
    grid-template-columns: 1fr;
  }
  .en-preview {
    display: none;
  }
  .en-inline {
    display: block;
    padding: 0 0 24px 56px;
  }
  .en-inline .en-open {
    display: inline-block;
    margin-top: 14px;
  }
  .en-row[aria-selected='true'] {
    background: none;
    padding-left: 0;
  }
  .en-row::before {
    display: none;
  }
  .en-focus-grid {
    grid-template-columns: 1fr;
  }
  .en-steps {
    grid-template-columns: 1fr 1fr;
    row-gap: 32px;
  }
  .en-steps li:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
  .en-about-grid > div:first-child,
  .en-about-grid > div:last-child {
    grid-column: 1 / -1;
  }
}
@media (max-width: 720px) {
  .en {
    --cx-header: 101px;
    font-size: 15.5px;
  }
  .en-head-in {
    flex-wrap: wrap;
    row-gap: 0;
    padding-top: 8px;
  }
  /* Navigation stays visible: a second row instead of a hidden menu. */
  .en-nav {
    order: 3;
    width: calc(100% + 2 * clamp(16px, 3vw, 40px));
    margin: 8px calc(-1 * clamp(16px, 3vw, 40px)) 0;
    padding: 0 clamp(16px, 3vw, 40px);
    border-top: 1px solid var(--line);
    justify-content: space-between;
    gap: 0;
  }
  .en-nav a {
    padding: 12px 4px;
    border: 0;
    border-bottom: 2px solid transparent;
  }
  .en-nav a[aria-current] {
    border-bottom-color: var(--ink);
  }
  .en-nav-n {
    display: none;
  }
  .en-lang {
    margin-left: 0;
    border: 0;
    min-height: 48px;
    padding: 0 4px;
  }
  .en-rowhead {
    grid-template-columns: 40px auto;
  }
  .en-rowhead-r {
    display: none;
  }
  .en-card,
  .en-chain {
    grid-column: 1 / -1;
    grid-row: auto;
  }
  .en-gridlines {
    grid-template-columns: repeat(4, 1fr);
  }
  .en-gridlines i:nth-child(n + 5) {
    display: none;
  }
  .en-thead {
    display: none;
  }
  .en-row {
    grid-template-columns: 40px minmax(0, 1fr);
    grid-template-areas: 'n main' 'n status';
    row-gap: 12px;
  }
  .en-row-n { grid-area: n; }
  .en-row-main { grid-area: main; }
  .en-row-status { grid-area: status; }
  .en-row-year {
    display: none;
  }
  .en-inline {
    padding-left: 40px;
  }
  .en-other a {
    grid-template-columns: 40px minmax(0, 1fr);
    gap: 4px 0;
  }
  .en-other .en-row-n { grid-column: 1; grid-row: 1 / span 3; }
  .en-other-name { grid-column: 2; }
  .en-other-body { grid-column: 2; }
  .en-other-meta { grid-column: 2; margin-top: 4px; }
  .en-rowhead-dark {
    grid-template-columns: 40px auto;
  }
  .en-focus-tabs {
    grid-column: 1 / -1;
    justify-self: stretch;
  }
  .en-focus-tabs button {
    flex: 1;
    padding: 12px 6px;
  }
  .en-mods,
  .en-flow {
    grid-template-columns: 1fr 1fr;
    row-gap: 16px;
  }
  .en-mods li:nth-child(3),
  .en-flow li:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
  .en-phones-3 figure:nth-child(2) {
    margin-top: 24px;
  }
  .en-steps {
    grid-template-columns: 1fr;
  }
  .en-steps li,
  .en-steps li + li {
    padding: 20px 0 0;
    border-left: 0;
  }
  .en-steps li + li {
    border-top: 1px solid var(--line);
  }
  .en-contact a {
    flex-direction: column;
    gap: 2px;
  }
  .en-contact a span:last-child {
    text-align: left;
  }
}
@media (prefers-reduced-motion: reduce) {
  .en-fade-enter-active,
  .en-fade-leave-active,
  .en-row,
  .en-row::before,
  .en-contact a {
    transition: none !important;
  }
}
</style>
