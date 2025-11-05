<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="max-w-2xl mx-auto">
        <div class="mb-8">
          <button
            @click="router.push('/airplanes')"
            class="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition-colors"
          >
            <ArrowLeft :size="20" />
            Back to Airplanes
          </button>
          <h1 class="text-4xl font-bold text-gray-800 mb-2">Edit Airplane</h1>
          <p class="text-gray-600">
            Update the airplane information. Modify the fields below as needed.
          </p>
        </div>

        <div v-if="loading" class="flex justify-center items-center py-20">
          <div
            class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
          ></div>
        </div>

        <div v-else class="bg-white rounded-xl shadow-lg p-8">
          <form @submit.prevent="handleSubmit">
            <div class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Airline <span class="text-red-600">*</span>
                </label>
                <select
                  v-model="formData.airlineId"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="" disabled>Select an airline</option>
                  <option v-for="airline in activeAirlines" :key="airline.id" :value="airline.id">
                    {{ airline.name }}
                  </option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Model <span class="text-red-600">*</span>
                </label>
                <input
                  v-model="formData.model"
                  type="text"
                  required
                  placeholder="e.g., Boeing 737-800"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Seat Capacity <span class="text-red-600">*</span>
                </label>
                <input
                  v-model.number="formData.seatCapacity"
                  type="number"
                  required
                  min="1"
                  placeholder="e.g., 189"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Manufacture Year <span class="text-red-600">*</span>
                </label>
                <input
                  v-model.number="formData.manufactureYear"
                  type="number"
                  required
                  :min="1900"
                  :max="currentYear"
                  placeholder="e.g., 2020"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div class="flex gap-3 mt-8">
              <button
                type="button"
                @click="router.push('/airplanes')"
                class="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                :disabled="submitting"
                class="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all font-medium disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Save :size="20" v-if="!submitting" />
                <span v-if="submitting">Updating...</span>
                <span v-else>Update Airplane</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAirplaneStore } from '@/stores/airplaneStore'
import type { AirlineResponse, AirplanePayload } from '@/interfaces/airplane.interface'
import { ArrowLeft, Save } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const airplaneStore = useAirplaneStore()

const airlines = ref<AirlineResponse[]>([])
const activeAirlines = ref<AirlineResponse[]>([])
const loading = ref(true)
const submitting = ref(false)
const currentYear = new Date().getFullYear()

const formData = ref<AirplanePayload>({
  airlineId: '',
  model: '',
  seatCapacity: 1,
  manufactureYear: currentYear,
})

const handleSubmit = async () => {
  const airplaneId = route.params.id as string
  submitting.value = true
  try {
    await airplaneStore.updateAirplane(airplaneId, formData.value)
    router.push('/airplanes')
  } catch (error) {
    console.error('Failed to update airplane:', error)
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  const airplaneId = route.params.id as string

  const [airlinesData, airplaneData] = await Promise.all([
    airplaneStore.getAllAirlines(),
    airplaneStore.getAirplaneById(airplaneId),
  ])

  if (airlinesData) {
    airlines.value = airlinesData
    activeAirlines.value = airlinesData.filter((airline) => !(airline as any).isDeleted)
  }

  if (airplaneData) {
    formData.value = {
      airlineId: airplaneData.airline.id,
      model: airplaneData.model,
      seatCapacity: airplaneData.seatCapacity,
      manufactureYear: Number(airplaneData.manufactureYear),
    }
  }

  loading.value = false
})
</script>
