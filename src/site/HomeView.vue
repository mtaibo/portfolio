<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { links } from '../concepts/data.js'
import { useActiveSection } from '../concepts/useConcept.js'
import { githubPath, linkedinPath } from './icons.js'
import { siteMedia, useSiteShell } from './data.js'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'

const root = ref(null)
const heroLinksRef = ref(null)
const footerRef = ref(null)

const { t, toggleLang, theme, toggleTheme, cvHref, themed } = useSiteShell(root)

const scrolled = ref(false)
const heroLinksPassed = ref(false)
const footerLinksVisible = ref(false)
const activeSection = ref('top')
useActiveSection(['top', 'work', 'about', 'contact'], activeSection)

const showTopbarLinks = computed(() => heroLinksPassed.value && !footerLinksVisible.value)
const showTopbarBorder = computed(() => scrolled.value && !footerLinksVisible.value)

let raf = 0
let heroObserver = null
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

  if ('IntersectionObserver' in window) {
    if (heroLinksRef.value) {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          heroLinksPassed.value = !entry.isIntersecting && entry.boundingClientRect.bottom <= 64
        },
        { rootMargin: '-56px 0px 0px 0px', threshold: 0 },
      )
      heroObserver.observe(heroLinksRef.value)
    }

    const footEl = footerRef.value?.linksEl
    if (footEl) {
      footerObserver = new IntersectionObserver(
        ([entry]) => {
          footerLinksVisible.value = entry.isIntersecting
        },
        { rootMargin: '0px 0px 40px 0px', threshold: 0.05 },
      )
      footerObserver.observe(footEl)
    }
  }

  // Warm alternate theme screenshots once idle so toggling theme never flickers.
  const warm = () => [
    siteMedia.tpcloud.filesLight,
    siteMedia.tpcloud.filesDark,
    siteMedia.tpcloud.loginLight,
    siteMedia.tpcloud.loginDark,
    siteMedia.tphome.mapLight,
    siteMedia.tphome.mapDark,
  ].forEach(({ src }) => {
    const img = new Image()
    img.decoding = 'async'
    img.src = src
  })
  ;(window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500)))(warm)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  heroObserver?.disconnect()
  footerObserver?.disconnect()
})

// Grade hover focus across the 3 floating phones
const hoveredPhone = ref(null)

// TPCloud route explorer (desktop-only full screenshots in fixed 16:9 browser window)
const tpcIdx = ref(1)
const tpcActive = computed(() => t.value.projects.tpcloud.routes[tpcIdx.value] ?? t.value.projects.tpcloud.routes[1])
const tpcImg = computed(() => {
  const v = tpcActive.value.view
  if (v === 'login') return themed(siteMedia.tpcloud.loginLight, siteMedia.tpcloud.loginDark)
  if (v === 'home') return themed(siteMedia.tphome.mapLight, siteMedia.tphome.mapDark)
  return themed(siteMedia.tpcloud.filesLight, siteMedia.tpcloud.filesDark)
})

// TPHome full panel + continuous 4-node hardware-to-UI signal track
const tphIdx = ref(0)
const tphActive = computed(() => t.value.projects.tphome.steps[tphIdx.value] ?? t.value.projects.tphome.steps[0])
const tphImg = computed(() => themed(siteMedia.tphome.mapLight, siteMedia.tphome.mapDark))
const tphProgress = computed(() => `${(tphIdx.value / (t.value.projects.tphome.steps.length - 1)) * 100}%`)
</script>

