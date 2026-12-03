<template>
  <div ref="root" class="cx-root ci">
    <main class="ci-main">
      <p class="ci-kicker">migueltaibo.com · {{ lang === 'es' ? 'rediseño' : 'redesign' }}</p>
      <h1>{{ lang === 'es' ? 'Tres propuestas para elegir' : 'Three directions to choose from' }}</h1>
      <p class="ci-lede">
        {{ lang === 'es'
          ? 'Prototipos navegables con el mismo contenido real. La portada actual en / no ha cambiado.'
          : 'Working prototypes with the same real content. The current home at / is unchanged.' }}
      </p>
      <ol class="ci-list">
        <li v-for="item in concepts" :key="item.id">
          <router-link :to="item.path" class="ci-item">
            <span class="ci-n">{{ item.n }}</span>
            <span class="ci-name">{{ item.name }}</span>
            <span class="ci-desc">{{ item[lang] ?? item.en }}</span>
          </router-link>
        </li>
      </ol>
      <p class="ci-foot">
        <button type="button" class="ci-lang" @click="toggleLang">{{ c.nav.lang }}</button>
        · <router-link to="/">{{ lang === 'es' ? 'Portada actual' : 'Current home' }}</router-link>
      </p>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { concepts } from './data.js'
import { useConcept } from './useConcept.js'

const root = ref(null)
const { c, lang, toggleLang } = useConcept({ background: '#111110', root })
</script>

<style scoped>
.ci {
  background: #111110;
  color: #ecebe7;
  font-family: Inter, system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 64px 16px;
  --cx-focus: #ecebe7;
}
.ci-main {
  width: min(720px, 100%);
}
.ci-kicker {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 12px;
  color: #8c8a85;
  margin: 0 0 24px;
}
h1 {
  font-size: clamp(32px, 6vw, 52px);
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-weight: 600;
  margin: 0;
}
.ci-lede {
  color: #a3a19c;
  font-size: 17px;
  line-height: 1.5;
  margin: 16px 0 40px;
  max-width: 52ch;
}
.ci-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid #2a2927;
}
.ci-item {
  display: grid;
  grid-template-columns: 48px 1fr;
  grid-template-areas: 'n name' 'n desc';
  gap: 4px 0;
  padding: 22px 4px;
  border-bottom: 1px solid #2a2927;
  color: inherit;
  text-decoration: none;
  transition: background-color 0.2s ease, padding 0.25s ease;
}
.ci-item:hover {
  background: #1a1918;
  padding-left: 12px;
}
.ci-n {
  grid-area: n;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 13px;
  color: #8c8a85;
  padding-top: 6px;
}
.ci-name {
  grid-area: name;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.ci-desc {
  grid-area: desc;
  color: #a3a19c;
  font-size: 15px;
}
.ci-foot {
  margin-top: 32px;
  font-size: 14px;
  color: #8c8a85;
}
.ci-foot a,
.ci-lang {
  color: #ecebe7;
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
