<template>
  <div ref="root" class="cx-root pr">
    <a class="cx-skip" href="#main">{{ c.nav.skip }}</a>

    <!-- Navigation -->
    <header class="pr-nav" :class="{ 'is-open': menuOpen }">
      <div class="pr-wrap pr-nav-in">
        <a href="#top" class="pr-brand" @click="menuOpen = false">
          <span class="pr-brand-dot" aria-hidden="true"></span>{{ c.name }}
        </a>
        <nav class="pr-links" :aria-label="c.nav.menu">
          <a href="#work" :aria-current="active === 'work' ? 'true' : undefined">{{ c.nav.work }}</a>
          <a href="#about" :aria-current="active === 'about' ? 'true' : undefined">{{ c.nav.about }}</a>
          <a :href="links.cv">{{ c.nav.cv }}</a>
          <button type="button" class="pr-lang" :aria-label="c.nav.lang" @click="toggleLang">{{ c.nav.langShort }}</button>
          <a href="#contact" class="pr-btn pr-btn-ink pr-btn-sm">{{ c.nav.contact }}</a>
        </nav>
        <button ref="menuButton" type="button" class="pr-burger" :aria-expanded="menuOpen" aria-controls="pr-sheet" :aria-label="menuOpen ? c.nav.close : c.nav.menu" @click="toggleMenu">
          <span></span><span></span>
        </button>
      </div>
      <div id="pr-sheet" class="pr-sheet" :class="{ 'is-open': menuOpen }" :inert="!menuOpen || undefined" @keydown.esc="closeMenu(true)">
        <div class="pr-wrap">
          <a href="#work" @click="closeMenu()">{{ c.nav.work }}</a>
          <a href="#about" @click="closeMenu()">{{ c.nav.about }}</a>
          <a :href="links.cv" @click="closeMenu()">{{ c.nav.cv }}</a>
          <a href="#contact" @click="closeMenu()">{{ c.nav.contact }}</a>
          <button type="button" @click="toggleLang">{{ c.nav.lang }}</button>
        </div>
      </div>
    </header>

    <main id="main">
      <!-- Hero -->
      <section id="top" class="pr-hero" aria-labelledby="pr-title">
        <div class="pr-wrap pr-hero-grid">
          <div class="pr-hero-text">
            <p class="pr-kicker" data-reveal>{{ c.role }} · {{ c.place }}</p>
            <h1 id="pr-title" class="pr-h1" data-reveal style="--cx-delay: 0.05s">{{ c.statement }}</h1>
            <p class="pr-lede" data-reveal style="--cx-delay: 0.1s">{{ c.intro }}</p>
            <div class="pr-cta" data-reveal style="--cx-delay: 0.15s">
              <a href="#work" class="pr-btn pr-btn-ink">{{ l.seeWork }}</a>
              <a href="#contact" class="pr-textlink">{{ l.getInTouch }}</a>
            </div>
          </div>

          <div class="pr-hero-visual" data-reveal style="--cx-delay: 0.1s">
            <div class="pr-stage" :data-focus="heroFocus">
              <div class="pr-art pr-art-tpcloud" :class="artClass('tpcloud')">
                <div class="pr-window">
                  <div class="pr-window-bar" aria-hidden="true"><span></span><span></span><span></span><em>tpcloud.local/store</em></div>
                  <img :src="m.tpcloud.filesLight.src" :width="m.tpcloud.filesLight.w" :height="m.tpcloud.filesLight.h" :alt="alt.tpcloud" fetchpriority="high" />
                </div>
              </div>
              <div class="pr-art pr-art-tphome" :class="artClass('tphome')">
                <div class="pr-tile">
                  <img :src="m.tphome.planDark.src" :width="m.tphome.planDark.w" :height="m.tphome.planDark.h" :alt="alt.tphome" />
                </div>
              </div>
              <div class="pr-art pr-art-grade" :class="artClass('grade')">
                <img :src="m.grade.pass.src" :width="m.grade.pass.w" :height="m.grade.pass.h" :alt="alt.grade" class="pr-phone" fetchpriority="high" />
              </div>
            </div>
            <div class="pr-seg" role="tablist" :aria-label="l.selected" @keydown="onSegKey">
              <button
                v-for="id in projectOrder"
                :id="`pr-seg-${id}`"
                :key="id"
                type="button"
                role="tab"
                :aria-selected="heroFocus === id"
                :tabindex="heroFocus === id ? 0 : -1"
                aria-controls="pr-seg-panel"
                @click="heroFocus = id"
              >{{ p[id].name }}</button>
            </div>
            <p id="pr-seg-panel" class="pr-seg-caption" role="tabpanel" :aria-labelledby="`pr-seg-${heroFocus}`" aria-live="polite">
              <strong>{{ p[heroFocus].name }}</strong> — {{ p[heroFocus].kind }}. <a :href="`#${heroFocus}`">{{ l.readMore }}</a>
            </p>
          </div>
        </div>

        <ul class="pr-wrap pr-proof" data-reveal>
          <li v-for="id in projectOrder" :key="id">
            <span class="pr-proof-status"><i :class="`pr-dot-${id}`" aria-hidden="true"></i>{{ p[id].status }}</span>
            <a :href="`#${id}`">{{ p[id].name }}</a>
            <span class="pr-proof-kind">{{ c.disciplines[p[id].discipline].name }}</span>
          </li>
        </ul>
      </section>

      <div id="work" data-anchor>
        <!-- Grade -->
        <section id="grade" class="pr-sec pr-grade" aria-labelledby="pr-grade-title">
          <div class="pr-wrap">
            <header class="pr-sec-head pr-center" data-reveal>
              <img :src="m.grade.icon.src" width="76" height="76" alt="" class="pr-app-icon" loading="lazy" />
              <p class="pr-sec-label">Grade · {{ c.disciplines.product.name }}</p>
              <h2 id="pr-grade-title" class="pr-h2">{{ p.grade.line }}</h2>
              <p class="pr-sec-lede">{{ p.grade.summary }}</p>
              <div class="pr-cta pr-cta-center">
                <a :href="links.appStore" class="pr-btn pr-btn-light" target="_blank" rel="noopener noreferrer">{{ p.grade.links[0].label }}</a>
                <a :href="links.gradeSite" class="pr-textlink" target="_blank" rel="noopener noreferrer">{{ p.grade.links[1].label }}</a>
              </div>
            </header>

            <div class="pr-demo" data-reveal>
              <div class="pr-demo-tabs" role="tablist" :aria-label="l.store" @keydown="onScreenKey">
                <button
                  v-for="(s, i) in p.grade.screens"
                  :id="`pr-screen-${s.key}`"
                  :key="s.key"
                  type="button"
                  role="tab"
                  :aria-selected="screen === i"
                  :tabindex="screen === i ? 0 : -1"
                  aria-controls="pr-screen-panel"
                  @click="screen = i"
                >
                  <span class="pr-demo-n">0{{ i + 1 }}</span>
                  <span class="pr-demo-label">{{ s.label }}</span>
                  <span class="pr-demo-caption">{{ s.caption }}</span>
                </button>
              </div>
              <div id="pr-screen-panel" class="pr-demo-phone" role="tabpanel" :aria-labelledby="`pr-screen-${p.grade.screens[screen].key}`">
                <img
                  v-for="(s, i) in p.grade.screens"
                  :key="s.key"
                  :src="m.grade[s.key].src"
                  :width="m.grade[s.key].w"
                  :height="m.grade[s.key].h"
                  :alt="i === screen ? `Grade — ${s.label}: ${s.caption}` : ''"
                  :aria-hidden="i !== screen"
                  :class="{ 'is-on': i === screen }"
                  class="pr-phone"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p class="pr-demo-mcap" aria-hidden="true">{{ p.grade.screens[screen].caption }}</p>
            </div>

            <ul class="pr-chips pr-chips-center" data-reveal>
              <li v-for="f in p.grade.facts" :key="f">{{ f }}</li>
            </ul>
            <p class="pr-footnote pr-center">{{ l.store }} · {{ p.grade.version }} · {{ p.grade.stack.join(' · ') }}</p>
          </div>
        </section>

        <!-- TPCloud -->
        <section id="tpcloud" class="pr-sec pr-tpcloud" aria-labelledby="pr-tpcloud-title">
          <div class="pr-wrap">
            <header class="pr-sec-head pr-split" data-reveal>
              <div>
                <p class="pr-sec-label">TPCloud · {{ c.disciplines.systems.name }}</p>
                <h2 id="pr-tpcloud-title" class="pr-h2">{{ p.tpcloud.line }}</h2>
              </div>
              <div>
                <p class="pr-sec-lede">{{ p.tpcloud.summary }}</p>
                <div class="pr-cta">
                  <router-link to="/tpcloud" class="pr-btn pr-btn-ink">{{ p.tpcloud.links[0].label }}</router-link>
                  <a :href="links.tpcloudSite" class="pr-textlink" target="_blank" rel="noopener noreferrer">{{ p.tpcloud.links[1].label }}</a>
                  <a :href="links.tpcloudRepo" class="pr-textlink" target="_blank" rel="noopener noreferrer">{{ p.tpcloud.links[2].label }}</a>
                </div>
              </div>
            </header>

            <div class="pr-cloud" data-reveal>
              <div class="pr-scheme" role="radiogroup" :aria-label="lang === 'es' ? 'Apariencia de la interfaz' : 'Interface appearance'">
                <button v-for="s in ['light', 'dark']" :key="s" type="button" role="radio" :aria-checked="scheme === s" @click="scheme = s">{{ l[s] }}</button>
              </div>
              <div class="pr-window pr-window-lg" :class="{ 'is-dark': scheme === 'dark' }">
                <div class="pr-window-bar" aria-hidden="true"><span></span><span></span><span></span><em>tpcloud.local/store</em></div>
                <div class="pr-swap">
                  <img :src="m.tpcloud.filesLight.src" :width="m.tpcloud.filesLight.w" :height="m.tpcloud.filesLight.h" :alt="scheme === 'light' ? alt.tpcloud : ''" :class="{ 'is-on': scheme === 'light' }" loading="lazy" decoding="async" />
                  <img :src="m.tpcloud.filesDark.src" :width="m.tpcloud.filesDark.w" :height="m.tpcloud.filesDark.h" :alt="scheme === 'dark' ? alt.tpcloud : ''" :class="{ 'is-on': scheme === 'dark' }" loading="lazy" decoding="async" />
                </div>
              </div>
              <div class="pr-cloud-phone">
                <div class="pr-swap">
                  <img :src="m.tpcloud.phoneLight.src" :width="m.tpcloud.phoneLight.w" :height="m.tpcloud.phoneLight.h" alt="" :class="{ 'is-on': scheme === 'light' }" loading="lazy" decoding="async" />
                  <img :src="m.tpcloud.phoneDark.src" :width="m.tpcloud.phoneDark.w" :height="m.tpcloud.phoneDark.h" alt="" :class="{ 'is-on': scheme === 'dark' }" loading="lazy" decoding="async" />
                </div>
              </div>
              <p class="pr-footnote">{{ l.demo }}</p>
            </div>

            <div class="pr-cloud-facts">
              <ul class="pr-modules" data-reveal>
                <li v-for="mod in p.tpcloud.modules" :key="mod.name">
                  <strong>{{ mod.name }}</strong>
                  <span>{{ mod.body }}</span>
                </li>
              </ul>
              <figure class="pr-latency" data-reveal>
                <figcaption>{{ p.tpcloud.latency.note }}</figcaption>
                <div class="pr-bar">
                  <span class="pr-bar-label">{{ lang === 'es' ? 'En casa' : 'At home' }}</span>
                  <span class="pr-bar-track"><i style="width: 8.9%"></i></span>
                  <span class="pr-bar-value">{{ p.tpcloud.latency.home }}</span>
                </div>
                <div class="pr-bar">
                  <span class="pr-bar-label">{{ lang === 'es' ? 'Por internet' : 'Over the internet' }}</span>
                  <span class="pr-bar-track"><i style="width: 100%" class="is-far"></i></span>
                  <span class="pr-bar-value">{{ p.tpcloud.latency.away }}</span>
                </div>
              </figure>
            </div>
          </div>
        </section>

        <!-- TPHome -->
        <section id="tphome" class="pr-sec pr-tphome" aria-labelledby="pr-tphome-title">
          <div class="pr-wrap">
            <header class="pr-sec-head pr-split" data-reveal>
              <div>
                <p class="pr-sec-label">TPHome · {{ c.disciplines.integration.name }}</p>
                <h2 id="pr-tphome-title" class="pr-h2">{{ p.tphome.line }}</h2>
              </div>
              <div>
                <p class="pr-sec-lede">{{ p.tphome.summary }}</p>
                <div class="pr-cta">
                  <router-link to="/tphome" class="pr-btn pr-btn-light">{{ p.tphome.links[0].label }}</router-link>
                  <a :href="links.tphomeRepo" class="pr-textlink" target="_blank" rel="noopener noreferrer">{{ p.tphome.links[1].label }}</a>
                </div>
              </div>
            </header>

            <div class="pr-home" data-reveal>
              <div class="pr-window pr-window-dark">
                <div class="pr-window-bar" aria-hidden="true"><span></span><span></span><span></span><em>tpcloud.local/home</em></div>
                <img :src="m.tphome.mapDark.src" :width="m.tphome.mapDark.w" :height="m.tphome.mapDark.h" :alt="alt.tphome" loading="lazy" decoding="async" />
              </div>

              <div class="pr-press">
                <p class="pr-press-title">{{ lang === 'es' ? 'Lo que pasa al pulsar' : 'What happens on a press' }}</p>
                <ol class="pr-layers" :class="{ 'is-running': running }">
                  <li v-for="(layer, i) in p.tphome.layers" :key="layer.name" :class="{ 'is-lit': step >= i, 'is-now': step === i }">
                    <span class="pr-layer-dot" aria-hidden="true"></span>
                    <div>
                      <strong>{{ layer.name }}</strong> <span class="pr-mono">{{ layer.tech }}</span>
                      <p>{{ layer.body }}</p>
                    </div>
                  </li>
                </ol>
                <div class="pr-press-row">
                  <button type="button" class="pr-btn pr-btn-amber" :disabled="running" @click="press">
                    {{ blind === 0 ? l.press : blind === 1 ? l.pressAgain : (lang === 'es' ? 'Volver a abrir' : 'Open it again') }}
                  </button>
                  <div class="pr-blind" role="status" aria-live="polite">
                    <span class="pr-blind-shade" aria-hidden="true"><i :style="{ height: `${100 - blindPos}%` }"></i></span>
                    <span>{{ blindLabel }}</span>
                  </div>
                </div>
                <p class="pr-footnote">{{ lang === 'es' ? 'Simplificado, con la regla real: la primera pulsación hacia abajo para al 20 %, la segunda cierra.' : 'Simplified, with the real rule: the first press down stops at 20 %, the second closes.' }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Capabilities -->
      <section class="pr-sec pr-caps" aria-labelledby="pr-caps-title">
        <div class="pr-wrap">
          <h2 id="pr-caps-title" class="pr-h2 pr-h2-sm" data-reveal>{{ l.capabilities }}</h2>
          <ul class="pr-caps-list">
            <li v-for="(d, key, i) in c.disciplines" :key="key" data-reveal :style="{ '--cx-delay': `${0.06 * i}s` }">
              <span class="pr-caps-n">0{{ i + 1 }}</span>
              <h3>{{ d.name }}</h3>
              <p>{{ d.body }}</p>
              <a :href="`#${d.proof}`" class="pr-caps-proof">
                <span>{{ l.proof }}</span> {{ p[d.proof].name }}
              </a>
            </li>
          </ul>

          <div class="pr-more" data-reveal>
            <h3 class="pr-more-title">{{ l.other }}</h3>
            <ul>
              <li v-for="item in c.other" :key="item.href">
                <router-link :to="item.href">
                  <strong>{{ item.name }}</strong>
                  <span>{{ item.body }}</span>
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- About + contact -->
      <section id="about" class="pr-sec pr-about" aria-labelledby="pr-about-title">
        <div class="pr-wrap pr-about-grid">
          <div data-reveal>
            <p class="pr-sec-label">{{ l.about }}</p>
            <h2 id="pr-about-title" class="pr-h2">{{ c.about.heading }}</h2>
            <p v-for="(para, i) in c.about.body" :key="i" class="pr-about-p">{{ para }}</p>
          </div>
          <div id="contact" class="pr-contact" data-anchor data-reveal style="--cx-delay: 0.08s">
            <p class="pr-sec-label">{{ l.contact }}</p>
            <p class="pr-contact-looking">{{ c.looking }}</p>
            <a :href="links.mailto" class="pr-contact-mail">{{ links.email }}</a>
            <div class="pr-cta">
              <a :href="links.mailto" class="pr-btn pr-btn-light">{{ l.email }}</a>
              <a :href="links.cv" class="pr-btn pr-btn-ghost">{{ c.nav.cv }}</a>
              <a :href="links.github" class="pr-textlink" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a :href="links.linkedin" class="pr-textlink" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
        <footer class="pr-wrap pr-foot">
          <span>© 2026 Miguel Taibo · {{ l.location }}</span>
          <ConceptSwitch current="product" :label="`${l.prototype} · ${l.compare}`" :all="l.allConcepts" />
        </footer>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { links, media as m, projectOrder } from '../data.js'
import { useActiveSection, useConcept } from '../useConcept.js'
import ConceptSwitch from '../ConceptSwitch.vue'

const root = ref(null)
const { c, lang, toggleLang } = useConcept({ root, background: '#f4f4f1' })
const p = computed(() => c.value.projects)
const l = computed(() => c.value.labels)

const alt = computed(() => (lang.value === 'es'
  ? {
      grade: 'Grade en un iPhone: la nota asegurada y lo que falta para aprobar',
      tpcloud: 'El explorador de archivos de TPCloud en el navegador',
      tphome: 'El plano de la casa en el panel de TPHome, con luces y persianas',
    }
  : {
      grade: 'Grade on an iPhone: the grade secured and what is still needed to pass',
      tpcloud: "TPCloud's file browser in the browser",
      tphome: "The house's floor plan in TPHome's panel, with lights and blinds",
    }))

const active = ref('')
useActiveSection(['work', 'about', 'contact'], active)

// Hero: one artifact at a time can come forward.
const heroFocus = ref('grade')
const artClass = (id) => ({ 'is-focus': heroFocus.value === id, 'is-back': heroFocus.value !== id })
function rovingKeys(e, list, index, set, prefix) {
  const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
  let next
  if (e.key in keys) next = (index + keys[e.key] + list.length) % list.length
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = list.length - 1
  else return
  e.preventDefault()
  set(next)
  nextTick(() => document.getElementById(`${prefix}${list[next]}`)?.focus())
}
const onSegKey = (e) => rovingKeys(e, projectOrder, projectOrder.indexOf(heroFocus.value), (i) => { heroFocus.value = projectOrder[i] }, 'pr-seg-')

// Grade: a sequence of real screens.
const screen = ref(0)
const onScreenKey = (e) => {
  const keys = p.value.grade.screens.map((s) => s.key)
  rovingKeys(e, keys, screen.value, (i) => { screen.value = i }, 'pr-screen-')
}

// TPCloud: the same interface in light and dark.
const scheme = ref('light')

// TPHome: one press through every layer, with the real rule for a blind going down.
const step = ref(-1)
const running = ref(false)
const blind = ref(0) // 0 open, 1 stopped at 20 %, 2 closed
const blindPos = ref(100)
const timers = []
const blindLabel = computed(() => {
  const es = lang.value === 'es'
  if (running.value) return es ? 'Moviéndose…' : 'Moving…'
  if (blind.value === 0) return es ? 'Persiana abierta · 100 %' : 'Blind open · 100 %'
  if (blind.value === 1) return es ? 'Parada al 20 %' : 'Stopped at 20 %'
  return es ? 'Cerrada · 0 %' : 'Closed · 0 %'
})
function press() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const target = blind.value === 0 ? 1 : blind.value === 1 ? 2 : 0
  const pos = [100, 20, 0][target]
  if (reduced) {
    step.value = 3
    blind.value = target
    blindPos.value = pos
    return
  }
  running.value = true
  step.value = 0
  ;[1, 2, 3].forEach((s) => timers.push(setTimeout(() => { step.value = s }, s * 380)))
  timers.push(setTimeout(() => { blindPos.value = pos }, 3 * 380))
  timers.push(setTimeout(() => { blind.value = target; running.value = false }, 3 * 380 + 700))
}
onBeforeUnmount(() => timers.forEach(clearTimeout))

