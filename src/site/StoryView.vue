<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useSiteShell } from './data.js'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'

const root = ref(null)
const footerRef = ref(null)
const timelineRef = ref(null)
const itemRefs = ref([])

const { t, toggleLang, theme, toggleTheme, cvHref } = useSiteShell(root)

const s = computed(() => t.value.story)
const caseIds = { TPHome: 'tphome', TPCloud: 'tpcloud', Grade: 'grade' }
const entries = computed(() => s.value.entries.map((e) => ({ ...e, caseId: caseIds[e.title] })))

const scrolled = ref(false)
const footerVisible = ref(false)
const showTopbarLinks = computed(() => !footerVisible.value)
const showTopbarBorder = computed(() => scrolled.value && !footerVisible.value)

// Scroll-driven vertical timeline spine fill + active milestone index
const spinePercent = ref(0)
const activeIdx = ref(0)

let raf = 0
let footerObserver = null

const updateTimeline = () => {
  scrolled.value = window.scrollY > 12

  const tl = timelineRef.value
  if (!tl) return
  const rect = tl.getBoundingClientRect()
  const focusY = window.innerHeight * 0.45

  // Progress along the vertical rail from first dot to last dot
  const raw = (focusY - rect.top) / Math.max(1, rect.height)
  spinePercent.value = Math.max(0, Math.min(100, raw * 100))

  // Highlight milestones reached by the focus line
  let reached = 0
  itemRefs.value.forEach((el, idx) => {
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.top <= focusY + 24) reached = idx
  })
  activeIdx.value = reached
}

const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => {
    updateTimeline()
    raf = 0
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  updateTimeline()

  const footEl = footerRef.value?.linksEl
  if (footEl && 'IntersectionObserver' in window) {
    footerObserver = new IntersectionObserver(
      ([entry]) => {
        footerVisible.value = entry.isIntersecting
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.05 },
    )
    footerObserver.observe(footEl)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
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
      <!-- Clean compact hero -->
      <section class="tl-hero">
        <h1 class="tl-title" data-reveal style="--cx-delay: 0.04s">{{ s.heading }}</h1>
        <p class="tl-sub" data-reveal style="--cx-delay: 0.08s">{{ s.subheading }}</p>
      </section>

      <!-- Vertical Scroll-Reactive Timeline -->
      <section class="tl-wrap" aria-label="Timeline">
        <div ref="timelineRef" class="tl-rail-container">
          <!-- Continuous background spine + live anecdotal-blue fill -->
          <div class="tl-spine" aria-hidden="true">
            <span class="tl-spine-fill" :style="{ height: `${spinePercent}%` }" />
          </div>

          <ol class="tl-list">
            <li
              v-for="(e, i) in entries"
              :key="e.title"
              :ref="(el) => (itemRefs[i] = el)"
              class="tl-item"
              :class="{
                passed: i <= activeIdx,
                current: i === activeIdx,
                milestone: Boolean(e.caseId),
              }"
            >
              <div class="tl-era" data-reveal>
                <span class="sw-mono">{{ e.era }}</span>
              </div>

              <div class="tl-node-col" aria-hidden="true">
                <span class="tl-dot" />
              </div>

              <div class="tl-content" data-reveal style="--cx-delay: 0.05s">
                <span class="tl-era-mobile sw-mono">{{ e.era }}</span>
                <h2>{{ e.title }}</h2>
                <p>{{ e.body }}</p>
                <router-link v-if="e.caseId" :to="`/${e.caseId}`" class="sw-link primary">
                  {{ s.readMore }}
                </router-link>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <div class="sw-divider" aria-hidden="true" />

      <section class="tl-closing-zone">
        <div class="tl-end" data-reveal>
          <p>{{ s.endLine }}</p>
          <router-link :to="{ path: '/', hash: '#work' }" class="sw-link primary">{{ s.seeWork }}</router-link>
        </div>

        <SiteFooter
          ref="footerRef"
          :looking="t.home.looking"
          :location="t.location"
          :cv-label="t.nav.cvLong"
          :cv-href="cvHref"
        />
      </section>
    </main>
  </div>
</template>

<style scoped>
.tl-hero {
  padding: clamp(52px, 8vw, 100px) 0 clamp(44px, 6vw, 76px);
  max-width: 680px;
}
.tl-crumbs {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--fg-3);
  margin-bottom: 22px;
}
.tl-crumbs a {
  color: var(--fg-2);
  text-decoration: none;
  transition: color 0.18s ease;
}
.tl-crumbs a:hover {
  color: var(--fg);
}
.tl-title {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(38px, 5.4vw, 64px);
  line-height: 1.02;
  letter-spacing: -0.038em;
  margin: 0 0 16px;
}
.tl-sub {
  margin: 0;
  font-size: clamp(16.5px, 1.4vw, 19px);
  color: var(--fg-2);
  max-width: 50ch;
}

