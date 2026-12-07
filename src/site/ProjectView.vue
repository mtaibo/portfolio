<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { projectOrder, siteMedia, useSiteShell } from './data.js'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'

const props = defineProps({ projectId: { type: String, required: true } })

const root = ref(null)
const footerRef = ref(null)
const { t, lang, toggleLang, theme, toggleTheme, cvHref, themed } = useSiteShell(root)

const p = computed(() => t.value.projects[props.projectId] ?? t.value.projects.grade)
const L = computed(() => t.value.caseLabels)

const index = computed(() => projectOrder.indexOf(props.projectId))
const prevId = computed(() => projectOrder[(index.value - 1 + projectOrder.length) % projectOrder.length])
const nextId = computed(() => projectOrder[(index.value + 1) % projectOrder.length])
const nameOf = (id) => t.value.projects[id]?.name ?? id
const homeAnchor = computed(() => (['grade', 'tpcloud', 'tphome'].includes(props.projectId) ? `#${props.projectId}` : '#work'))

const hasGallery = computed(() => ['grade', 'tpcloud', 'tphome'].includes(props.projectId))

// Re-reveal elements cleanly when moving directly between project pages
watch(
  () => props.projectId,
  () => nextTick(() => {
    root.value?.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('cx-in'))
  }),
)

// Symmetric header border & quick links hiding when footer enters view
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
        <nav class="pr-crumbs sw-mono" aria-label="Breadcrumb" data-reveal>
          <router-link :to="{ path: '/', hash: homeAnchor }">{{ L.back }}</router-link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ p.name }}</span>
        </nav>

        <div class="pr-hero-grid">
          <div data-reveal style="--cx-delay: 0.04s">
            <p class="pr-disc">{{ p.discipline }}</p>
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

      <!-- Gallery -->
      <template v-if="hasGallery">
        <div class="sw-divider" aria-hidden="true" />
        <section class="pr-gallery" data-reveal>
          <div class="pr-gal-head">
            <h2 class="sw-h2-sm">{{ L.gallery }}</h2>
            <span class="sw-mono sw-muted">{{ projectId === 'grade' ? L.store : L.demo }}</span>
          </div>

          <div v-if="projectId === 'grade'" class="pr-strip" tabindex="0">
            <figure v-for="g in p.gallery" :key="g.key" class="pr-strip-fig">
              <div class="pr-strip-phone">
                <img :src="siteMedia.grade[g.key].src" width="640" height="1355" :alt="`Grade — ${g.caption}`" loading="lazy" decoding="async" />
              </div>
              <figcaption>{{ g.caption }}</figcaption>
            </figure>
          </div>

          <div v-else-if="projectId === 'tpcloud'" class="pr-duo">
            <figure class="pr-duo-wide">
              <div class="pr-browser-body pr-duo-box">
                <img :src="themed(siteMedia.tpcloud.loginLight, siteMedia.tpcloud.loginDark).src" width="1600" height="900" alt="TPCloud sign-in with passkey and QR" loading="lazy" decoding="async" />
              </div>
              <figcaption>{{ lang === 'es' ? 'Inicio de sesión con passkey, correo o QR desde el iPhone.' : 'Sign-in with passkey, email, or a QR code from iPhone.' }}</figcaption>
            </figure>
            <figure class="pr-duo-phone">
              <div class="pr-mobile-shell">
                <img :src="themed(siteMedia.tpcloud.phoneLight, siteMedia.tpcloud.phoneDark).src" width="780" height="1688" alt="TPCloud Files on mobile" loading="lazy" decoding="async" />
              </div>
              <figcaption>{{ lang === 'es' ? 'Archivos en el móvil.' : 'Files on mobile.' }}</figcaption>
            </figure>
          </div>

          <div v-else-if="projectId === 'tphome'" class="pr-duo">
            <figure class="pr-duo-wide">
              <div class="pr-browser-body pr-duo-box">
                <img :src="themed(siteMedia.tphome.planLight, siteMedia.tphome.planDark).src" width="1200" height="1071" alt="TPHome floor plan" loading="lazy" decoding="async" />
              </div>
              <figcaption>{{ lang === 'es' ? 'El plano interactivo: luces encendidas y posición de cada persiana.' : 'The interactive floor plan: active lights and each blind’s position.' }}</figcaption>
            </figure>
            <figure class="pr-duo-phone">
              <div class="pr-mobile-shell">
                <img :src="themed(siteMedia.tphome.phoneLight, siteMedia.tphome.phoneDark).src" width="780" height="1688" alt="TPHome blinds on mobile" loading="lazy" decoding="async" />
              </div>
              <figcaption>{{ lang === 'es' ? 'Control de persianas en el móvil.' : 'Blind controls on mobile.' }}</figcaption>
            </figure>
          </div>
        </section>
      </template>

      <div class="sw-divider" aria-hidden="true" />

      <!-- Previous / Next navigation -->
      <nav class="pr-next" :aria-label="L.next">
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
.pr-crumbs a {
  color: var(--fg-2);
  text-decoration: none;
  transition: color 0.18s ease;
}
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
.pr-summary {
  margin: 0 0 24px;
  color: var(--fg-2);
  font-size: 16px;
  max-width: 56ch;
}
.pr-links { display: flex; flex-wrap: wrap; gap: 20px; }

