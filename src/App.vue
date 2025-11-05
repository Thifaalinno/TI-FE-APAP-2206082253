<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div class="min-h-screen pt-16">
    <Navbar />
    <RouterView />
  </div>
</template>