// Mobile sheet
const menuOpen = ref(false)
const menuButton = ref(null)
function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) nextTick(() => document.querySelector('#pr-sheet a')?.focus())
}
function closeMenu(returnFocus = false) {
  menuOpen.value = false
  if (returnFocus) menuButton.value?.focus()
}
</script>

<style scoped>
.pr {
  --light: #f4f4f1;
  --light-2: #e8e8e3;
  --ink: #0e0e10;
  --ink-2: #48484d;
  --muted: #6a6a6f;
  --line: #d9d9d3;
  --dark: #0a0a0b;
  --dark-2: #161618;
  --on-dark: #f5f5f2;
  --on-dark-2: #a1a1a6;
  --grade: #3b8cff;
  --cloud: #0a74f0;
  --home: #ffb01f;
  --cx-header: 64px;
  --cx-focus: var(--cloud);
  --display: 'Switzer', 'Inter', system-ui, sans-serif;
  --sans: 'Inter', system-ui, sans-serif;
  --mono: 'JetBrains Mono', ui-monospace, monospace;
  background: var(--light);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 17px;
  line-height: 1.5;
}
.pr-wrap {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 40px);
}
:where(.pr) a {
  color: inherit;
  text-decoration: none;
}
.pr-mono {
  font-family: var(--mono);
  font-size: 12px;
  opacity: 0.75;
}