.pr-specs dl {
  margin: 0;
  border-top: 1px solid var(--line);
}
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
.pr-para {
  margin: 0 0 18px;
  font-size: 16px;
  line-height: 1.68;
  color: var(--fg-2);
  max-width: 62ch;
}
.pr-para:last-child { margin-bottom: 0; }

.pr-features {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}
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

.pr-routes {
  margin: 28px 0 0;
  border-top: 1px solid var(--line);
}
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

/* Gallery */
.pr-gal-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}
.pr-strip {
  display: flex;
  gap: 22px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 6px 2px 16px;
}
.pr-strip-fig {
  flex: 0 0 230px;
  margin: 0;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.pr-strip-phone {
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.2);
}
.sw[data-theme='dark'] .pr-strip-phone { border-color: rgba(255, 255, 255, 0.11); }
.pr-strip-phone img { width: 100%; display: block; }
.pr-strip-fig figcaption { font-size: 13.5px; color: var(--fg-2); line-height: 1.45; }

.pr-duo {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.72fr);
  gap: 28px;
  align-items: start;
}
.pr-duo figure { margin: 0; display: flex; flex-direction: column; gap: 12px; }
.pr-duo figcaption { font-size: 14px; color: var(--fg-2); }
.pr-duo-box { border-radius: 14px; border: 1px solid var(--line); }
.pr-mobile-shell {
  max-width: 245px;
  margin: 0 auto;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.2);
}
.pr-mobile-shell img { width: 100%; display: block; }

/* Prev / Next */
.pr-next {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 20px;
  padding-bottom: clamp(48px, 7vh, 80px);
}
.pr-next-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-decoration: none;
  color: var(--fg);
  transition: opacity 0.2s ease;
}
.pr-next-item:hover { opacity: 0.75; }
.pr-next-item strong { font-family: var(--display); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
.pr-next-right { text-align: right; align-items: flex-end; }
.pr-next-all { justify-self: center; }

@media (max-width: 900px) {
  .pr-hero-grid,
  .pr-sec,
  .pr-duo { grid-template-columns: 1fr; }
  .pr-sec-h { position: static; }
  .pr-flow { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pr-routes > div { grid-template-columns: 1fr; gap: 6px; }
  .pr-phones { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .pr-phone-fig.is-center { transform: none; }
}
@media (max-width: 600px) {
  .pr-flow { grid-template-columns: 1fr; }
  .pr-next { grid-template-columns: 1fr 1fr; }
  .pr-next-all { grid-column: 1 / -1; order: 3; justify-self: start; }
}
</style>
