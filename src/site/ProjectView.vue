<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { projectOrder, siteMedia, useSiteShell } from './data.js'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'

const props = defineProps({ projectId: { type: String, required: true } })

const root = ref(null)
const footerRef = ref(null)
const carouselRef = ref(null)
const { t, lang, toggleLang, theme, toggleTheme, cvHref, themed } = useSiteShell(root)

const p = computed(() => t.value.projects[props.projectId] ?? t.value.projects.grade)
const L = computed(() => t.value.caseLabels)

const index = computed(() => projectOrder.indexOf(props.projectId))
const prevId = computed(() => projectOrder[(index.value - 1 + projectOrder.length) % projectOrder.length])
const nextId = computed(() => projectOrder[(index.value + 1) % projectOrder.length])
const nameOf = (id) => t.value.projects[id]?.name ?? id

// Separated desktop and mobile gallery slides per project (100% real screenshots)
const galleryByDevice = computed(() => {
  const es = lang.value === 'es'
  if (props.projectId === 'grade') {
    return {
      desktop: [],
      mobile: p.value.gallery.map((g) => ({
        key: g.key,
        title: g.key === 'pass' ? (es ? 'Aprobar' : 'To pass')
          : g.key === 'subjects' ? (es ? 'Asignaturas' : 'Subjects')
          : g.key === 'grades' ? (es ? 'Notas' : 'Grades')
          : g.key === 'guide' ? (es ? 'Guía' : 'Rules')
          : g.key === 'dates' ? (es ? 'Fechas' : 'Dates')
          : g.key === 'simulator' ? (es ? 'Simulador' : 'Simulator')
          : (es ? 'Expediente' : 'Record'),
        caption: g.caption,
        img: siteMedia.grade[g.key],
      })),
    }
  }
  if (props.projectId === 'tpcloud') {
    return {
      desktop: [
        {
          key: 'store',
          title: '/store',
          caption: es
            ? 'Explorador de archivos con carpetas, subidas reanudables y barra lateral.'
            : 'File browser with folders, resumable uploads and sidebar navigation.',
          img: themed(siteMedia.tpcloud.filesLight, siteMedia.tpcloud.filesDark),
        },
        {
          key: 'login',
          title: '/login',
          caption: es
            ? 'Inicio de sesión único con passkey, correo o código QR desde el iPhone.'
            : 'Single sign-in with passkey, email or a QR code scanned from iPhone.',
          img: themed(siteMedia.tpcloud.loginLight, siteMedia.tpcloud.loginDark),
        },
        {
          key: 'home',
          title: '/home',
          caption: es
            ? 'El panel de casa servido como un módulo más tras la misma pasarela y el mismo login.'
            : 'The home panel served as another module behind the same gateway and sign-in.',
          img: themed(siteMedia.tphome.mapLight, siteMedia.tphome.mapDark),
        },
      ],
      mobile: [
        {
          key: 'store-mobile',
          title: '/store',
          caption: es ? 'Archivos y carpetas desde el móvil.' : 'Files and folders on mobile.',
          img: themed(siteMedia.tpcloud.phoneLight, siteMedia.tpcloud.phoneDark),
        },
        {
          key: 'home-mobile',
          title: '/home',
          caption: es ? 'Pestaña Casa dentro de la app de TPCloud.' : 'Home tab inside the TPCloud app.',
          img: themed(siteMedia.tphome.phoneLight, siteMedia.tphome.phoneDark),
        },
      ],
    }
  }
  if (props.projectId === 'tphome') {
    return {
      desktop: [
        {
          key: 'panel',
          title: es ? 'Panel completo' : 'Full panel',
          caption: es
            ? 'Integrado en TPCloud con barra lateral, luces activas y estado de las persianas.'
            : 'Integrated inside TPCloud with sidebar navigation, active lights and blind states.',
          img: themed(siteMedia.tphome.mapLight, siteMedia.tphome.mapDark),
        },
        {
          key: 'plan',
          title: es ? 'Plano interactivo' : 'Interactive floor plan',
          caption: es
            ? 'Plano SVG en vivo sobre WebSocket: luces en amarillo y persianas en cada ventana.'
            : 'Live SVG floor plan over WebSocket: lights in yellow and blinds on each window.',
          img: themed(siteMedia.tphome.planLight, siteMedia.tphome.planDark),
        },
      ],
      mobile: [
        {
          key: 'blinds-mobile',
          title: es ? 'Persianas en móvil' : 'Blinds on mobile',
          caption: es
            ? 'Control individual por habitación con posición actual y botones directos.'
            : 'Per-room control with live blind position and direct buttons.',
          img: themed(siteMedia.tphome.phoneLight, siteMedia.tphome.phoneDark),
        },
      ],
    }
  }
  return { desktop: [], mobile: [] }
})

