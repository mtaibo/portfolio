<script setup>
import { ref, watch } from 'vue'
import { links } from '../concepts/data.js'
import { githubPath, linkedinPath } from './icons.js'

const props = defineProps({
  nav: { type: Object, required: true },
  name: { type: String, required: true },
  theme: { type: String, required: true },
  cvHref: { type: String, required: true },
  toggleLang: { type: Function, required: true },
  toggleTheme: { type: Function, required: true },
  activeSection: { type: String, default: '' },
  showLinks: { type: Boolean, default: true },
  bordered: { type: Boolean, default: false },
  local: { type: Boolean, default: false },
})

const menuOpen = ref(false)
watch(menuOpen, (open) => {
  if (typeof document !== 'undefined') document.body.style.overflow = open ? 'hidden' : ''
})

const isLocal = (hash) => props.local || hash === '#contact'
const tagOf = (hash) => (isLocal(hash) ? 'a' : 'router-link')
const bindOf = (hash) => (isLocal(hash) ? { href: hash } : { to: { path: '/', hash } })
</script>

<template>
  <header class="sw-head" :class="{ bordered: bordered || menuOpen }">
    <div class="sw-wrap sw-head-in">
      <component :is="local ? 'a' : 'router-link'" v-bind="local ? { href: '#top' } : { to: '/' }" class="sw-mark" @click="menuOpen = false">
        {{ name }}
      </component>

      <nav class="sw-nav" aria-label="Primary">
        <component :is="tagOf('#work')" v-bind="bindOf('#work')" :class="{ active: activeSection === 'work' }">
          {{ nav.work }}
        </component>
        <component :is="tagOf('#about')" v-bind="bindOf('#about')" :class="{ active: activeSection === 'about' }">
          {{ nav.about }}
        </component>
        <component :is="tagOf('#contact')" v-bind="bindOf('#contact')" :class="{ active: activeSection === 'contact' }">
          {{ nav.contact }}
        </component>
      </nav>

      <div class="sw-right">
        <div class="sw-top-accts" :class="{ visible: showLinks }" :aria-hidden="!showLinks">
          <a :href="links.github" target="_blank" rel="noopener noreferrer" :tabindex="showLinks ? 0 : -1" class="sw-top-acct" title="GitHub">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path :d="githubPath" fill="currentColor" /></svg>
            <span>GitHub</span>
          </a>
          <a :href="links.linkedin" target="_blank" rel="noopener noreferrer" :tabindex="showLinks ? 0 : -1" class="sw-top-acct" title="LinkedIn">
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path :d="linkedinPath" fill="currentColor" /></svg>
            <span>LinkedIn</span>
          </a>
          <a :href="cvHref" target="_blank" rel="noopener" :tabindex="showLinks ? 0 : -1" class="sw-top-acct" :title="nav.cv">
            <svg viewBox="0 0 16 16" width="13.5" height="13.5" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9.5 1.75H4.25A1.25 1.25 0 0 0 3 3v10a1.25 1.25 0 0 0 1.25 1.25h7.5A1.25 1.25 0 0 0 13 13V5.25L9.5 1.75Z" />
              <path d="M9.25 1.75v3.5h3.5M5.5 8.5h5M5.5 11h3.5" />
            </svg>
            <span>{{ nav.cv }}</span>
          </a>
        </div>

        <div class="sw-tools">
          <button type="button" class="sw-ghost-btn sw-mono" :aria-label="nav.lang" @click="toggleLang">
            {{ nav.langShort }}
          </button>
          <button
            type="button"
            class="sw-ghost-btn sw-icon-only"
            :aria-label="theme === 'dark' ? nav.toLight : nav.toDark"
            @click="toggleTheme"
          >
            <svg v-if="theme === 'dark'" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <circle cx="10" cy="10" r="3.4" />
              <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" stroke-linecap="round" />
            </svg>
            <svg v-else viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M16.5 11.7A6.8 6.8 0 0 1 8.3 3.5a6.8 6.8 0 1 0 8.2 8.2Z" stroke-linejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            class="sw-ghost-btn sw-icon-only sw-burger"
            :aria-expanded="menuOpen"
            :aria-label="menuOpen ? nav.close : nav.menu"
            @click="menuOpen = !menuOpen"
          >
            <span class="sw-burger-i" :class="{ open: menuOpen }" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
    </div>
  </header>

  <transition name="sw-fade">
    <div v-if="menuOpen" class="sw-backdrop" @click="menuOpen = false" />
  </transition>
  <transition name="sw-slide">
    <aside v-if="menuOpen" class="sw-drawer" aria-label="Mobile navigation">
      <div class="sw-wrap">
        <div class="sw-drawer-links">
          <component :is="tagOf('#work')" v-bind="bindOf('#work')" @click="menuOpen = false">{{ nav.work }}</component>
          <component :is="tagOf('#about')" v-bind="bindOf('#about')" @click="menuOpen = false">{{ nav.about }}</component>
          <component :is="tagOf('#contact')" v-bind="bindOf('#contact')" @click="menuOpen = false">{{ nav.contact }}</component>
        </div>
        <div class="sw-drawer-accts">
          <a :href="links.github" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a :href="cvHref" target="_blank" rel="noopener">{{ nav.cv }}</a>
          <a :href="links.mailto">{{ links.email }}</a>
        </div>
      </div>
    </aside>
  </transition>
</template>
