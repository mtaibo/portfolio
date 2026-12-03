<template>
  <header class="ed-head" :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen }">
    <div class="ed-wrap ed-head-in">
      <component :is="tag('#top')" v-bind="link('#top')" class="ed-mark" @click="menuOpen = false">{{ c.name }}</component>

      <nav class="ed-nav" :aria-label="c.nav.menu">
        <ul>
          <li><component :is="tag('#work')" v-bind="link('#work')" :aria-current="current === 'work' ? 'true' : undefined">{{ c.nav.work }}</component></li>
          <li><component :is="tag('#about')" v-bind="link('#about')">{{ c.nav.about }}</component></li>
          <li><a :href="cvHref" target="_blank" rel="noopener">{{ c.nav.cv }}</a></li>
          <li><component :is="tag('#contact')" v-bind="link('#contact')">{{ c.nav.contact }}</component></li>
        </ul>
      </nav>

      <span class="ed-sep" aria-hidden="true"></span>
      <ul class="ed-accounts" :aria-label="c.nav.elsewhere">
        <li>
          <a :href="links.github" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path :d="githubPath" /></svg>GitHub
          </a>
        </li>
        <li>
          <a :href="links.linkedin" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path :d="linkedinPath" /></svg>LinkedIn
          </a>
        </li>
      </ul>
      <span class="ed-sep" aria-hidden="true"></span>

      <div class="ed-tools">
        <button type="button" class="ed-tool ed-lang" :aria-label="c.nav.lang" @click="toggleLang">
          <span class="ed-tool-text">{{ c.nav.langShort }}</span>
        </button>
        <button type="button" class="ed-tool ed-theme" :aria-label="theme === 'dark' ? c.nav.toLight : c.nav.toDark" @click="toggleTheme">
          <svg v-if="theme === 'dark'" viewBox="0 0 24 24" aria-hidden="true" class="ed-icon-line">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true" class="ed-icon-line">
            <path d="M20 14.6A8 8 0 0 1 9.4 4a8 8 0 1 0 10.6 10.6Z" />
          </svg>
        </button>
        <button
          ref="menuButton"
          type="button"
          class="ed-menu-btn"
          :aria-expanded="menuOpen"
          aria-controls="ed-menu"
          @click="toggleMenu"
        >{{ menuOpen ? c.nav.close : c.nav.menu }}</button>
      </div>
    </div>
    <div id="ed-menu" class="ed-menu" :class="{ 'is-open': menuOpen }" :inert="!menuOpen || undefined" @keydown.esc="closeMenu(true)">
      <ul class="ed-wrap">
        <li><component :is="tag('#work')" v-bind="link('#work')" @click="closeMenu()">{{ c.nav.work }}</component></li>
        <li><component :is="tag('#about')" v-bind="link('#about')" @click="closeMenu()">{{ c.nav.about }}</component></li>
        <li><a :href="cvHref" target="_blank" rel="noopener" @click="closeMenu()">{{ c.nav.cv }}</a></li>
        <li><component :is="tag('#contact')" v-bind="link('#contact')" @click="closeMenu()">{{ c.nav.contact }}</component></li>
        <li class="ed-menu-accounts">
          <a :href="links.github" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { links } from '../data.js'
import { HOME } from './useEditorial.js'
import { githubPath, linkedinPath } from './icons.js'

const props = defineProps({
  c: Object,
  theme: String,
  cvHref: String,
  toggleLang: Function,
  toggleTheme: Function,
  // On a case study, "Work" is the current section.
  current: String,
  // The contact section lives in this page's footer, so its link never leaves the page.
  local: { type: Boolean, default: false },
})

// Sections live on the home; from a case study the links go back to it, except Contact, which every page has.
// On the home itself they are plain anchors, so none of them claims to be the current page.
const isLocal = (hash) => props.local || hash === '#contact'
const tag = (hash) => (isLocal(hash) ? 'a' : 'router-link')
const link = (hash) => (isLocal(hash) ? { href: hash } : { to: { path: HOME, hash } })


// A hairline appears once the page moves.
const scrolled = ref(false)
let raf = 0
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => { scrolled.value = scrollY > 8; raf = 0 })
}
onMounted(() => { addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => removeEventListener('scroll', onScroll))

// Mobile menu
const menuOpen = ref(false)
const menuButton = ref(null)
function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) nextTick(() => document.querySelector('#ed-menu a')?.focus())
}
function closeMenu(returnFocus = false) {
  menuOpen.value = false
  if (returnFocus) menuButton.value?.focus()
}
</script>