/* Buttons and links */
.pr-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 22px;
  border-radius: 999px;
  font: 500 15px/1 var(--sans);
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
}
.pr-btn:active {
  transform: scale(0.97);
}
.pr-btn-sm {
  min-height: 36px;
  padding: 0 16px;
  font-size: 14px;
}
.pr-btn-ink {
  background: var(--ink);
  color: var(--light);
}
.pr-btn-ink:hover {
  background: #2a2a2e;
}
.pr-btn-light {
  background: var(--on-dark);
  color: var(--ink);
}
.pr-btn-light:hover {
  background: #fff;
}
.pr-btn-ghost {
  border-color: #3a3a3e;
  color: var(--on-dark);
}
.pr-btn-ghost:hover {
  border-color: var(--on-dark);
}
.pr-btn-amber {
  background: var(--home);
  color: #1b1405;
}
.pr-btn-amber:hover {
  background: #ffc14f;
}
.pr-btn:disabled {
  opacity: 0.55;
  cursor: progress;
}
.pr-textlink {
  font-weight: 500;
  font-size: 15px;
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 100% 1px;
  padding-bottom: 2px;
  transition: opacity 0.2s ease;
}
.pr-textlink:hover {
  opacity: 0.7;
}
.pr-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 24px;
  margin-top: 32px;
}
.pr-cta-center {
  justify-content: center;
}