const hasDesktop = computed(() => galleryByDevice.value.desktop.length > 0)
const hasMobile = computed(() => galleryByDevice.value.mobile.length > 0)
const hasGallery = computed(() => hasDesktop.value || hasMobile.value)

const deviceMode = ref('desktop')
const activeSlides = computed(() =>
  deviceMode.value === 'mobile' ? galleryByDevice.value.mobile : galleryByDevice.value.desktop,
)

// Keep deviceMode valid when navigating between projects
watch(
  () => props.projectId,
  () => {
    deviceMode.value = hasDesktop.value ? 'desktop' : 'mobile'
    nextTick(() => {
      if (carouselRef.value) carouselRef.value.scrollLeft = 0
      root.value?.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('cx-in'))
    })
  },
  { immediate: true },
)

watch(deviceMode, () => {
  nextTick(() => {
    if (carouselRef.value) carouselRef.value.scrollTo({ left: 0, behavior: 'auto' })
  })
})

// Pointer drag-to-scroll for the gallery carousel
const dragging = ref(false)
let dragStartX = 0
let dragStartScroll = 0

function onDragStart(e) {
  if (e.pointerType === 'touch') return // let native touch swipe handle mobile smoothly
  const el = carouselRef.value
  if (!el) return
  dragging.value = true
  dragStartX = e.clientX
  dragStartScroll = el.scrollLeft
  el.setPointerCapture?.(e.pointerId)
}
function onDragMove(e) {
  if (!dragging.value || !carouselRef.value) return
  const dx = e.clientX - dragStartX
  carouselRef.value.scrollLeft = dragStartScroll - dx
}
function onDragEnd(e) {
  if (!dragging.value) return
  dragging.value = false
  carouselRef.value?.releasePointerCapture?.(e.pointerId)
}
function stepCarousel(dir) {
  const el = carouselRef.value
  if (!el) return
  const step = deviceMode.value === 'desktop' ? el.clientWidth * 0.78 : 300
  el.scrollBy({ left: dir * step, behavior: 'smooth' })
}

