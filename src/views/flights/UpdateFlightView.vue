<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12 max-w-4xl">
      <div class="mb-8">
        <button
          @click="router.push('/flights')"
          class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors mb-4"
        >
          <ArrowLeft :size="20" />
          Back
        </button>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Update Flight</h1>
        <p class="text-gray-600">Update flight schedule, baggage, facilities, and class configuration.</p>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else-if="!flight" class="text-center py-12">
        <AlertCircle :size="48" class="mx-auto mb-4 text-red-400" />
        <p class="text-lg text-gray-600">Flight not found</p>
      </div>

      <div v-else-if="flight.status !== 1 && flight.status !== 4" class="bg-red-50 border-2 border-red-200 rounded-xl p-8 text-center">
        <AlertCircle :size="64" class="mx-auto mb-4 text-red-600" />
        <h2 class="text-2xl font-bold text-red-800 mb-2">Cannot Update Flight</h2>
        <p class="text-red-700">
          This flight cannot be updated because its status is "{{ getStatusText(flight.status) }}".
          Only flights with status "Scheduled" or "Delayed" can be updated.
        </p>
      </div>

      <form v-else @submit.prevent="handleSubmit" class="space-y-6">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Info :size="24" class="text-blue-600" />
            Flight Information (Read Only)
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Flight ID</label>
              <input
                :value="flight.id"
                type="text"
                disabled
                class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <input
                :value="getStatusText(flight.status)"
                type="text"
                disabled
                class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Airline</label>
              <input
                :value="`${flight.airline.name} (${flight.airline.country})`"
                type="text"
                disabled
                class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Airplane</label>
              <input
                :value="flight.airplane.model"
                type="text"
                disabled
                class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>

            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-2">Route</label>
              <div class="flex items-center gap-3 px-4 py-2 border border-gray-300 rounded-lg bg-gray-100">
                <span class="font-semibold text-gray-800">{{ flight.originAirportCode }}</span>
                <ArrowRight :size="20" class="text-gray-600" />
                <span class="font-semibold text-gray-800">{{ flight.destinationAirportCode }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar :size="24" class="text-green-600" />
            Schedule & Terminal Information
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Departure Date & Time <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.departureTime"
                type="datetime-local"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Arrival Date & Time <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.arrivalTime"
                type="datetime-local"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Terminal <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.terminal"
                type="text"
                required
                placeholder="e.g., 1A"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Gate <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.gate"
                type="text"
                required
                placeholder="e.g., A12"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Luggage :size="24" class="text-blue-600" />
            Baggage & Facilities
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Baggage Allowance (kg) <span class="text-red-500">*</span>
              </label>
              <input
                v-model.number="formData.baggageAllowance"
                type="number"
                required
                min="0"
                placeholder="e.g., 20"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Facilities <span class="text-red-500">*</span>
              </label>
              <input
                v-model="formData.facilities"
                type="text"
                required
                placeholder="e.g., WiFi, Meal, Entertainment"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Armchair :size="24" class="text-green-600" />
              Class Configuration
            </h2>
            <button
              type="button"
              @click="addClass"
              :disabled="formData.classes.length >= 3"
              class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus :size="20" />
              Add Class
            </button>
          </div>

          <div class="space-y-4">
            <div
              v-for="(classItem, index) in formData.classes"
              :key="index"
              class="p-4 border-2 border-gray-200 rounded-lg relative"
            >
              <button
                v-if="formData.classes.length > 1"
                type="button"
                @click="removeClass(index)"
                class="absolute top-2 right-2 p-1 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
              >
                <X :size="20" />
              </button>

              <h3 class="text-lg font-semibold text-gray-700 mb-3">Class {{ index + 1 }}</h3>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Class Type <span class="text-red-500">*</span>
                  </label>
                  <select
                    v-model="classItem.classType"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Class Type</option>
                    <option value="Economic">Economic</option>
                    <option value="Business">Business</option>
                    <option value="First">First</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Seat Capacity <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model.number="classItem.seatCapacity"
                    type="number"
                    required
                    min="1"
                    placeholder="e.g., 150"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Price ($) <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model.number="classItem.price"
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    placeholder="e.g., 299.99"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p class="text-sm font-medium text-gray-700">
              Total Capacity: <span class="text-xl font-bold text-blue-600">{{ totalCapacity }}</span> seats
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <button
            type="button"
            @click="router.push('/flights')"
            class="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="submitting"
            class="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ submitting ? 'Updating...' : 'Update Flight' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useFlightStore } from '@/stores/flightStore'
import type { FlightResponse, FlightPayload, ClassFlightPayload } from '@/interfaces/flight.interface'
import {
  ArrowLeft,
  ArrowRight,
  Info,
  Calendar,
  Luggage,
  Armchair,
  Plus,
  X,
  AlertCircle,
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const flightStore = useFlightStore()

const flight = ref<FlightResponse | null>(null)
const loading = ref(true)
const submitting = ref(false)

const formData = ref<FlightPayload>({
  airlineId: '',
  airplaneId: '',
  terminal: '',
  gate: '',
  baggageAllowance: 0,
  facilities: '',
  originAirportCode: '',
  destinationAirportCode: '',
  departureTime: '',
  arrivalTime: '',
  classes: [],
})

const totalCapacity = computed(() => {
  return formData.value.classes.reduce((sum, classItem) => sum + (classItem.seatCapacity || 0), 0)
})

const getStatusText = (status: number) => {
  const statusMap: Record<number, string> = {
    1: 'Scheduled',
    2: 'In Flight',
    3: 'Finished',
    4: 'Delayed',
    5: 'Cancelled',
  }
  return statusMap[status] || 'Unknown'
}

const addClass = () => {
  if (formData.value.classes.length < 3) {
    formData.value.classes.push({
      classType: '',
      seatCapacity: 0,
      price: 0,
    })
  }
}

const removeClass = (index: number) => {
  if (formData.value.classes.length > 1) {
    formData.value.classes.splice(index, 1)
  }
}

const formatDateTimeForInput = (dateString: string) => {
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

const handleSubmit = async () => {
  if (formData.value.classes.length === 0) {
    alert('Please add at least one class')
    return
  }

  submitting.value = true
  try {
    await flightStore.updateFlight(route.params.id as string, formData.value)
    router.push('/flights')
  } catch (error) {
    console.error('Failed to update flight:', error)
  } finally {
    submitting.value = false
  }
}

const loadData = async () => {
  loading.value = true
  const flightId = route.params.id as string
  const flightData = await flightStore.getFlightById(flightId)

  if (flightData) {
    flight.value = flightData

    formData.value = {
      airlineId: flightData.airline.id,
      airplaneId: (flightData.airplane as any).id,
      terminal: flightData.terminal,
      gate: flightData.gate,
      baggageAllowance: flightData.baggageAllowance,
      facilities: flightData.facilities,
      originAirportCode: flightData.originAirportCode,
      destinationAirportCode: flightData.destinationAirportCode,
      departureTime: formatDateTimeForInput(flightData.departureTime),
      arrivalTime: formatDateTimeForInput(flightData.arrivalTime),
      classes: flightData.classes.map(c => ({
        classType: c.classType,
        seatCapacity: c.seatCapacity,
        price: c.price,
      })),
    }
  }

  loading.value = false
}

onMounted(loadData)
</script>