/* ───────── Nav ───────── */
.pr-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--light) 84%, transparent);
  -webkit-backdrop-filter: saturate(1.6) blur(16px);
  backdrop-filter: saturate(1.6) blur(16px);
  border-bottom: 1px solid color-mix(in srgb, var(--line) 70%, transparent);
}
.pr-nav-in {
  height: var(--cx-header);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pr-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 600 17px/1 var(--display);
  letter-spacing: -0.01em;
}
.pr-brand-dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: var(--ink);
}
.pr-links {
  display: flex;
  align-items: center;
  gap: 28px;
  font-size: 15px;
}
.pr-links > a:not(.pr-btn) {
  position: relative;
  color: var(--ink-2);
  transition: color 0.2s ease;
}
.pr-links > a:not(.pr-btn):hover,
.pr-links > a[aria-current] {
  color: var(--ink);
}
.pr-links > a[aria-current]::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -9px;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background: currentColor;
}
.pr-lang {
  font: 500 12px/1 var(--mono);
  color: var(--ink-2);
  background: none;
  border: 0;
  padding: 8px 0;
  cursor: pointer;
}
.pr-lang:hover {
  color: var(--ink);
}
.pr-burger {
  display: none;
  width: 44px;
  height: 44px;
  margin-right: -10px;
  background: none;
  border: 0;
  cursor: pointer;
  position: relative;
}
.pr-burger span {
  position: absolute;
  left: 12px;
  right: 12px;
  height: 1.5px;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 0.3s ease;
}
.pr-burger span:first-child {
  top: 18px;
}
.pr-burger span:last-child {
  top: 25px;
}
.pr-nav.is-open .pr-burger span:first-child {
  transform: translateY(3.5px) rotate(45deg);
}
.pr-nav.is-open .pr-burger span:last-child {
  transform: translateY(-3.5px) rotate(-45deg);
}
.pr-sheet {
  display: none;
}