// Symmetric header border & quick links hiding ONLY once we enter the final closing zone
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
    <a class="cx-skip" href="#sw-case-main">{{ t.nav.skip }}</a>

    <SiteHeader
      :nav="t.nav"
      :name="t.name"
      :theme="theme"
      :cv-href="cvHref"
      :toggle-lang="toggleLang"
      :toggle-theme="toggleTheme"
      active-section="work"
      :show-links="showTopbarLinks"
      :bordered="showTopbarBorder"
    />

    <main id="sw-case-main" class="sw-wrap">
      <!-- Project Hero & Specs -->
      <section class="pr-hero">
        <div class="pr-hero-grid">
          <div data-reveal style="--cx-delay: 0.04s">
            <h1 class="pr-title">
              <img v-if="projectId === 'grade'" :src="siteMedia.grade.icon.src" width="54" height="54" alt="" class="pr-icon" />
              {{ p.name }}
            </h1>
            <p class="pr-line">{{ p.line }}</p>
            <p class="pr-summary">{{ p.body }}</p>
            <div class="pr-links">
              <a
                v-for="l in p.detailLinks"
                :key="l.href"
                :href="l.href"
                target="_blank"
                rel="noopener noreferrer"
                class="sw-link"
                :class="{ primary: l.primary }"
              >
                {{ l.label }}
              </a>
            </div>
          </div>

          <aside class="pr-specs" data-reveal style="--cx-delay: 0.1s">
            <dl>
              <div><dt>{{ L.kind }}</dt><dd>{{ p.kind }}</dd></div>
              <div><dt>{{ L.role }}</dt><dd>{{ p.role }}</dd></div>
              <div><dt>{{ L.status }}</dt><dd>{{ p.status }}</dd></div>
              <div><dt>{{ L.platforms }}</dt><dd>{{ p.platforms }}</dd></div>
              <div><dt>{{ L.stack }}</dt><dd class="sw-mono">{{ p.stack.join(' · ') }}</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <!-- Lead Visual -->
      <section class="pr-lead" :aria-label="p.name">
        <div v-if="projectId === 'grade'" class="pr-phones">
          <figure
            v-for="(key, i) in ['pass', 'subjects', 'record']"
            :key="key"
            class="pr-phone-fig"
            :class="{ 'is-center': i === 1 }"
            data-reveal="media"
            :style="{ '--cx-delay': `${0.08 * i}s` }"
          >
            <img :src="siteMedia.grade[key].src" :width="siteMedia.grade[key].w" :height="siteMedia.grade[key].h" :alt="`Grade — ${key}`" fetchpriority="high" />
          </figure>
        </div>

        <div v-else-if="projectId === 'tpcloud'" class="pr-browser" data-reveal="media">
          <div class="pr-browser-bar">
            <span class="pr-dots" aria-hidden="true"><i /><i /><i /></span>
            <span class="sw-mono pr-url">cloud.migueltaibo.com/store</span>
          </div>
          <div class="pr-browser-body">
            <img :src="themed(siteMedia.tpcloud.filesLight, siteMedia.tpcloud.filesDark).src" :width="1600" :height="869" alt="TPCloud Files" fetchpriority="high" />
          </div>
        </div>

        <div v-else-if="projectId === 'tphome'" class="pr-shot" data-reveal="media">
          <img :src="themed(siteMedia.tphome.mapLight, siteMedia.tphome.mapDark).src" :width="1600" :height="1166" alt="TPHome control panel" fetchpriority="high" />
        </div>

        <div v-else class="pr-flow-block" data-reveal>
          <p class="pr-flow-title">{{ p.flowTitle }}</p>
          <ol class="pr-flow">
            <li v-for="(step, i) in p.flow" :key="step.name">
              <span class="sw-mono pr-flow-n">0{{ i + 1 }}</span>
              <strong>{{ step.name }}</strong>
              <span class="sw-mono pr-flow-tech">{{ step.tech }}</span>
              <p>{{ step.body }}</p>
            </li>
          </ol>
        </div>
      </section>

      <div class="sw-divider" aria-hidden="true" />

      <!-- Article sections in Swiss Rail layout -->
      <article class="pr-article">
        <section class="pr-sec" data-reveal>
          <h2 class="pr-sec-h">{{ L.overview }}</h2>
          <div class="pr-sec-body">
            <p v-for="(para, i) in p.overview" :key="i" class="pr-para">{{ para }}</p>
          </div>
        </section>

        <section class="pr-sec" data-reveal>
          <h2 class="pr-sec-h">{{ L.does }}</h2>
          <div class="pr-sec-body">
            <ol class="pr-features">
              <li v-for="(feat, i) in p.features" :key="feat">
                <span class="sw-mono pr-feat-n">{{ String(i + 1).padStart(2, '0') }}</span>
                <span>{{ feat }}</span>
              </li>
            </ol>
          </div>
        </section>

        <section class="pr-sec" data-reveal>
          <h2 class="pr-sec-h">{{ L.built }}</h2>
          <div class="pr-sec-body">
            <p class="pr-para">{{ p.architecture }}</p>

            <div v-if="['grade', 'tpcloud', 'tphome'].includes(projectId)" class="pr-flow-block pr-flow-inline">
              <p class="pr-flow-title">{{ p.flowTitle }}</p>
              <ol class="pr-flow">
                <li v-for="(step, i) in p.flow" :key="step.name">
                  <span class="sw-mono pr-flow-n">0{{ i + 1 }}</span>
                  <strong>{{ step.name }}</strong>
                  <span class="sw-mono pr-flow-tech">{{ step.tech }}</span>
                  <p>{{ step.body }}</p>
                </li>
              </ol>
            </div>

            <dl v-if="projectId === 'tpcloud'" class="pr-routes">
              <div v-for="r in p.routes" :key="r.path">
                <dt>
                  <code class="sw-mono">{{ r.path }}</code>
                  <span>{{ r.name }}</span>
                </dt>
                <dd>{{ r.note }}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section class="pr-sec" data-reveal>
          <h2 class="pr-sec-h">{{ L.hard }}</h2>
          <div class="pr-sec-body">
            <p class="pr-para">{{ p.challenges }}</p>
          </div>
        </section>

        <section v-if="p.modules" class="pr-sec" data-reveal>
          <h2 class="pr-sec-h">{{ L.modules }}</h2>
          <div class="pr-sec-body">
            <div class="pr-modules">
              <a
                v-for="mod in p.modules"
                :key="mod.name"
                :href="mod.github"
                target="_blank"
                rel="noopener noreferrer"
                class="pr-mod-row"
              >
                <div class="pr-mod-head">
                  <strong>{{ mod.name }}</strong>
                  <span class="sw-mono sw-muted">{{ L.source }}</span>
                </div>
                <p>{{ mod.description }}</p>
              </a>
            </div>
          </div>
        </section>
      </article>

      <!-- Full-Viewport Draggable Gallery Zone with Desktop / Mobile Selector -->
      <template v-if="hasGallery">
        <div class="sw-divider" aria-hidden="true" />
        <section class="pr-gallery-zone" data-reveal>
          <div class="pr-gal-head">
            <div>
              <h2 class="sw-h2-sm">{{ L.gallery }}</h2>
              <p class="pr-gal-sub sw-mono">{{ projectId === 'grade' ? L.store : L.demo }}</p>
            </div>

            <div class="pr-gal-controls">
              <!-- Desktop / Mobile selector when project has both -->
              <div v-if="hasDesktop && hasMobile" class="pr-device-seg" role="tablist" aria-label="Device view">
                <button
                  type="button"
                  role="tab"
                  :aria-selected="deviceMode === 'desktop'"
                  :class="{ active: deviceMode === 'desktop' }"
                  @click="deviceMode = 'desktop'"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <rect x="1.75" y="2.75" width="12.5" height="8.5" rx="1.4" />
                    <path d="M5.5 13.5h5M8 11.25v2.25" stroke-linecap="round" />
                  </svg>
                  <span>{{ L.desktop }}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  :aria-selected="deviceMode === 'mobile'"
                  :class="{ active: deviceMode === 'mobile' }"
                  @click="deviceMode = 'mobile'"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <rect x="4.25" y="1.75" width="7.5" height="12.5" rx="1.6" />
                    <path d="M7.25 11.75h1.5" stroke-linecap="round" />
                  </svg>
                  <span>{{ L.mobile }}</span>
                </button>
              </div>
              <span v-else class="sw-mono sw-muted">iPhone</span>

              <div v-if="activeSlides.length > 1" class="pr-gal-arrows">
                <button type="button" class="pr-arrow-btn" :aria-label="L.prevSlide" @click="stepCarousel(-1)">
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M10 3.5 5.5 8 10 12.5" />
                  </svg>
                </button>
                <button type="button" class="pr-arrow-btn" :aria-label="L.nextSlide" @click="stepCarousel(1)">
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M6 3.5 10.5 8 6 12.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div
            ref="carouselRef"
            class="pr-carousel"
            :class="[`is-${deviceMode}`, { dragging }]"
            tabindex="0"
            @pointerdown="onDragStart"
            @pointermove="onDragMove"
            @pointerup="onDragEnd"
            @pointercancel="onDragEnd"
          >
            <figure v-for="slide in activeSlides" :key="`${deviceMode}-${slide.key}`" class="pr-slide">
              <div v-if="deviceMode === 'desktop'" class="pr-slide-desktop">
                <div class="pr-browser-bar">
                  <span class="pr-dots" aria-hidden="true"><i /><i /><i /></span>
                  <span class="sw-mono pr-url">{{ slide.title }}</span>
                </div>
                <div class="pr-browser-body">
                  <img
                    :src="slide.img.src"
                    :width="slide.img.w"
                    :height="slide.img.h"
                    :alt="`${p.name} — ${slide.title}`"
                    draggable="false"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div v-else class="pr-slide-phone">
                <img
                  :src="slide.img.src"
                  :width="slide.img.w"
                  :height="slide.img.h"
                  :alt="`${p.name} — ${slide.title}`"
                  draggable="false"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <figcaption class="pr-slide-cap">
                <strong>{{ slide.title }}</strong>
                <span>{{ slide.caption }}</span>
              </figcaption>
            </figure>
          </div>

          <p v-if="activeSlides.length > 1" class="pr-drag-hint sw-mono">
            {{ L.dragHint }} · {{ activeSlides.length }}
          </p>
        </section>
      </template>

      <div class="sw-divider" aria-hidden="true" />

      <!-- Full-Viewport Final Zone: ONLY Project Switcher + Footer (clean topbar handoff) -->
      <section class="pr-closing-zone">
        <nav class="pr-next" :aria-label="L.next" data-reveal>
          <router-link :to="`/${prevId}`" class="pr-next-item">
            <span class="sw-mono sw-muted">{{ L.previous }}</span>
            <strong>{{ nameOf(prevId) }}</strong>
          </router-link>
          <router-link :to="{ path: '/', hash: '#work' }" class="sw-link pr-next-all">{{ L.all }}</router-link>
          <router-link :to="`/${nextId}`" class="pr-next-item pr-next-right">
            <span class="sw-mono sw-muted">{{ L.next }}</span>
            <strong>{{ nameOf(nextId) }}</strong>
          </router-link>
        </nav>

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
.pr-hero {
  padding: clamp(44px, 6vw, 84px) 0 clamp(40px, 5vw, 68px);
}
.pr-crumbs {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--fg-3);
  margin-bottom: 28px;
}
.pr-crumbs a { color: var(--fg-2); text-decoration: none; transition: color 0.18s ease; }
.pr-crumbs a:hover { color: var(--fg); }

