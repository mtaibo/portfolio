<script setup>
import { ref } from 'vue'
import { links } from '../concepts/data.js'
import { githubPath, linkedinPath } from './icons.js'

defineProps({
  looking: { type: String, required: true },
  location: { type: String, required: true },
  cvLabel: { type: String, required: true },
  cvHref: { type: String, required: true },
  standalone: { type: Boolean, default: false },
})

const linksEl = ref(null)
defineExpose({ linksEl })
</script>

<template>
  <footer id="contact" class="sw-footer" :class="{ 'sw-footer-standalone': standalone }">
    <div :class="{ 'sw-wrap': standalone }">
      <div class="sw-rail-grid sw-rail-center">
        <div class="sw-rail">
          <h2 class="sw-h2-sm">{{ looking }}</h2>
          <p class="sw-sub">{{ location }}</p>
        </div>
        <div ref="linksEl" class="sw-foot-links">
          <a :href="links.mailto" class="sw-link-icon primary">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="3.25" width="12" height="9.5" rx="1.4" />
              <path d="m2.5 4.25 5.5 4.2 5.5-4.2" />
            </svg>
            <span>{{ links.email }}</span>
          </a>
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
            <span>{{ cvLabel }}</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