<template>
  <div ref="root" class="cx-root sw" :data-theme="theme">
    <a class="cx-skip" href="#sw-main">{{ t.nav.skip }}</a>

    <SiteHeader
      :nav="t.nav"
      :name="t.name"
      :theme="theme"
      :cv-href="cvHref"
      :toggle-lang="toggleLang"
      :toggle-theme="toggleTheme"
      :active-section="activeSection"
      :show-links="showTopbarLinks"
      :bordered="showTopbarBorder"
      local
    />

    <main id="sw-main" class="sw-wrap">
      <!-- ZONE 1: HERO -->
      <section id="top" class="sw-zone sw-hero">
        <div class="sw-hero-inner">
          <p class="sw-context" data-reveal>{{ t.home.context }}</p>
          <h1 class="sw-h1" data-reveal style="--cx-delay: 0.06s">{{ t.home.statement }}</h1>
          <p class="sw-intro" data-reveal style="--cx-delay: 0.12s">{{ t.home.intro }}</p>

          <div ref="heroLinksRef" class="sw-hero-links" data-reveal style="--cx-delay: 0.18s">
            <a :href="links.github" target="_blank" rel="noopener noreferrer" class="sw-link-icon">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path :d="githubPath" fill="currentColor" /></svg>
              <span>GitHub</span>
            </a>
            <a :href="links.linkedin" target="_blank" rel="noopener noreferrer" class="sw-link-icon">
              <svg viewBox="0 0 16 16" width="13.5" height="13.5" aria-hidden="true"><path :d="linkedinPath" fill="currentColor" /></svg>
              <span>LinkedIn</span>
            </a>
            <a :href="cvHref" target="_blank" rel="noopener" class="sw-link-icon">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9.5 1.75H4.25A1.25 1.25 0 0 0 3 3v10a1.25 1.25 0 0 0 1.25 1.25h7.5A1.25 1.25 0 0 0 13 13V5.25L9.5 1.75Z" />
                <path d="M9.25 1.75v3.5h3.5M5.5 8.5h5M5.5 11h3.5" />
              </svg>
              <span>{{ t.nav.cv }}</span>
            </a>
            <a :href="links.mailto" class="sw-link-icon">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="3.25" width="12" height="9.5" rx="1.4" />
                <path d="m2.5 4.25 5.5 4.2 5.5-4.2" />
              </svg>
              <span>{{ links.email }}</span>
            </a>
          </div>
        </div>
      </section>

      <div class="sw-divider" aria-hidden="true" />

      <!-- WORK ZONES -->
      <section id="work">
        <!-- ZONE 2: GRADE -->
        <article id="grade" class="sw-zone" data-anchor>
          <div class="sw-rail-grid">
            <div class="sw-rail" data-reveal>
              <div class="sw-proj-head">
                <img :src="siteMedia.grade.icon.src" width="42" height="42" alt="" class="sw-icon" />
                <div>
                  <h2 class="sw-h2">{{ t.projects.grade.name }}</h2>
                  <p class="sw-sub">{{ t.projects.grade.status }}</p>
                </div>
              </div>
              <span class="sw-mono sw-plat-tag">{{ t.projects.grade.platforms }}</span>
              <p class="sw-stand">{{ t.projects.grade.line }}</p>
              <p class="sw-body">{{ t.projects.grade.body }}</p>
              <p class="sw-mono sw-stack">{{ t.projects.grade.stack.join(' · ') }}</p>
              <div class="sw-actions">
                <template v-for="l in t.projects.grade.homeLinks" :key="l.label">
                  <router-link v-if="l.internal" :to="l.href" class="sw-link">{{ l.label }}</router-link>
                  <a v-else :href="l.href" target="_blank" rel="noopener noreferrer" class="sw-link" :class="{ primary: l.primary }">{{ l.label }}</a>
                </template>
              </div>
            </div>

            <div class="sw-stage">
              <div class="sw-phones" @mouseleave="hoveredPhone = null">
                <figure
                  v-for="(phone, i) in t.projects.grade.phones"
                  :key="phone.key"
                  class="sw-phone-fig"
                  data-reveal="media"
                  :style="{ '--cx-delay': `${0.08 * i}s` }"
                  @mouseenter="hoveredPhone = i"
                >
                  <div
                    class="sw-phone-lift"
                    :class="{
                      'is-center': i === 1,
                      'is-hovered': hoveredPhone === i,
                      'is-dimmed': hoveredPhone !== null && hoveredPhone !== i,
                    }"
                  >
                    <div class="sw-phone-shell">
                      <img
                        :src="siteMedia.grade[phone.key].src"
                        :width="siteMedia.grade[phone.key].w"
                        :height="siteMedia.grade[phone.key].h"
                        :alt="`Grade — ${phone.label}`"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption class="sw-phone-cap">
                      <strong>{{ phone.label }}</strong>
                      <span>{{ phone.sub }}</span>
                    </figcaption>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </article>

        <div class="sw-divider" aria-hidden="true" />

        <!-- ZONE 3: TPCLOUD -->
        <article id="tpcloud" class="sw-zone" data-anchor>
          <div class="sw-rail-grid sw-rail-flip">
            <div class="sw-stage">
              <div class="sw-browser" data-reveal="media" style="--cx-delay: 0.08s">
                <div class="sw-browser-bar">
                  <span class="sw-browser-dots" aria-hidden="true"><i /><i /><i /></span>
                  <span class="sw-browser-url sw-mono">
                    <i class="sw-url-dot" aria-hidden="true" />
                    cloud.migueltaibo.com<span class="sw-url-path">{{ tpcActive.path }}</span>
                  </span>
                </div>
                <div class="sw-browser-body">
                  <img
                    :key="tpcImg.src"
                    :src="tpcImg.src"
                    :width="tpcImg.w"
                    :height="tpcImg.h"
                    :alt="`TPCloud — ${tpcActive.name}`"
                    class="sw-browser-shot"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div class="sw-quiet-strip" data-reveal style="--cx-delay: 0.14s">
                <div class="sw-strip-tabs" role="tablist" aria-label="TPCloud routes">
                  <button
                    v-for="(r, i) in t.projects.tpcloud.routes"
                    :key="r.path"
                    type="button"
                    role="tab"
                    class="sw-mono"
                    :aria-selected="tpcIdx === i"
                    :class="{ active: tpcIdx === i }"
                    @mouseenter="tpcIdx = i"
                    @click="tpcIdx = i"
                  >
                    {{ r.path }}
                  </button>
                </div>
                <p class="sw-strip-note">{{ tpcActive.note }}</p>
              </div>
            </div>

            <div class="sw-rail" data-reveal>
              <h2 class="sw-h2">{{ t.projects.tpcloud.name }}</h2>
              <p class="sw-sub">{{ t.projects.tpcloud.discipline }} · {{ t.projects.tpcloud.status }}</p>
              <p class="sw-stand">{{ t.projects.tpcloud.line }}</p>
              <p class="sw-body">{{ t.projects.tpcloud.body }}</p>
              <p class="sw-mono sw-stack">{{ t.projects.tpcloud.stack.join(' · ') }}</p>
              <div class="sw-actions">
                <template v-for="l in t.projects.tpcloud.homeLinks" :key="l.label">
                  <router-link v-if="l.internal" :to="l.href" class="sw-link" :class="{ primary: l.primary }">{{ l.label }}</router-link>
                  <a v-else :href="l.href" target="_blank" rel="noopener noreferrer" class="sw-link">{{ l.label }}</a>
                </template>
              </div>
            </div>
          </div>
        </article>

        <div class="sw-divider" aria-hidden="true" />

        <!-- ZONE 4: TPHOME -->
        <article id="tphome" class="sw-zone" data-anchor>
          <div class="sw-rail-grid">
            <div class="sw-rail" data-reveal>
              <h2 class="sw-h2">{{ t.projects.tphome.name }}</h2>
              <p class="sw-sub">{{ t.projects.tphome.discipline }} · {{ t.projects.tphome.status }}</p>
              <p class="sw-stand">{{ t.projects.tphome.line }}</p>
              <p class="sw-body">{{ t.projects.tphome.body }}</p>
              <p class="sw-mono sw-stack">{{ t.projects.tphome.stack.join(' · ') }}</p>
              <div class="sw-actions">
                <template v-for="l in t.projects.tphome.homeLinks" :key="l.label">
                  <router-link v-if="l.internal" :to="l.href" class="sw-link" :class="{ primary: l.primary }">{{ l.label }}</router-link>
                  <a v-else :href="l.href" target="_blank" rel="noopener noreferrer" class="sw-link">{{ l.label }}</a>
                </template>
              </div>
            </div>

            <div class="sw-stage">
              <div class="sw-shot-wrap" data-reveal="media" style="--cx-delay: 0.08s">
                <img :src="tphImg.src" :width="tphImg.w" :height="tphImg.h" alt="TPHome full control panel inside TPCloud" class="sw-shot" loading="lazy" decoding="async" />
              </div>

              <div class="sw-signal-box" data-reveal style="--cx-delay: 0.14s">
                <div class="sw-track-rail" aria-hidden="true">
                  <span class="sw-track-fill" :style="{ width: tphProgress }" />
                </div>
                <div class="sw-signal-nodes" role="tablist" aria-label="TPHome architecture layers">
                  <button
                    v-for="(step, i) in t.projects.tphome.steps"
                    :key="step.name"
                    type="button"
                    role="tab"
                    class="sw-sig-node"
                    :aria-selected="tphIdx === i"
                    :class="{ active: tphIdx === i, passed: i <= tphIdx }"
                    @mouseenter="tphIdx = i"
                    @click="tphIdx = i"
                  >
                    <span class="sw-sig-dot" aria-hidden="true" />
                    <span class="sw-sig-name">{{ step.name }}</span>
                    <span class="sw-mono sw-sig-tech">{{ step.tech }}</span>
                  </button>
                </div>
                <p class="sw-strip-note">{{ tphActive.note }}</p>
              </div>
            </div>
          </div>
        </article>
      </section>

      <div class="sw-divider" aria-hidden="true" />

      <!-- ZONE 5: OTHER WORK -->
      <section class="sw-zone">
        <div class="sw-rail-grid sw-rail-top">
          <div class="sw-rail" data-reveal>
            <h2 class="sw-h2-sm">{{ t.home.otherHeading }}</h2>
          </div>
          <div class="sw-stage">
            <div class="sw-rows">
              <router-link
                v-for="(item, i) in t.other"
                :key="item.name"
                :to="item.href"
                class="sw-row"
                data-reveal
                :style="{ '--cx-delay': `${0.08 * i}s` }"
              >
                <div class="sw-row-head">
                  <strong>{{ item.name }}</strong>
                  <span class="sw-mono sw-muted">{{ item.meta }}</span>
                </div>
                <p class="sw-row-body">{{ item.body }}</p>
              </router-link>
            </div>
          </div>
        </div>
      </section>

      <div class="sw-divider" aria-hidden="true" />

      <!-- ZONE 6: ABOUT + CONTACT -->
      <section id="about" class="sw-zone sw-end-zone" data-anchor>
        <div class="sw-rail-grid sw-rail-top">
          <div class="sw-rail" data-reveal>
            <h2 class="sw-h2-sm">{{ t.home.about.heading }}</h2>
          </div>
          <div class="sw-stage sw-about-copy" data-reveal style="--cx-delay: 0.08s">
            <p v-for="(p, i) in t.home.about.body" :key="i" class="sw-body">{{ p }}</p>
            <router-link to="/story" class="sw-link primary">{{ t.home.about.story }}</router-link>
          </div>
        </div>

        <SiteFooter
          ref="footerRef"
          :looking="t.home.looking"
          :location="t.location"
          :cv-label="t.nav.cv"
          :cv-href="cvHref"
          data-reveal
          style="--cx-delay: 0.12s"
        />
      </section>
    </main>
  </div>