.pr-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}
.pr-disc { margin: 0 0 10px; font-size: 14px; color: var(--fg-3); }
.pr-title {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--display);
  font-weight: 600;
  font-size: clamp(38px, 5.5vw, 64px);
  line-height: 1.02;
  letter-spacing: -0.035em;
  margin: 0 0 16px;
}
.pr-icon { border-radius: 13px; border: 1px solid var(--line); }
.pr-line {
  font-family: var(--display);
  font-size: clamp(19px, 1.8vw, 23px);
  font-weight: 500;
  color: var(--fg);
  margin: 0 0 14px;
  line-height: 1.3;
}
.pr-summary { margin: 0 0 24px; color: var(--fg-2); font-size: 16px; max-width: 56ch; }
.pr-links { display: flex; flex-wrap: wrap; gap: 20px; }

.pr-specs dl { margin: 0; border-top: 1px solid var(--line); }
.pr-specs dl > div {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 14px;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
  font-size: 14px;
}
.pr-specs dt { color: var(--fg-3); }
.pr-specs dd { margin: 0; color: var(--fg); }

/* Lead Visuals */
.pr-lead { padding: 8px 0 16px; }
.pr-phones {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 260px));
  justify-content: center;
  gap: clamp(18px, 3vw, 40px);
  padding: 20px 0 8px;
}
.pr-phone-fig {
  margin: 0;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.22);
}
.sw[data-theme='dark'] .pr-phone-fig {
  border-color: rgba(255, 255, 255, 0.11);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
}
.pr-phone-fig.is-center { transform: translateY(-14px); }
.pr-phone-fig img { width: 100%; display: block; }

