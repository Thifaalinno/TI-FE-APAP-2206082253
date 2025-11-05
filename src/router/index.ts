import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AllAirplanesView from '@/views/airplanes/AllAirplanesView.vue'
import CreateAirplanesView from '@/views/airplanes/CreateAirplanesView.vue'
import UpdateAirplanesView from '@/views/airplanes/UpdateAirplanesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/airplanes',
      name: 'all-airplanes',
      component: AllAirplanesView,
    },
    {
      path: '/airplanes/create',
      name: 'create-airplanes',
      component: CreateAirplanesView,
    },
    {
      path: '/airplanes/:id/update',
      name: 'update-airplanes',
      component: UpdateAirplanesView,
    },
  ],
})

export default router
