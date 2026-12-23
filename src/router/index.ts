import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { projects, profile } from '@/data/portfolio'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // The panorama restores fractional positions itself, including on Back and Forward.
  scrollBehavior: () => false,
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/projects/:id', name: 'project', component: () => import('@/views/ProjectView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
router.beforeEach((to) => {
  if (to.name === 'project' && !projects.some((item) => item.id === to.params.id))
    return { name: 'home', hash: '#projects' }
})
router.afterEach((to) => {
  const project = projects.find((item) => item.id === to.params.id)
  document.title = project
    ? project.title + ' — ' + profile.name
    : profile.name + ' — ' + profile.title
})
export default router