/* ───────── Hero ───────── */
.pr-hero {
  padding-top: clamp(40px, 6vw, 88px);
}
.pr-hero-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}
.pr-kicker {
  font-size: 14px;
  color: var(--muted);
  margin: 0 0 20px;
}
.pr-h1 {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(42px, 4.7vw, 70px);
  line-height: 1;
  letter-spacing: -0.035em;
  margin: 0;
  text-wrap: balance;
}
.pr-lede {
  font-size: clamp(17px, 1.4vw, 20px);
  color: var(--ink-2);
  margin: 24px 0 0;
  max-width: 32em;
}

.pr-stage {
  position: relative;
  aspect-ratio: 7 / 5.4;
  border-radius: 28px;
  background:
    linear-gradient(160deg, #e9e9e4 0%, #dedfd9 100%);
  overflow: hidden;
  isolation: isolate;
}
.pr-art {
  position: absolute;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.5s ease, filter 0.5s ease;
}
.pr-art.is-back {
  opacity: 0.8;
  filter: saturate(0.5);
}
.pr-art.is-focus {
  z-index: 5;
  opacity: 1;
}
.pr-art-tpcloud {
  top: 9%;
  left: 18%;
  width: 76%;
  z-index: 1;
}
.pr-art-tpcloud.is-focus {
  transform: translateY(-2%) scale(1.02);
}
.pr-art-tphome {
  right: 5%;
  bottom: 7%;
  width: 34%;
  z-index: 2;
}
.pr-art-tphome.is-focus {
  transform: translateY(-6%);
}
.pr-art-grade {
  left: 6%;
  top: 22%;
  width: 26%;
  z-index: 3;
}
.pr-art-grade.is-focus {
  transform: translateY(-3%) scale(1.03);
}
.pr-window {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 0 rgb(0 0 0 / 0.04), 0 30px 60px -30px rgb(20 20 30 / 0.35), 0 0 0 1px rgb(0 0 0 / 0.06);
}
.pr-window-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 12px;
  background: #f3f3f5;
  border-bottom: 1px solid #e4e4e8;
}
.pr-window-bar span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #d4d4d9;
}
.pr-window-bar em {
  font: 400 11px/1 var(--mono);
  font-style: normal;
  color: #8a8a90;
  margin: 0 auto;
  transform: translateX(-20px);
}
.pr-window img {
  width: 100%;
}
.pr-tile {
  border-radius: 16px;
  overflow: hidden;
  background: #000;
  box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.6);
}
.pr-phone {
  border-radius: 12.5% / 5.95%;
  box-shadow: 0 40px 70px -30px rgb(0 0 0 / 0.55);
}
.pr-seg {
  display: flex;
  gap: 4px;
  margin: 18px auto 0;
  padding: 4px;
  width: max-content;
  max-width: 100%;
  border-radius: 999px;
  background: var(--light-2);
}
.pr-seg button {
  min-height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ink-2);
  font: 500 14px/1 var(--sans);
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease;
}
.pr-seg button[aria-selected='true'] {
  background: #fff;
  color: var(--ink);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
}
.pr-seg-caption {
  text-align: center;
  font-size: 14px;
  color: var(--muted);
  margin: 12px 0 0;
  min-height: 2.6em;
}
.pr-seg-caption strong {
  color: var(--ink);
  font-weight: 600;
}
.pr-seg-caption a {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.pr-proof {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: clamp(48px, 6vw, 88px);
  margin-bottom: 0;
  padding-top: 24px;
  padding-bottom: clamp(56px, 7vw, 96px);
  list-style: none;
  border-top: 1px solid var(--line);
}
.pr-proof li {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.pr-proof-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--muted);
}
.pr-proof-status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
.pr-dot-grade { background: var(--grade); }
.pr-dot-tpcloud { background: var(--cloud); }
.pr-dot-tphome { background: var(--home); }
.pr-proof a {
  font: 600 22px/1.2 var(--display);
  letter-spacing: -0.02em;
}
.pr-proof a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}
.pr-proof-kind {
  font-size: 15px;
  color: var(--ink-2);
}