.pr-browser {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--bg-2);
}
.pr-browser-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-2) 70%, var(--bg));
}
.pr-dots { display: inline-flex; gap: 5px; }
.pr-dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--line); }
.pr-url { font-size: 12px; color: var(--fg-3); }
.pr-browser-body {
  aspect-ratio: 16 / 9;
  width: 100%;
  background: #f2f2f7;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.sw[data-theme='dark'] .pr-browser-body { background: #000000; }
.pr-browser-body img { width: 100%; height: 100%; object-fit: contain; display: block; }

.pr-shot {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--bg-2);
}
.pr-shot img { width: 100%; display: block; }

/* Flow strip */
.pr-flow-block { padding: 12px 0; }
.pr-flow-inline { margin-top: 28px; }
.pr-flow-title { margin: 0 0 18px; font-size: 14px; color: var(--fg-3); }
.pr-flow {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  border-top: 1px solid var(--line);
  padding-top: 20px;
}
.pr-flow li { display: flex; flex-direction: column; gap: 4px; }
.pr-flow-n { color: var(--accent); font-size: 12px; }
.pr-flow strong { font-family: var(--display); font-size: 16px; font-weight: 600; }
.pr-flow-tech { color: var(--fg-3); font-size: 12px; }
.pr-flow p { margin: 4px 0 0; font-size: 14px; color: var(--fg-2); }