</template>

<style scoped>
.sw-zone {
  min-height: calc(100svh - 56px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(72px, 10vh, 128px) 0;
  box-sizing: border-box;
}
.sw-hero {
  padding-top: clamp(32px, 5vh, 64px);
  padding-bottom: clamp(72px, 12vh, 136px);
}
.sw-hero-inner { max-width: 700px; }
.sw-context { margin: 0 0 18px; font-size: 14px; color: var(--fg-3); }
.sw-h1 {
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(38px, 5vw, 62px);
  line-height: 1.04;
  letter-spacing: -0.035em;
  margin: 0 0 22px;
  text-wrap: balance;
}
.sw-intro {
  font-size: clamp(16.5px, 1.3vw, 18.5px);
  color: var(--fg-2);
  max-width: 54ch;
  margin: 0 0 32px;
  line-height: 1.6;
}
.sw-hero-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}
.sw-hero-links .sw-link-icon { color: var(--fg); }
.sw-hero-links .sw-link-icon svg { color: var(--fg-2); }

.sw-proj-head { display: flex; align-items: center; gap: 13px; margin-bottom: 10px; }
.sw-icon { border-radius: 10px; border: 1px solid var(--line); }
.sw-plat-tag {
  display: inline-block;
  color: var(--fg-3);
  font-size: 12px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--line);
  margin-top: 4px;
}
.sw-stand {
  font-family: var(--display);
  font-size: 18.5px;
  font-weight: 500;
  line-height: 1.35;
  margin: 18px 0 12px;
}
.sw-stack { color: var(--fg-3); margin: 0 0 22px; }
.sw-actions { display: flex; flex-wrap: wrap; gap: 20px; }
.sw-stage { display: flex; flex-direction: column; gap: 22px; }

