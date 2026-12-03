<template>
  <div ref="root" class="cx-root ed" :data-theme="theme">
    <a class="cx-skip" href="#main">{{ c.nav.skip }}</a>
    <EdHeader :c="c" :theme="theme" :cv-href="cvHref" :toggle-lang="toggleLang" :toggle-theme="toggleTheme" />

    <main id="main">
      <section class="ed-wrap es-hero" aria-labelledby="es-title">
        <nav class="ec-crumbs" aria-label="Breadcrumb" data-reveal>
          <router-link :to="{ path: HOME, hash: '#about' }">{{ c.labels.about }}</router-link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ s.heading }}</span>
        </nav>
        <h1 id="es-title" class="es-title" data-reveal style="--cx-delay: 0.04s">{{ s.heading }}</h1>
        <p class="es-sub" data-reveal style="--cx-delay: 0.08s">{{ s.subheading }}</p>
        <ol class="es-index" :aria-label="lang === 'es' ? 'Capítulos' : 'Chapters'" data-reveal style="--cx-delay: 0.12s">
          <li v-for="(e, i) in entries" :key="e.title">
            <a :href="`#ch-${i + 1}`"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ e.title }}</a>
          </li>
        </ol>
      </section>

      <ol class="ed-wrap es-chapters">
        <li
          v-for="(e, i) in entries"
          :id="`ch-${i + 1}`"
          :key="e.title"
          class="es-chapter"
          :class="{ 'is-work': e.caseId }"
          data-anchor
        >
          <div class="es-when" data-reveal>
            <span class="es-n">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="es-era">{{ e.era }}</span>
          </div>
          <div class="es-what" data-reveal style="--cx-delay: 0.05s">
            <h2>{{ e.title }}</h2>
            <p>{{ e.body }}</p>
            <router-link v-if="e.caseId" :to="caseRoute(e.caseId)" class="es-case">{{ lang === 'es' ? 'Leer el caso' : 'Read the case study' }}</router-link>
          </div>
        </li>
      </ol>

      <nav class="ed-wrap es-end" :aria-label="c.labels.selected">
        <p class="es-end-line">{{ lang === 'es' ? 'Lo que he construido, proyecto a proyecto.' : 'What I have built, project by project.' }}</p>
        <router-link :to="{ path: HOME, hash: '#work' }" class="es-end-link">{{ c.labels.seeWork }}</router-link>
      </nav>
    </main>

    <EdFooter :c="c" :cv-href="cvHref" />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { content } from '../../content/index.js'
import { useEditorial, HOME, caseRoute } from './useEditorial.js'
import EdHeader from './EdHeader.vue'
import EdFooter from './EdFooter.vue'

const root = ref(null)
const { c, lang, toggleLang, theme, toggleTheme, cvHref } = useEditorial(root)
const s = computed(() => content[lang.value === 'es' ? 'es' : 'en'].story)

// The site's story ends with TPCloud; Grade came after it (started Oct 2026, on the App Store since 10 Nov 2026).
const grade = {
  en: { era: 'Autumn 2026', title: 'Grade', body: 'In October 2026 I started Grade, a native app for iPhone, Mac and Apple Watch that tells you what you need on the final, and released it on the App Store in November.' },
  es: { era: 'Otoño de 2026', title: 'Grade', body: 'En octubre de 2026 empecé Grade, una app nativa para iPhone, Mac y Apple Watch que te dice qué necesitas en el final, y la publiqué en el App Store en noviembre.' },
}
const caseIds = { TPHome: 'tphome', TPCloud: 'tpcloud', Grade: 'grade' }
const entries = computed(() => [...s.value.entries, grade[lang.value === 'es' ? 'es' : 'en']]
  .map((e) => ({ ...e, caseId: caseIds[e.title] })))
</script>

<style scoped>
/* Builds on editorial.css; the breadcrumb shares the case pages' look. */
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

.es-hero {
  padding-top: clamp(28px, 4vw, 56px);
  padding-bottom: clamp(56px, 7vw, 104px);
}
.es-title {
  margin: clamp(40px, 6vw, 88px) 0 0;
  font-size: clamp(56px, 9vw, 136px);
  line-height: 0.9;
  letter-spacing: -0.045em;
  font-weight: 600;
}
.es-sub {
  margin: 22px 0 0;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(26px, 2.8vw, 40px);
  line-height: 1.1;
  color: var(--accent);
  max-width: 20em;
  text-wrap: balance;
}
.es-index {
  list-style: none;
  margin: clamp(40px, 5vw, 64px) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  border-top: 1px solid var(--rule-strong);
}
.es-index a {
  display: grid;
  grid-template-columns: 36px 1fr;
  padding: 12px 0;
  border-bottom: 1px solid var(--rule);
  font-size: 15px;
  transition: color 0.2s ease, padding 0.3s ease;
}
.es-index a:hover {
  color: var(--accent);
  padding-left: 6px;
}
.es-index span {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--fg-3);
  padding-top: 2px;
}

/* Chapters: when on the left, what on the right, with a thin line through time. */
.es-chapters {
  list-style: none;
  margin: 0 auto;
  padding-bottom: clamp(48px, 6vw, 96px);
}
.es-chapter {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: clamp(16px, 2vw, 32px);
  padding: clamp(28px, 3.5vw, 48px) 0 clamp(36px, 4.5vw, 64px);
  border-top: 1px solid var(--rule);
}
.es-chapter.is-work {
  border-top-color: var(--rule-strong);
}
.es-when {
  grid-column: 1 / span 4;
  display: flex;
  gap: 14px;
  align-items: baseline;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--fg-3);
}
.es-n {
  color: var(--accent);
}
.es-what {
  grid-column: 5 / -1;
}
.es-what h2 {
  margin: 0;
  font-size: clamp(32px, 3.6vw, 52px);
  line-height: 1;
  letter-spacing: -0.035em;
  font-weight: 600;
}
.es-chapter.is-work .es-what h2 {
  font-size: clamp(40px, 4.6vw, 68px);
}
.es-what p {
  margin: 18px 0 0;
  max-width: 36em;
  font-size: clamp(18px, 1.45vw, 21px);
  line-height: 1.55;
  color: var(--fg-2);
}
.es-case {
  display: inline-block;
  margin-top: 18px;
  font-weight: 600;
  font-size: 15px;
  color: var(--accent);
  background-image: linear-gradient(var(--accent-2), var(--accent-2));
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 100% 1px;
  padding-bottom: 2px;
}
.es-case:hover {
  color: var(--fg);
}

.es-end {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px 32px;
  padding-top: clamp(36px, 4.5vw, 64px);
  padding-bottom: clamp(56px, 7vw, 104px);
  border-top: 1px solid var(--rule-strong);
}
.es-end-line {
  margin: 0;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(26px, 2.8vw, 40px);
  line-height: 1.1;
}
.es-end-link {
  font-size: clamp(20px, 1.8vw, 26px);
  font-weight: 600;
  color: var(--accent);
  background-image: linear-gradient(var(--accent-2), var(--accent-2));
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 100% 1px;
  padding-bottom: 3px;
}
.es-end-link:hover {
  color: var(--fg);
}

@media (max-width: 960px) {
  .es-index {
    grid-template-columns: 1fr 1fr;
  }
  .es-when {
    grid-column: 1 / -1;
    margin-bottom: 14px;
  }
  .es-what {
    grid-column: 1 / -1;
  }
}
@media (max-width: 560px) {
  .es-index {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .es-index a {
    transition: none !important;
  }
}
</style>