/* Article Swiss Rail */
.pr-article { display: flex; flex-direction: column; gap: clamp(44px, 6vw, 72px); }
.pr-sec {
  display: grid;
  grid-template-columns: minmax(0, 0.34fr) minmax(0, 0.66fr);
  gap: clamp(24px, 4vw, 60px);
  align-items: start;
}
.pr-sec-h {
  position: sticky;
  top: 84px;
  font-family: var(--display);
  font-weight: 600;
  font-size: 20px;
  letter-spacing: -0.02em;
  margin: 0;
}
.pr-para { margin: 0 0 18px; font-size: 16px; line-height: 1.68; color: var(--fg-2); max-width: 62ch; }
.pr-para:last-child { margin-bottom: 0; }

.pr-features { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.pr-features li {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  color: var(--fg-2);
  font-size: 15.5px;
}
.pr-feat-n { color: var(--fg-3); padding-top: 2px; }

.pr-routes { margin: 28px 0 0; border-top: 1px solid var(--line); }
.pr-routes > div {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  font-size: 14.5px;
}
.pr-routes dt { display: flex; align-items: baseline; gap: 10px; }
.pr-routes code { color: var(--accent); }
.pr-routes dt span { color: var(--fg); font-weight: 500; }
.pr-routes dd { margin: 0; color: var(--fg-2); }

.pr-modules { border-top: 1px solid var(--line); }
.pr-mod-row {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 20px 12px 20px 16px;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--fg);
  transition: background-color 0.2s ease;
}
.pr-mod-row::before {
  content: '';
  position: absolute;
  left: 0; top: 14px; bottom: 14px;
  width: 2px;
  background: var(--accent);
  transform: scaleY(0);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.pr-mod-row:hover { background: color-mix(in srgb, var(--fg) 3%, transparent); }
.pr-mod-row:hover::before { transform: scaleY(1); }
.pr-mod-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.pr-mod-head strong { font-family: var(--display); font-size: 17px; font-weight: 600; }
.pr-mod-row p { margin: 0; color: var(--fg-2); font-size: 14.5px; }

/* Full-Viewport Draggable Gallery Zone */
.pr-gallery-zone {
  min-height: calc(100svh - 56px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(48px, 7vh, 88px) 0;
  box-sizing: border-box;
}
.pr-gal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 28px;
}
.pr-gal-sub {
  margin: 6px 0 0;
  color: var(--fg-3);
  font-size: 12.5px;
}
.pr-gal-controls {
  display: flex;
  align-items: center;
  gap: 14px;
}
.pr-device-seg {
  display: inline-flex;
  padding: 3px;
  border-radius: 9px;
  border: 1px solid var(--line);
  background: var(--bg-2);
  gap: 2px;
}
.pr-device-seg button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--fg-3);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.18s ease, background-color 0.18s ease;
}
.pr-device-seg button:hover {
  color: var(--fg);
}
.pr-device-seg button.active {
  background: var(--bg);
  color: var(--fg);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}