/* Grade floating staggered iPhones */
.sw-phones {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 2.2vw, 28px);
  align-items: start;
  padding: 20px 0 4px;
}
.sw-phone-fig { margin: 0; }
.sw-phone-lift {
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.sw-phone-lift.is-center { transform: translateY(-16px); }
.sw-phone-lift.is-dimmed { opacity: 0.56; }
.sw-phone-lift.is-hovered { transform: translateY(-10px) scale(1.02); }
.sw-phone-lift.is-center.is-hovered { transform: translateY(-24px) scale(1.02); }
.sw-phone-shell {
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.16);
  transition: border-color 0.25s ease, box-shadow 0.35s ease;
}
.sw[data-theme='dark'] .sw-phone-shell {
  border-color: rgba(255, 255, 255, 0.11);
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.65);
}
.sw-phone-lift.is-hovered .sw-phone-shell {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--line));
}
.sw-phone-shell img { width: 100%; display: block; }
.sw-phone-cap { text-align: center; display: flex; flex-direction: column; gap: 2px; }
.sw-phone-cap strong { font-size: 13.5px; font-weight: 600; color: var(--fg); }
.sw-phone-cap span { font-size: 12.5px; color: var(--fg-3); }

/* TPCloud 16:9 desktop browser */
.sw-browser {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--bg-2);
  transition: border-color 0.25s ease, box-shadow 0.3s ease;
}
.sw-browser:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.12);
}
.sw[data-theme='dark'] .sw-browser:hover {
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}
.sw-browser-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-2) 70%, var(--bg));
}
.sw-browser-dots { display: inline-flex; gap: 5px; }
.sw-browser-dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--line); }
.sw-browser-url { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--fg-3); }
.sw-url-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
.sw-url-path { color: var(--fg); font-weight: 500; }
.sw-browser-body {
  aspect-ratio: 16 / 9;
  width: 100%;
  background: #f2f2f7;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.sw[data-theme='dark'] .sw-browser-body { background: #000000; }
.sw-browser-shot {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  animation: sw-fade-in 0.28s ease;
}

/* TPHome panel */
.sw-shot-wrap {
  border-radius: 14px;
  overflow: hidden;
  background: var(--bg-2);
  border: 1px solid var(--line);
  transition: border-color 0.25s ease, box-shadow 0.3s ease;
}
.sw-shot-wrap:hover {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.12);
}
.sw[data-theme='dark'] .sw-shot-wrap:hover {
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}
.sw-shot { width: 100%; display: block; animation: sw-fade-in 0.3s ease; }
@keyframes sw-fade-in { from { opacity: 0.35; } to { opacity: 1; } }