/* ───────── Sections ───────── */
.pr-sec {
  padding: clamp(80px, 10vw, 152px) 0;
}
.pr-sec-head {
  margin-bottom: clamp(48px, 6vw, 80px);
}
.pr-center {
  text-align: center;
}
.pr-center .pr-sec-lede {
  margin-left: auto;
  margin-right: auto;
}
.pr-split {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 24px clamp(32px, 5vw, 72px);
  align-items: end;
}
.pr-split .pr-cta {
  margin-top: 24px;
}
.pr-sec-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--muted);
  margin: 0 0 14px;
}
.pr-h2 {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(38px, 5vw, 72px);
  line-height: 1.02;
  letter-spacing: -0.035em;
  margin: 0;
  text-wrap: balance;
}
.pr-h2-sm {
  font-size: clamp(32px, 3.6vw, 52px);
}
.pr-sec-lede {
  font-size: clamp(17px, 1.4vw, 20px);
  color: var(--ink-2);
  margin: 20px 0 0;
  max-width: 34em;
}
.pr-split .pr-sec-lede {
  margin-top: 0;
}
.pr-footnote {
  font-size: 13px;
  color: var(--muted);
  margin: 18px 0 0;
}
.pr-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  margin: 48px 0 0;
  padding: 0;
}
.pr-chips-center {
  justify-content: center;
}
.pr-chips li {
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid #2a2a2e;
  color: #d6d6d9;
}

