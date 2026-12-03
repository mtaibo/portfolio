<template>
  <nav class="cx-switch" :aria-label="label">
    <span class="cx-switch-label">{{ label }}</span>
    <ul>
      <li v-for="item in concepts" :key="item.id">
        <router-link :to="item.path" :aria-current="item.id === current ? 'page' : undefined">
          <span class="cx-switch-n">{{ item.n }}</span> {{ item.name }}
        </router-link>
      </li>
      <li><router-link to="/concepts">{{ all }}</router-link></li>
    </ul>
  </nav>
</template>

<script setup>
import { concepts } from './data.js'
defineProps({ current: String, label: String, all: String })
</script>

<style scoped>
.cx-switch {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 16px;
  font-size: 13px;
  line-height: 1.4;
}
.cx-switch-label {
  opacity: 0.6;
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
a {
  color: inherit;
  text-decoration: none;
  opacity: 0.7;
  transition: opacity 0.2s ease;
}
a:hover,
a[aria-current='page'] {
  opacity: 1;
}
a[aria-current='page'] {
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}
.cx-switch-n {
  font-variant-numeric: tabular-nums;
  opacity: 0.6;
}
</style>
