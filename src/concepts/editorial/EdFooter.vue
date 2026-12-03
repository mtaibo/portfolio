<template>
  <footer id="contact" class="ed-foot">
    <div class="ed-wrap">
      <p class="ed-foot-label">{{ c.labels.contact }}</p>
      <a :href="links.mailto" class="ed-foot-mail">{{ links.email }}</a>
      <p class="ed-foot-looking">{{ c.looking }}</p>
      <div class="ed-foot-grid">
        <ul class="ed-foot-links">
          <li><a :href="links.github" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a :href="links.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a :href="cvHref" target="_blank" rel="noopener">{{ c.nav.cv }}</a></li>
        </ul>
        <p class="ed-foot-place">{{ c.labels.location }}<br />© 2026 Miguel Taibo</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { links } from '../data.js'
defineProps({ c: Object, cvHref: String })
</script>
