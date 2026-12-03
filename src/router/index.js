import { createRouter, createWebHistory } from 'vue-router'
import Home from '../concepts/editorial/EditorialConcept.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { concept: true }
  },
  {
    path: '/story',
    name: 'story',
    component: () => import('../concepts/editorial/EditorialStory.vue'),
    meta: { concept: true }
  },
  {
    path: '/:projectId(grade|tpcloud|tphome|hackudc26|dotfiles)',
    name: 'project',
    component: () => import('../concepts/editorial/EditorialCase.vue'),
    props: true,
    meta: { concept: true }
  },
  // Any other address goes home instead of a blank page.
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      // Land below the sticky header (the router ignores scroll-margin in WebKit).
      const root = document.querySelector('.cx-root')
      const header = root ? parseInt(getComputedStyle(root).getPropertyValue('--cx-header')) || 0 : 0
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const smooth = to.path === from.path && !reduced
      return { el: to.hash, top: header, behavior: smooth ? 'smooth' : 'auto' }
    }
    // A new page starts at its top at once, not with the smooth scroll used for anchors.
    return { top: 0, behavior: 'instant' }
  }
})

export default router
