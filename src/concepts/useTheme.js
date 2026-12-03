// Light or dark theme. The first visit follows the system; once the visitor picks one, that choice is saved and wins
// on every page and reload. Same pattern as useLanguage: one shared ref, kept in localStorage.
import { ref, watchEffect } from 'vue'

const KEY = 'theme'
const media = typeof matchMedia !== 'undefined' ? matchMedia('(prefers-color-scheme: dark)') : null

function readSaved() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

const saved = ref(readSaved())
const system = ref(media?.matches ? 'dark' : 'light')
media?.addEventListener('change', (e) => { system.value = e.matches ? 'dark' : 'light' })

export const theme = ref(saved.value ?? system.value)
// Without a saved choice the theme keeps following the system, also while the page is open.
watchEffect(() => { if (!saved.value) theme.value = system.value })

export function useTheme() {
  function setTheme(value) {
    theme.value = value
    saved.value = value
    try { localStorage.setItem(KEY, value) } catch { /* private mode: the choice lasts for this visit */ }
  }
  const toggleTheme = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')
  return { theme, setTheme, toggleTheme }
}