/* Vertical Timeline */
.tl-wrap {
  padding: 16px 0 clamp(32px, 5vw, 64px);
}
.tl-rail-container {
  position: relative;
}
/* Spine positioned right down the center of the node column (210px era + 24px gap + 12px half-dot = 246px) */
.tl-spine {
  position: absolute;
  top: 10px;
  bottom: 18px;
  left: 245px;
  width: 1.5px;
  background: var(--line);
  overflow: hidden;
}
.tl-spine-fill {
  display: block;
  width: 100%;
  background: var(--accent);
  transition: height 0.14s linear;
}

.tl-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(44px, 6.5vw, 76px);
}

.tl-item {
  display: grid;
  grid-template-columns: 210px 24px minmax(0, 1fr);
  column-gap: 24px;
  align-items: start;
}

.tl-era {
  text-align: right;
  padding-top: 4px;
  color: var(--fg-3);
  transition: color 0.25s ease;
}
.tl-item.passed .tl-era {
  color: var(--fg-2);
}
.tl-item.current .tl-era {
  color: var(--fg);
}
.tl-era-mobile {
  display: none;
  color: var(--fg-3);
  margin-bottom: 6px;
}

.tl-node-col {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  padding-top: 8px;
}
.tl-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--bg);
  border: 1.5px solid var(--line);
  transition:
    border-color 0.28s ease,
    background-color 0.28s ease,
    transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.28s ease;
}
.tl-item.milestone .tl-dot {
  width: 11px;
  height: 11px;
}
.tl-item.passed .tl-dot {
  border-color: var(--accent);
}
.tl-item.current .tl-dot {
  background: var(--accent);
  border-color: var(--accent);
  transform: scale(1.22);
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 16%, transparent);
}

.tl-content {
  padding-left: 8px;
  max-width: 58ch;
}
.tl-content h2 {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(22px, 2.5vw, 30px);
  letter-spacing: -0.025em;
  line-height: 1.12;
  margin: 0 0 10px;
  color: var(--fg);
  transition: color 0.2s ease;
}
.tl-item.milestone .tl-content h2 {
  font-size: clamp(25px, 3vw, 34px);
}
.tl-content p {
  margin: 0 0 14px;
  color: var(--fg-2);
  font-size: 15.5px;
  line-height: 1.65;
}
.tl-content p:last-child {
  margin-bottom: 0;
}

.tl-closing-zone {
  min-height: calc(100svh - 56px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: clamp(48px, 7vh, 80px);
  box-sizing: border-box;
}
.tl-end {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 32px;
  padding: clamp(48px, 8vh, 96px) 0;
}
.tl-end p {
  margin: 0;
  font-family: var(--display);
  font-size: clamp(22px, 2.2vw, 28px);
  font-weight: 500;
  letter-spacing: -0.02em;
}

@media (max-width: 780px) {
  .tl-closing-zone {
    min-height: auto;
  }
  .tl-spine {
    left: 11px;
  }
  .tl-item {
    grid-template-columns: 24px minmax(0, 1fr);
    column-gap: 16px;
  }
  .tl-era {
    display: none;
  }
  .tl-era-mobile {
    display: block;
  }
  .tl-content {
    padding-left: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tl-spine-fill {
    height: 100% !important;
    transition: none !important;
  }
}
</style>
