<template>
  <nav
    class="fixed top-0 left-0 right-0 h-16 flex flex-row items-center justify-between px-6 bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg z-[9999]"
  >
    <div class="text-xl font-bold">Flight Management</div>

    <div class="flex gap-6">
      <router-link
        to="/"
        class="hover:text-green-200 transition-colors duration-200 font-medium"
        active-class="border-b-2 border-white"
      >
        Home
      </router-link>
      <router-link
        to="/airplanes"
        class="hover:text-green-200 transition-colors duration-200 font-medium"
        active-class="border-b-2 border-white"
      >
        Airplanes
      </router-link>
      <router-link
        to="/flights"
        class="hover:text-green-200 transition-colors duration-200 font-medium"
        active-class="border-b-2 border-white"
      >
        Flights
      </router-link>
      <router-link
        to="/bookings"
        class="hover:text-green-200 transition-colors duration-200 font-medium"
        active-class="border-b-2 border-white"
      >
        Bookings
      </router-link>
    </div>
  </nav>
</template>

<script setup lang="ts"></script>
