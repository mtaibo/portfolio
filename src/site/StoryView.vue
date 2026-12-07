<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useSiteShell } from './data.js'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'

const root = ref(null)
const footerRef = ref(null)
const { t, toggleLang, theme, toggleTheme, cvHref } = useSiteShell(root)

const s = computed(() => t.value.story)
const caseIds = { TPHome: 'tphome', TPCloud: 'tpcloud', Grade: 'grade' }
const entries = computed(() => s.value.entries.map((e) => ({ ...e, caseId: caseIds[e.title] })))

const scrolled = ref(false)
const footerVisible = ref(false)
const showTopbarLinks = computed(() => !footerVisible.value)
const showTopbarBorder = computed(() => scrolled.value && !footerVisible.value)

let raf = 0
let footerObserver = null
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 12
    raf = 0
  })
}
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  const footEl = footerRef.value?.linksEl
  if (footEl && 'IntersectionObserver' in window) {
    footerObserver = new IntersectionObserver(
      ([entry]) => { footerVisible.value = entry.isIntersecting },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.05 },
    )
    footerObserver.observe(footEl)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  footerObserver?.disconnect()
})
</script>

<template>
  <div ref="root" class="cx-root sw" :data-theme="theme">
    <a class="cx-skip" href="#sw-story-main">{{ t.nav.skip }}</a>

    <SiteHeader
      :nav="t.nav"
      :name="t.name"
      :theme="theme"
      :cv-href="cvHref"
      :toggle-lang="toggleLang"
      :toggle-theme="toggleTheme"
      active-section="about"
      :show-links="showTopbarLinks"
      :bordered="showTopbarBorder"
    />

    <main id="sw-story-main" class="sw-wrap">
      <section class="st-hero">
        <nav class="st-crumbs sw-mono" aria-label="Breadcrumb" data-reveal>
          <router-link :to="{ path: '/', hash: '#about' }">{{ s.crumbBack }}</router-link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ s.heading }}</span>
        </nav>

        <h1 class="st-title" data-reveal style="--cx-delay: 0.04s">{{ s.heading }}</h1>
        <p class="st-sub" data-reveal style="--cx-delay: 0.08s">{{ s.subheading }}</p>

        <ol class="st-index" :aria-label="s.chaptersLabel" data-reveal style="--cx-delay: 0.12s">
          <li v-for="(e, i) in entries" :key="e.title">
            <a :href="`#ch-${i + 1}`">
              <span class="sw-mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ e.title }}</span>
            </a>
          </li>
        </ol>
      </section>

      <ol class="st-chapters">
        <li
          v-for="(e, i) in entries"
          :id="`ch-${i + 1}`"
          :key="e.title"
          class="st-chapter"
          data-anchor
        >
          <div class="st-when" data-reveal>
            <span class="sw-mono st-n">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="sw-mono">{{ e.era }}</span>
          </div>
          <div class="st-what" data-reveal style="--cx-delay: 0.06s">
            <h2>{{ e.title }}</h2>
            <p>{{ e.body }}</p>
            <router-link v-if="e.caseId" :to="`/${e.caseId}`" class="sw-link primary">{{ s.readMore }}</router-link>
          </div>
        </li>
      </ol>

      <div class="sw-divider" aria-hidden="true" />

      <section class="st-end" data-reveal>
        <p>{{ s.endLine }}</p>
        <router-link :to="{ path: '/', hash: '#work' }" class="sw-link primary">{{ s.seeWork }}</router-link>
      </section>
    </main>

    <SiteFooter
      ref="footerRef"
      :looking="t.home.looking"
      :location="t.location"
      :cv-label="t.nav.cv"
      :cv-href="cvHref"
      standalone
    />
  </div>
</template>

<style scoped>
.st-hero {
  padding: clamp(44px, 6vw, 84px) 0 clamp(40px, 5vw, 72px);
}
.st-crumbs {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--fg-3);
  margin-bottom: 24px;
}
.st-crumbs a { color: var(--fg-2); text-decoration: none; transition: color 0.18s ease; }
.st-crumbs a:hover { color: var(--fg); }

.st-title {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(40px, 6vw, 72px);
  line-height: 1.02;
  letter-spacing: -0.04em;
  margin: 0 0 16px;
}
.st-sub {
  margin: 0;
  font-size: clamp(17px, 1.5vw, 20px);
  color: var(--fg-2);
  max-width: 52ch;
}

.st-index {
  list-style: none;
  margin: clamp(32px, 5vw, 52px) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 28px;
  border-top: 1px solid var(--line);
}
.st-index a {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--fg-2);
  font-size: 14.5px;
  transition: color 0.18s ease, padding-left 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease;
}
.st-index a:hover {
  color: var(--fg);
  padding-left: 6px;
  border-bottom-color: var(--accent);
}
.st-index a span:first-child { color: var(--fg-3); padding-top: 2px; }

.st-chapters {
  list-style: none;
  margin: 0;
  padding: 0;
}
.st-chapter {
  display: grid;
  grid-template-columns: minmax(0, 0.34fr) minmax(0, 0.66fr);
  gap: clamp(20px, 4vw, 60px);
  padding: clamp(32px, 4.5vw, 56px) 0;
  border-top: 1px solid var(--line);
  align-items: start;
}
.st-when {
  display: flex;
  gap: 14px;
  align-items: baseline;
  color: var(--fg-3);
  padding-top: 6px;
}
.st-n { color: var(--accent); }
.st-what h2 {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(26px, 3vw, 38px);
  letter-spacing: -0.03em;
  line-height: 1.08;
  margin: 0 0 14px;
}
.st-what p {
  margin: 0 0 18px;
  color: var(--fg-2);
  font-size: 16px;
  line-height: 1.65;
  max-width: 58ch;
}
.st-what p:last-child { margin-bottom: 0; }

.st-end {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 16px 32px;
  padding-bottom: clamp(48px, 7vh, 80px);
}
.st-end p {
  margin: 0;
  font-family: var(--display);
  font-size: clamp(20px, 2vw, 26px);
  font-weight: 500;
  letter-spacing: -0.02em;
}

@media (max-width: 820px) {
  .st-index { grid-template-columns: 1fr 1fr; }
  .st-chapter { grid-template-columns: 1fr; gap: 12px; }
}
@media (max-width: 540px) {
  .st-index { grid-template-columns: 1fr; }
}
</style>