/* Grade */
.pr-grade {
  background: radial-gradient(120% 70% at 50% 0%, #11151d 0%, var(--dark) 60%);
  color: var(--on-dark);
  --cx-focus: var(--on-dark);
}
.pr-grade .pr-sec-label,
.pr-grade .pr-footnote {
  color: var(--on-dark-2);
}
.pr-grade .pr-sec-lede {
  color: #c8c8cc;
}
.pr-app-icon {
  width: 76px;
  height: 76px;
  margin: 0 auto 22px;
  border-radius: 22.5%;
}
.pr-demo {
  display: grid;
  grid-template-columns: 5fr 4fr;
  gap: clamp(32px, 6vw, 96px);
  align-items: center;
  max-width: 1000px;
  margin: 0 auto;
}
.pr-demo-tabs {
  display: flex;
  flex-direction: column;
  border-top: 1px solid #26262a;
}
.pr-demo-tabs button {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 2px 0;
  text-align: left;
  padding: 20px 4px;
  border: 0;
  border-bottom: 1px solid #26262a;
  background: none;
  color: var(--on-dark-2);
  font: inherit;
  cursor: pointer;
  transition: color 0.25s ease;
}
.pr-demo-tabs button:hover {
  color: var(--on-dark);
}
.pr-demo-n {
  grid-row: 1 / span 2;
  font: 400 12px/1.9 var(--mono);
}
.pr-demo-label {
  font: 600 22px/1.2 var(--display);
  letter-spacing: -0.02em;
}
.pr-demo-caption {
  font-size: 15px;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, opacity 0.3s ease, margin 0.3s ease;
}
.pr-demo-tabs button[aria-selected='true'] {
  color: var(--on-dark);
}
.pr-demo-tabs button[aria-selected='true'] .pr-demo-n {
  color: var(--grade);
}
.pr-demo-tabs button[aria-selected='true'] .pr-demo-caption {
  max-height: 4em;
  opacity: 1;
  margin-top: 6px;
  color: #c8c8cc;
}
.pr-demo-phone {
  display: grid;
  max-width: 340px;
  width: 100%;
  justify-self: center;
}
.pr-demo-phone img {
  grid-area: 1 / 1;
  width: 100%;
  opacity: 0;
  transform: scale(0.985);
  transition: opacity 0.45s ease, transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.pr-demo-phone img.is-on {
  opacity: 1;
  transform: none;
}

.pr-demo-mcap {
  display: none;
  margin: 0;
  text-align: center;
  font-size: 15px;
  color: #c8c8cc;
  min-height: 3em;
}

/* TPCloud */
.pr-tpcloud {
  background: linear-gradient(180deg, #eceff1 0%, var(--light) 100%);
}
.pr-cloud {
  position: relative;
  padding-right: 12%;
}
.pr-scheme {
  position: absolute;
  top: -56px;
  right: 0;
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: #dfe3e6;
  z-index: 3;
}
.pr-scheme button {
  min-height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: 999px;
  background: none;
  font: 500 13px/1 var(--sans);
  color: var(--ink-2);
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
}
.pr-scheme button[aria-checked='true'] {
  background: #fff;
  color: var(--ink);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
}
.pr-window-lg {
  border-radius: 16px;
  transition: background-color 0.4s ease;
}
.pr-window-lg .pr-window-bar {
  height: 34px;
  transition: background-color 0.4s ease, border-color 0.4s ease;
}
.pr-window-lg.is-dark,
.pr-window-lg.is-dark .pr-window-bar {
  background: #1c1c1e;
  border-color: #2c2c2e;
}
.pr-swap {
  display: grid;
}
.pr-swap img {
  grid-area: 1 / 1;
  width: 100%;
  opacity: 0;
  transition: opacity 0.45s ease;
}
.pr-swap img.is-on {
  opacity: 1;
}
.pr-cloud-phone {
  position: absolute;
  right: 0;
  bottom: -8%;
  width: 22%;
  border-radius: 36px;
  padding: 8px;
  background: #111;
  box-shadow: 0 40px 70px -30px rgb(0 0 0 / 0.5);
}
.pr-cloud-phone .pr-swap {
  border-radius: 28px;
  overflow: hidden;
}
.pr-cloud-facts {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(32px, 5vw, 72px);
  margin-top: clamp(72px, 8vw, 112px);
}
.pr-modules {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px 32px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pr-modules li {
  border-top: 1px solid var(--line);
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.pr-modules strong {
  font: 600 19px/1.2 var(--display);
}
.pr-modules span {
  color: var(--ink-2);
  font-size: 15px;
}
.pr-latency {
  margin: 0;
  padding: 24px;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 0 0 1px rgb(0 0 0 / 0.05);
}
.pr-latency figcaption {
  font-size: 15px;
  color: var(--ink-2);
  margin-bottom: 20px;
}
.pr-bar {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas: 'label value' 'track track';
  gap: 6px 12px;
  margin-top: 14px;
  font-size: 14px;
}
.pr-bar-label { grid-area: label; color: var(--muted); }
.pr-bar-value { grid-area: value; font-family: var(--mono); font-size: 13px; }
.pr-bar-track {
  grid-area: track;
  height: 8px;
  border-radius: 999px;
  background: var(--light-2);
  overflow: hidden;
}
.pr-bar-track i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--cloud);
}
.pr-bar-track i.is-far {
  background: #b9bec4;
}

/* TPHome */
.pr-tphome {
  background: #12100c;
  color: var(--on-dark);
  --cx-focus: var(--home);
}
.pr-tphome .pr-sec-label,
.pr-tphome .pr-footnote {
  color: #a69f92;
}
.pr-tphome .pr-sec-lede {
  color: #cfc9bd;
}
.pr-home {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
}
.pr-window-dark {
  background: #000;
  box-shadow: 0 0 0 1px #2a261f, 0 40px 80px -40px rgb(0 0 0 / 0.8);
}
.pr-window-dark .pr-window-bar {
  background: #16140f;
  border-color: #2a261f;
}
.pr-window-dark .pr-window-bar span {
  background: #3a352c;
}
.pr-window-dark .pr-window-bar em {
  color: #8a8376;
}
.pr-press {
  padding: 28px;
  border-radius: 20px;
  background: #1b1812;
  box-shadow: 0 0 0 1px #2a261f;
}
.pr-press-title {
  font: 600 19px/1.2 var(--display);
  margin: 0 0 20px;
}
.pr-layers {
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
}
.pr-layers li {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 12px;
  padding-bottom: 18px;
  position: relative;
  color: #8f887b;
  transition: color 0.3s ease;
}
.pr-layers li:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 18px;
  bottom: 2px;
  width: 1.5px;
  background: #3a352c;
}
.pr-layers li.is-lit:not(:last-child)::before {
  background: linear-gradient(var(--home), var(--home)) no-repeat top / 100% 100%, #3a352c;
}
.pr-layers strong {
  color: #e9e3d6;
  font-weight: 600;
}
.pr-layers li.is-lit {
  color: #cfc9bd;
}
.pr-layers p {
  margin: 2px 0 0;
  font-size: 14px;
}
.pr-layer-dot {
  width: 16px;
  height: 16px;
  margin-top: 3px;
  border-radius: 50%;
  border: 1.5px solid #4a443a;
  background: #1b1812;
  position: relative;
  z-index: 1;
  transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.pr-layers li.is-lit .pr-layer-dot {
  border-color: var(--home);
  background: var(--home);
}
.pr-layers li.is-now .pr-layer-dot {
  box-shadow: 0 0 0 5px rgb(255 176 31 / 0.18);
}
.pr-press-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 8px;
}
.pr-blind {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #cfc9bd;
}
.pr-blind-shade {
  width: 26px;
  height: 32px;
  border-radius: 4px;
  border: 1.5px solid #4a443a;
  background: #2b261c;
  overflow: hidden;
  display: flex;
  align-items: flex-start;
}
.pr-blind-shade i {
  display: block;
  width: 100%;
  background: repeating-linear-gradient(#cfc9bd 0 3px, #8f887b 3px 4px);
  transition: height 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Capabilities */
.pr-caps-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(24px, 3vw, 40px);
  margin: clamp(40px, 5vw, 64px) 0 0;
  padding: 0;
  list-style: none;
}
.pr-caps-list li {
  display: flex;
  flex-direction: column;
  padding-top: 20px;
  border-top: 2px solid var(--ink);
}
.pr-caps-n {
  font: 400 12px/1 var(--mono);
  color: var(--muted);
}
.pr-caps-list h3 {
  font: 600 clamp(24px, 2.2vw, 30px)/1.1 var(--display);
  letter-spacing: -0.025em;
  margin: 16px 0 12px;
}
.pr-caps-list p {
  color: var(--ink-2);
  margin: 0 0 20px;
  font-size: 16px;
}
.pr-caps-proof {
  margin-top: auto;
  display: inline-flex;
  gap: 8px;
  align-items: baseline;
  font-weight: 600;
}
.pr-caps-proof span {
  font-weight: 400;
  color: var(--muted);
  font-size: 14px;
}
.pr-caps-proof:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.pr-more {
  margin-top: clamp(64px, 8vw, 112px);
}
.pr-more-title {
  font-size: 15px;
  font-weight: 500;
  color: var(--muted);
  margin: 0 0 16px;
}
.pr-more ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pr-more a {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
  padding: 20px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 0 0 1px rgb(0 0 0 / 0.05);
  transition: box-shadow 0.25s ease, transform 0.25s ease;
}
.pr-more a:hover {
  box-shadow: 0 0 0 1px rgb(0 0 0 / 0.12), 0 16px 32px -20px rgb(0 0 0 / 0.25);
  transform: translateY(-2px);
}
.pr-more strong {
  font: 600 18px/1.2 var(--display);
}
.pr-more span {
  font-size: 14px;
  color: var(--ink-2);
}

/* About + contact */
.pr-about {
  background: var(--dark);
  color: var(--on-dark);
  padding-bottom: 32px;
  --cx-focus: var(--on-dark);
}
.pr-about .pr-sec-label {
  color: var(--on-dark-2);
}
.pr-about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(40px, 6vw, 96px);
}
.pr-about-p {
  color: #c8c8cc;
  margin: 20px 0 0;
  max-width: 32em;
}
.pr-contact {
  padding: clamp(24px, 3vw, 40px);
  border-radius: 24px;
  background: var(--dark-2);
  box-shadow: 0 0 0 1px #26262a;
  align-self: start;
}
.pr-contact-looking {
  font: 600 clamp(24px, 2.4vw, 32px)/1.15 var(--display);
  letter-spacing: -0.02em;
  margin: 0;
}
.pr-contact-mail {
  display: inline-block;
  margin-top: 16px;
  font-size: 17px;
  color: #c8c8cc;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: #4a4a4f;
}
.pr-contact-mail:hover {
  color: var(--on-dark);
}
.pr-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  margin-top: clamp(80px, 10vw, 136px);
  padding-top: 20px;
  border-top: 1px solid #26262a;
  font-size: 13px;
  color: var(--on-dark-2);
}

/* ───────── Responsive ───────── */
@media (max-width: 980px) {
  .pr-hero-grid,
  .pr-split,
  .pr-demo,
  .pr-home,
  .pr-cloud-facts,
  .pr-about-grid {
    grid-template-columns: 1fr;
  }
  .pr-hero-visual {
    max-width: 680px;
  }
  .pr-split {
    align-items: start;
  }
  .pr-demo-phone {
    grid-row: 1;
    max-width: 300px;
  }
  .pr-caps-list,
  .pr-more ul {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 760px) {
  .pr {
    --cx-header: 56px;
    font-size: 16px;
  }
  .pr-links {
    display: none;
  }
  .pr-burger {
    display: block;
  }
  .pr-sheet {
    display: block;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--light);
    border-bottom: 1px solid var(--line);
    box-shadow: 0 24px 40px -24px rgb(0 0 0 / 0.25);
    opacity: 0;
    transform: translateY(-8px);
    visibility: hidden;
    transition: opacity 0.25s ease, transform 0.25s ease, visibility 0s linear 0.25s;
  }
  .pr-sheet.is-open {
    opacity: 1;
    transform: none;
    visibility: visible;
    transition: opacity 0.25s ease, transform 0.25s ease;
  }
  .pr-sheet .pr-wrap {
    display: flex;
    flex-direction: column;
    padding-top: 8px;
    padding-bottom: 16px;
  }
  .pr-sheet a,
  .pr-sheet button {
    font: 600 22px/1 var(--display);
    text-align: left;
    padding: 16px 0;
    border: 0;
    border-bottom: 1px solid var(--line);
    background: none;
    color: var(--ink);
    cursor: pointer;
  }
  .pr-sheet button {
    font: 500 15px/1 var(--sans);
    border-bottom: 0;
    color: var(--ink-2);
  }
  .pr-stage {
    border-radius: 20px;
  }
  .pr-proof {
    grid-template-columns: 1fr;
    gap: 18px;
  }
  .pr-proof li {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 2px 12px;
  }
  .pr-proof-status {
    grid-column: 1 / -1;
  }
  .pr-proof-kind {
    text-align: right;
    font-size: 14px;
    align-self: center;
  }
  .pr-proof a {
    font-size: 20px;
  }
  .pr-demo-tabs {
    flex-direction: row;
    overflow-x: auto;
    gap: 8px;
    border: 0;
    margin: 0 calc(-1 * clamp(16px, 4vw, 40px));
    padding: 0 clamp(16px, 4vw, 40px);
    scrollbar-width: none;
  }
  .pr-demo-tabs button {
    display: block;
    flex: 0 0 auto;
    padding: 10px 16px;
    border: 1px solid #2a2a2e;
    border-radius: 999px;
  }
  .pr-demo-tabs button[aria-selected='true'] {
    background: var(--on-dark);
    color: var(--ink);
    border-color: var(--on-dark);
  }
  .pr-demo-n,
  .pr-demo-caption {
    display: none;
  }
  .pr-demo-label {
    font: 500 15px/1 var(--sans);
  }
  .pr-demo-phone {
    max-width: 260px;
  }
  .pr-demo-mcap {
    display: block;
  }
  .pr-cloud {
    padding-right: 0;
    padding-bottom: 0;
  }
  .pr-scheme {
    position: static;
    width: max-content;
    margin: 0 0 14px auto;
  }
  .pr-cloud-phone {
    display: none;
  }
  .pr-modules {
    grid-template-columns: 1fr;
    gap: 18px;
  }
  .pr-press {
    padding: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pr-art,
  .pr-demo-phone img,
  .pr-swap img,
  .pr-layers li,
  .pr-layer-dot,
  .pr-blind-shade i,
  .pr-sheet,
  .pr-more a {
    transition: none !important;
  }
  .pr-art.is-focus,
  .pr-more a:hover {
    transform: none !important;
  }
}
</style>
