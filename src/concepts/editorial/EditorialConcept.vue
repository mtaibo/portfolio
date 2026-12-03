<template>
  <div ref="root" class="cx-root ed" :data-theme="theme">
    <a class="cx-skip" href="#main">{{ c.nav.skip }}</a>

    <EdHeader :c="c" :theme="theme" :cv-href="cvHref" :toggle-lang="toggleLang" :toggle-theme="toggleTheme" local />

    <main id="main">
      <!-- Hero -->
      <section id="top" class="ed-hero ed-wrap" aria-labelledby="ed-title">
        <div class="ed-hero-text">
          <p class="ed-context" data-reveal>{{ c.role }}, {{ c.place }}</p>
          <h1 id="ed-title" class="ed-h1" data-reveal style="--cx-delay: 0.05s">
            <template v-for="(part, i) in c.statementParts" :key="i"><em v-if="i % 2 === 1">{{ part }}</em><template v-else>{{ part }}</template></template>
          </h1>
          <p class="ed-lede" data-reveal style="--cx-delay: 0.1s">{{ c.intro }}</p>

          <ul class="ed-elsewhere" :aria-label="c.nav.elsewhere" data-reveal style="--cx-delay: 0.14s">
            <li>
              <a :href="links.github" target="_blank" rel="noopener noreferrer" class="ed-gh">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path :d="githubPath" /></svg>
                <span>github.com/mtaibo</span>
              </a>
            </li>
            <li><a :href="links.mailto">{{ links.email }}</a></li>
            <li><a :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>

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

        <div class="ed-plate">
          <figure class="ed-frag ed-frag-b" data-reveal style="--cx-delay: 0.2s">
            <img :src="themed(m.tpcloud.listLight, m.tpcloud.listDark).src" :width="m.tpcloud.listLight.w" :height="m.tpcloud.listLight.h" :alt="altTpcloud" />
            <figcaption>TPCloud</figcaption>
          </figure>
          <figure class="ed-frag ed-frag-a" data-reveal style="--cx-delay: 0.1s">
            <img :src="m.grade.pass.src" :width="m.grade.pass.w" :height="m.grade.pass.h" :alt="altGrade" fetchpriority="high" class="ed-phone" />
            <figcaption>Grade</figcaption>
          </figure>
          <figure class="ed-frag ed-frag-c" data-reveal style="--cx-delay: 0.3s">
            <img :src="themed(m.tphome.planLight, m.tphome.planDark).src" :width="m.tphome.planLight.w" :height="m.tphome.planLight.h" :alt="altTphome" />
            <figcaption>TPHome</figcaption>
          </figure>
        </div>
      </section>

      <!-- Selected work -->
      <section id="work" class="ed-work" aria-labelledby="ed-work-title">
        <div class="ed-wrap">
          <div class="ed-section-head">
            <h2 id="ed-work-title">{{ l.selected }}</h2>
            <span class="ed-count">03</span>
          </div>
        </div>

        <!-- 01 Grade: the one dark spread in either theme, because the app itself is dark -->
        <article id="grade" class="ed-piece ed-spread" data-anchor aria-labelledby="ed-grade">
          <div class="ed-wrap ed-piece-grid ed-piece-grade">
            <div class="ed-piece-text" data-reveal>
              <p class="ed-piece-n"><span class="ed-piece-num">01</span> {{ c.disciplines.product.name }}</p>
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
                  <router-link v-if="link.internal" :to="caseHref(link.href)">{{ link.label }}</router-link>
                  <a v-else :href="link.href" :class="{ 'is-primary': link.primary }" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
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
              <img :src="themed(m.tpcloud.filesLight, m.tpcloud.filesDark).src" :width="m.tpcloud.filesLight.w" :height="m.tpcloud.filesLight.h" :alt="altTpcloud" loading="lazy" decoding="async" />
              <figcaption>TPCloud — Files, {{ lang === 'es' ? 'en el navegador' : 'in the browser' }}. {{ l.demo }}.</figcaption>
            </figure>
            <div class="ed-piece-text" data-reveal style="--cx-delay: 0.08s">
              <p class="ed-piece-n"><span class="ed-piece-num">02</span> {{ c.disciplines.systems.name }}</p>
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
                  <router-link v-if="link.internal" :to="caseHref(link.href)" :class="{ 'is-primary': link.primary }">{{ link.label }}</router-link>
                  <a v-else :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
                </li>
              </ul>
            </div>
          </div>
          <div class="ed-wrap">
            <div class="ed-paths" data-reveal>
              <div class="ed-paths-head">
                <p class="ed-paths-title">{{ p.tpcloud.pathsTitle }}</p>
                <p class="ed-paths-note">{{ p.tpcloud.pathsNote }}</p>
              </div>
              <dl class="ed-paths-list">
                <div v-for="item in p.tpcloud.paths" :key="item.path">
                  <dt><code>{{ item.path }}</code><span>{{ item.name }}</span></dt>
                  <dd>{{ item.body }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        <!-- 03 TPHome -->
        <article id="tphome" class="ed-piece ed-band" data-anchor aria-labelledby="ed-tphome">
          <div class="ed-wrap ed-piece-grid ed-piece-tphome">
            <div class="ed-piece-text" data-reveal>
              <p class="ed-piece-n"><span class="ed-piece-num">03</span> {{ c.disciplines.integration.name }}</p>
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
                  <router-link v-if="link.internal" :to="caseHref(link.href)" :class="{ 'is-primary': link.primary }">{{ link.label }}</router-link>
                  <a v-else :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
                </li>
              </ul>
            </div>
            <figure class="ed-plan" data-reveal style="--cx-delay: 0.08s">
              <img :src="m.tphome.planDark.src" :width="m.tphome.planDark.w" :height="m.tphome.planDark.h" :alt="altTphome" loading="lazy" decoding="async" />
              <figcaption>TPHome — {{ lang === 'es' ? 'el panel con el plano de casa' : "the panel's floor plan of the house" }}. {{ l.demo }}.</figcaption>
            </figure>
          </div>
          <div class="ed-wrap">
            <ol class="ed-layers" :aria-label="lang === 'es' ? 'Cómo se conectan las partes' : 'How the parts connect'" data-reveal>
              <li v-for="(layer, i) in p.tphome.layers" :key="layer.name">
                <span class="ed-layer-n" aria-hidden="true">{{ String.fromCharCode(97 + i) }}</span>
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
            <router-link :to="caseHref(item.href)">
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
          <router-link to="/story" class="ed-story">{{ c.about.story }}</router-link>
        </div>
      </section>
    </main>

    <EdFooter :c="c" :cv-href="cvHref" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { links, media as m, projectOrder } from '../data.js'
import { useEditorial } from './useEditorial.js'
import EdHeader from './EdHeader.vue'
import { githubPath } from './icons.js'
import EdFooter from './EdFooter.vue'

const root = ref(null)
const { c, lang, toggleLang, theme, toggleTheme, cvHref, themed } = useEditorial(root)
const p = computed(() => c.value.projects)
const l = computed(() => c.value.labels)
const gradeShots = computed(() => p.value.grade.screens.filter((s) => s.key !== 'grades'))
// Project pages live at /<id>, the same paths the content uses.
const caseHref = (href) => href

const altGrade = computed(() => (lang.value === 'es'
  ? 'Grade en un iPhone: la nota asegurada y lo que falta para aprobar Paradigmas de Programación'
  : 'Grade on an iPhone: the grade secured and what is still needed to pass a subject'))
const altTpcloud = computed(() => (lang.value === 'es'
  ? 'El explorador de archivos web de TPCloud con carpetas y documentos'
  : "TPCloud's web file browser with folders and documents"))
const altTphome = computed(() => (lang.value === 'es'
  ? 'El plano de la casa en el panel de TPHome, con luces y persianas'
  : "The house's floor plan in TPHome's panel, with lights and blinds"))

onMounted(() => {
  // Fetch the other theme's screenshots once the page is idle, so switching never shows an empty frame.
  const warm = () => [m.tpcloud.listLight, m.tpcloud.listDark, m.tpcloud.filesLight, m.tpcloud.filesDark, m.tphome.planLight]
    .forEach(({ src }) => { const img = new Image(); img.decoding = 'async'; img.src = src })
  ;(window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500)))(warm)
})
</script>
