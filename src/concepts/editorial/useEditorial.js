// The shell every Editorial page shares: fonts, theme, page background, the browser's colour scheme and language.
import { computed, onBeforeUnmount, watchEffect } from 'vue'
import { useConcept } from '../useConcept.js'
import { useTheme } from '../useTheme.js'
import { links } from '../data.js'
import './editorial.css'

// The page background behind each theme; the same values as --bg in editorial.css.
const PAGE = { light: '#f2efe7', dark: '#161513' }
const FONTS = 'https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&display=swap'

// The Editorial design is the live site (Dec 2026): the home at /, a page per project at /<id>.
export const HOME = '/'
export const caseRoute = (id) => `/${id}`

export function useEditorial(root) {
  const { theme, toggleTheme } = useTheme()
  const { c, lang, toggleLang } = useConcept({ root, background: () => PAGE[theme.value], fonts: [FONTS] })

  const html = document.documentElement
  const previousScheme = html.style.colorScheme
  const stop = watchEffect(() => {
    html.style.colorScheme = theme.value
    html.lang = lang.value
  })
  onBeforeUnmount(() => {
    stop()
    html.style.colorScheme = previousScheme
  })

  const cvHref = computed(() => (lang.value === 'es' ? links.cvEs : links.cv))
  const themed = (light, dark) => (theme.value === 'dark' ? dark : light)
  return { c, lang, toggleLang, theme, toggleTheme, cvHref, themed }
}
