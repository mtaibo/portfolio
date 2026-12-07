import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../site/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { concept: true },
  },
  {
    path: '/story',
    name: 'story',
    component: () => import('../site/StoryView.vue'),
    meta: { concept: true },
  },
  {
    path: '/:projectId(grade|tpcloud|tphome|hackudc26|dotfiles)',
    name: 'project',
    component: () => import('../site/ProjectView.vue'),
    props: true,
    meta: { concept: true },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      const root = document.querySelector('.cx-root')
      const header = root ? parseInt(getComputedStyle(root).getPropertyValue('--cx-header')) || 0 : 0
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const smooth = to.path === from.path && !reduced
      return { el: to.hash, top: header, behavior: smooth ? 'smooth' : 'auto' }
    }
    return { top: 0, behavior: 'instant' }
  },
})

export default router