.sw[data-theme='dark'] .pr-device-seg button.active {
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
}

.pr-gal-arrows {
  display: inline-flex;
  gap: 6px;
}
.pr-arrow-btn {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--fg-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
}
.pr-arrow-btn:hover {
  color: var(--fg);
  border-color: var(--accent);
  background: color-mix(in srgb, var(--fg) 4%, transparent);
}

/* Carousel Track */
.pr-carousel {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  padding: 6px 2px 14px;
  cursor: grab;
  -webkit-user-select: none;
  user-select: none;
}
.pr-carousel.dragging {
  cursor: grabbing;
  scroll-snap-type: none;
}
.pr-slide {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  scroll-snap-align: start;
}
.pr-carousel.is-desktop .pr-slide {
  flex: 0 0 min(78%, 780px);
}
.pr-carousel.is-mobile .pr-slide {
  flex: 0 0 250px;
}

.pr-slide-desktop {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--bg-2);
  transition: border-color 0.22s ease;
}
.pr-slide:hover .pr-slide-desktop {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
}

.pr-slide-phone {
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.2);
  transition: border-color 0.22s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.sw[data-theme='dark'] .pr-slide-phone {
  border-color: rgba(255, 255, 255, 0.11);
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.6);
}
.pr-slide:hover .pr-slide-phone {
  border-color: color-mix(in srgb, var(--accent) 50%, var(--line));
  transform: translateY(-4px);
}
.pr-slide-phone img {
  width: 100%;
  display: block;
}

.pr-slide-cap {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.pr-slide-cap strong {
  font-family: var(--display);
  font-size: 14.5px;
  font-weight: 600;
  color: var(--fg);
}
.pr-slide-cap span {
  font-size: 13.5px;
  color: var(--fg-2);
  line-height: 1.45;
  max-width: 56ch;
}
.pr-drag-hint {
  margin: 10px 0 0;
  color: var(--fg-3);
  font-size: 12px;
}

/* Full-Viewport Final Zone: ONLY Project Switcher + Footer */
.pr-closing-zone {
  min-height: calc(100svh - 56px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: clamp(48px, 7vh, 80px);
  box-sizing: border-box;
}
.pr-next {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  align-content: center;
  gap: 24px;
  padding: clamp(48px, 8vh, 96px) 0;
}
.pr-next-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-decoration: none;
  color: var(--fg);
  transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.pr-next-item:hover {
  opacity: 0.8;
  transform: translateX(-3px);
}
.pr-next-right:hover {
  transform: translateX(3px);
}
.pr-next-item strong {
  font-family: var(--display);
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 600;
  letter-spacing: -0.025em;
}
.pr-next-right { text-align: right; align-items: flex-end; }
.pr-next-all { justify-self: center; }

@media (max-width: 900px) {
  .pr-hero-grid,
  .pr-sec { grid-template-columns: 1fr; }
  .pr-sec-h { position: static; }
  .pr-flow { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pr-routes > div { grid-template-columns: 1fr; gap: 6px; }
  .pr-phones { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .pr-phone-fig.is-center { transform: none; }
  .pr-gallery-zone,
  .pr-closing-zone { min-height: auto; }
  .pr-carousel.is-desktop .pr-slide { flex: 0 0 88%; }
}
@media (max-width: 600px) {
  .pr-flow { grid-template-columns: 1fr; }
  .pr-next { grid-template-columns: 1fr 1fr; }
  .pr-next-all { grid-column: 1 / -1; order: 3; justify-self: start; }
}
</style>