/* TPCloud route tabs */
.sw-quiet-strip { padding-top: 2px; }
.sw-strip-tabs { display: flex; flex-wrap: wrap; gap: 20px; border-bottom: 1px solid var(--line); }
.sw-strip-tabs button {
  position: relative;
  padding: 0 0 10px;
  border: 0;
  background: transparent;
  color: var(--fg-3);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.18s ease;
}
.sw-strip-tabs button::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: -1px;
  height: 1.5px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.sw-strip-tabs button:hover,
.sw-strip-tabs button.active { color: var(--fg); }
.sw-strip-tabs button.active::after { transform: scaleX(1); }
.sw-strip-note { margin: 12px 0 0; font-size: 14.5px; color: var(--fg-2); max-width: 64ch; }

/* TPHome 4-node signal track */
.sw-signal-box { position: relative; padding-top: 10px; }
.sw-track-rail { position: relative; height: 1.5px; background: var(--line); margin: 0 12% -5px; }
.sw-track-fill { display: block; height: 100%; background: var(--accent); transition: width 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.sw-signal-nodes { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.sw-sig-node {
  border: 0; background: transparent; padding: 0; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; text-align: center;
  gap: 4px; color: var(--fg-3); transition: color 0.18s ease;
}
.sw-sig-dot {
  width: 9px; height: 9px; border-radius: 50%; background: var(--bg);
  border: 1.5px solid var(--line); margin-bottom: 4px;
  transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease;
}
.sw-sig-node.passed .sw-sig-dot { border-color: var(--accent); }
.sw-sig-node.active .sw-sig-dot { background: var(--accent); border-color: var(--accent); transform: scale(1.22); }
.sw-sig-node:hover, .sw-sig-node.active { color: var(--fg); }
.sw-sig-name { font-size: 13.5px; font-weight: 500; }
.sw-sig-tech { font-size: 11.5px; color: var(--fg-3); }

/* Other work rows */
.sw-rows { display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.sw-row {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px 12px 24px 16px;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--fg);
  transition: background-color 0.22s ease, border-color 0.22s ease;
}
.sw-row::before {
  content: '';
  position: absolute;
  left: 0; top: 16px; bottom: 16px;
  width: 2px;
  background: var(--accent);
  transform: scaleY(0);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.sw-row:hover { background: color-mix(in srgb, var(--fg) 3%, transparent); }
.sw-row:hover::before { transform: scaleY(1); }
.sw-row-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px 16px; }
.sw-row-head strong {
  font-family: var(--display);
  font-size: 18px;
  font-weight: 600;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.sw-row:hover .sw-row-head strong { transform: translateX(4px); }
.sw-row-body { margin: 0; color: var(--fg-2); font-size: 15px; max-width: 60ch; }

/* Final zone */
.sw-end-zone {
  justify-content: space-between;
  gap: clamp(56px, 9vh, 108px);
  padding-top: clamp(72px, 11vh, 128px);
  padding-bottom: clamp(56px, 8vh, 96px);
}
.sw-about-copy { max-width: 58ch; align-items: flex-start; }

@media (max-width: 900px) {
  .sw-zone { min-height: auto; padding: 64px 0; }
  .sw-hero { min-height: calc(100svh - 56px); padding: 48px 0 88px; }
  .sw-phone-lift.is-center { transform: none; }
}
@media (max-width: 640px) {
  .sw-phones {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 16px;
    padding: 12px 4px;
  }
  .sw-phone-fig { flex: 0 0 74%; max-width: 245px; scroll-snap-align: center; }
  .sw-track-rail { display: none; }
  .sw-signal-nodes { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .sw-sig-node { align-items: flex-start; text-align: left; }
}
</style>
