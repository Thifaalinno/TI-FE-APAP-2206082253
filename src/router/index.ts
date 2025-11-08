import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AllAirplanesView from '@/views/airplanes/AllAirplanesView.vue'
import CreateAirplanesView from '@/views/airplanes/CreateAirplanesView.vue'
import UpdateAirplanesView from '@/views/airplanes/UpdateAirplanesView.vue'
import AllFlightsView from '@/views/flights/AllFlightsView.vue'
import DetailFlightView from '@/views/flights/DetailFlightView.vue'
import CreateFlightView from '@/views/flights/CreateFlightView.vue'
import UpdateFlightView from '@/views/flights/UpdateFlightView.vue'
import AllBookingsView from '@/views/bookings/AllBookingsView.vue'
import DetailBookingsView from '@/views/bookings/DetailBookingsView.vue'
import CreateBookingsView from '@/views/bookings/CreateBookingsView.vue'
import UpdateBookingsView from '@/views/bookings/UpdateBookingsView.vue'
import StatisticBookings from '@/views/bookings/StatisticBookings.vue'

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
    {
      path: '/flights',
      name: 'all-flights',
      component: AllFlightsView,
    },
    {
      path: '/flights/:id',
      name: 'flight-details',
      component: DetailFlightView,
    },
    {
      path: '/flights/create',
      name: 'create-flight',
      component: CreateFlightView,
    },
    {
      path: '/flights/:id/update',
      name: 'update-flight',
      component: UpdateFlightView,
    },
    {
      path: '/bookings',
      name: 'all-bookings',
      component: AllBookingsView,
    },
    {
      path: '/bookings/:id',
      name: 'booking-details',
      component: DetailBookingsView,
    },
    {
      path: '/bookings/create',
      name: 'create-booking',
      component: CreateBookingsView,
    },
    {
      path: '/bookings/:id/update',
      name: 'update-booking',
      component: UpdateBookingsView,
    },
    {
      path: '/bookings/statistic',
      name: 'statistic-booking',
      component: StatisticBookings,
    },
  ],
})

export default router
