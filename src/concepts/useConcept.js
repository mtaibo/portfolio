// What every concept page needs: its own fonts, the page background (so iOS overscroll matches), quiet reveals on
// entering the viewport, and the shared language with the rest of the site.
import { computed, onBeforeUnmount, onMounted, watchEffect } from 'vue'
import { useLanguage } from '../composables/useLanguage.js'
import { conceptContent } from './data.js'
import './concepts.css'

function loadFonts(href) {
  if (!href || document.querySelector(`link[data-concept-font="${href}"], link[href="${href}"]`)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  link.dataset.conceptFont = href
  document.head.appendChild(link)
}

export function useConcept({ fonts = [], background = '#fff', root } = {}) {
  const { lang, setLang } = useLanguage()
  const c = computed(() => conceptContent[lang.value] ?? conceptContent.en)
  const toggleLang = () => setLang(lang.value === 'en' ? 'es' : 'en')

  fonts.forEach(loadFonts)

  let observer
  const html = document.documentElement
  const previous = { bg: html.style.backgroundColor, bodyBg: document.body.style.backgroundColor, lang: html.lang }

  // The page background follows the concept (and its theme, when background is a function), so overscroll matches.
  const paint = () => {
    const bg = typeof background === 'function' ? background() : background
    html.style.backgroundColor = bg
    document.body.style.backgroundColor = bg
  }
  let stopPaint
  if (typeof background === 'function') stopPaint = watchEffect(paint)

  onMounted(() => {
    paint()
    html.classList.add('cx-active')
    html.lang = lang.value

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = root?.value
    if (!el) return
    const targets = el.querySelectorAll('[data-reveal]')
    if (reduced || !('IntersectionObserver' in window)) return
    // Content is visible by default; only once JS runs do the targets start hidden, so nothing depends on it.
    el.classList.add('cx-motion')
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('cx-in')
          observer.unobserve(entry.target)
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 })
    targets.forEach((t) => {
      // Whatever is already on screen shows straight away.
      const r = t.getBoundingClientRect()
      if (r.top < innerHeight * 0.95) t.classList.add('cx-in')
      else observer.observe(t)
    })
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    stopPaint?.()
    html.style.backgroundColor = previous.bg
    document.body.style.backgroundColor = previous.bodyBg
    html.classList.remove('cx-active')
    html.lang = previous.lang
  })

  return { c, lang, toggleLang }
}

// Keeps track of which section is on screen, for the navigation's active state.
export function useActiveSection(ids, activeRef) {
  let io
  onMounted(() => {
    io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) activeRef.value = e.target.id
    }, { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
  })
  onBeforeUnmount(() => io?.disconnect())
}
