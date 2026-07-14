import { createRouter, createWebHistory } from 'vue-router'
import { useSimulationStore } from '@/stores/simulation'

import WelcomeView from '@/views/WelcomeView.vue'
import TrackingView from '@/views/TrackingView.vue'
import SimulationView from '@/views/SimulationView.vue'
import CompareView from '@/views/CompareView.vue'
import ResultsView from '@/views/ResultsView.vue'

const routes = [
  {
    path: '/',
    name: 'welcome',
    component: WelcomeView
  },
  {
    path: '/tracking',
    name: 'tracking',
    component: TrackingView
  },
  {
    path: '/simulation',
    name: 'simulation',
    component: SimulationView
  },
  {
    path: '/compare',
    name: 'compare',
    component: CompareView
  },
  {
    path: '/results',
    name: 'results',
    component: ResultsView
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Sync router navigation with Pinia store's currentPage state
router.afterEach((to) => {
  const store = useSimulationStore()
  if (to.name && store.currentPage !== to.name) {
    store.currentPage = to.name
  }
})

export default router
