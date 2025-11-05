<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="text-center mb-12">
        <h1 class="text-5xl font-bold text-gray-800 mb-4">Flight Management System</h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Your comprehensive solution for managing flights, airplanes, and bookings. Track real-time
          data and streamline your airline operations efficiently.
        </p>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else-if="homeData" class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div
          class="bg-white rounded-xl shadow-lg p-8 border-t-4 border-green-600 hover:shadow-xl transition-shadow"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm font-medium mb-2">Today's Flights</p>
              <p class="text-4xl font-bold text-green-600">{{ homeData.todayFlights }}</p>
            </div>
            <Plane class="text-green-600" :size="48" />
          </div>
        </div>

        <div
          class="bg-white rounded-xl shadow-lg p-8 border-t-4 border-blue-600 hover:shadow-xl transition-shadow"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm font-medium mb-2">Today's Bookings</p>
              <p class="text-4xl font-bold text-blue-600">{{ homeData.todayBookings }}</p>
            </div>
            <Calendar class="text-blue-600" :size="48" />
          </div>
        </div>

        <div
          class="bg-white rounded-xl shadow-lg p-8 border-t-4 border-green-600 hover:shadow-xl transition-shadow"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-600 text-sm font-medium mb-2">Total Airlines</p>
              <p class="text-4xl font-bold text-green-600">{{ homeData.totalAirlines }}</p>
            </div>
            <Building2 class="text-green-600" :size="48" />
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-lg p-10">
        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Quick Actions</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            @click="router.push('/airplanes')"
            class="flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg font-medium"
          >
            <Plane :size="20" />
            Manage Airplanes
          </button>

          <button
            @click="router.push('/flights')"
            class="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg font-medium"
          >
            <MapPin :size="20" />
            View Flights
          </button>

          <button
            @click="router.push('/bookings')"
            class="flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-green-700 text-white py-4 px-6 rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg font-medium"
          >
            <Calendar :size="20" />
            View Bookings
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useHomeStore } from '@/stores/homeStore'
import type { HomeResponse } from '@/interfaces/home.interface'
import { Plane, Calendar, Building2, MapPin } from 'lucide-vue-next'

const router = useRouter()
const homeStore = useHomeStore()
const homeData = ref<HomeResponse | undefined>()
const loading = ref(true)

onMounted(async () => {
  homeData.value = await homeStore.getHomeData()
  loading.value = false
})
</script>
