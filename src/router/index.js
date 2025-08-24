import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '../components/MainPage.vue'
import Completed from '../components/Completed.vue'

const routes = [
  {
    path: '/',
    name: 'MainPage',
    component: MainPage
  },
  {
    path: '/completed',
    name: 'Completed',
    component: Completed
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
