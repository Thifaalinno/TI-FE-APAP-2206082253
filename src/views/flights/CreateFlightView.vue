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
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Create New Flight</h1>
        <p class="text-gray-600">Fill in the information below to create a new flight.</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Building :size="24" class="text-blue-600" />
            Aircraft Selection
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Airline <span class="text-red-500">*</span>
              </label>
              <select
                v-model="formData.airlineId"
                @change="onAirlineChange"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Airline</option>
                <option v-for="airline in airlines" :key="airline.id" :value="airline.id">
                  {{ airline.name }} ({{ airline.country }})
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Airplane <span class="text-red-500">*</span>
              </label>
              <select
                v-model="formData.airplaneId"
                required
                :disabled="!formData.airlineId || filteredAirplanes.length === 0"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Select Airplane</option>
                <option v-for="airplane in filteredAirplanes" :key="(airplane as any).id" :value="(airplane as any).id">
                  {{ airplane.model }} - {{ airplane.seatCapacity }} seats
                </option>
              </select>
              <p v-if="formData.airlineId && filteredAirplanes.length === 0" class="text-sm text-red-500 mt-1">
                No airplanes available for this airline
              </p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Building2 :size="24" class="text-green-600" />
            Terminal & Gate Information
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin :size="24" class="text-blue-600" />
            Route Information
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Origin Airport <span class="text-red-500">*</span>
              </label>
              <select
                v-model="formData.originAirportCode"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Origin Airport</option>
                <option v-for="airport in airports" :key="airport.iata" :value="airport.iata">
                  {{ airport.iata }} - {{ airport.name }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Destination Airport <span class="text-red-500">*</span>
              </label>
              <select
                v-model="formData.destinationAirportCode"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Destination Airport</option>
                <option v-for="airport in airports" :key="airport.iata" :value="airport.iata">
                  {{ airport.iata }} - {{ airport.name }}
                </option>
              </select>
            </div>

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
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Armchair :size="24" class="text-green-600" />
              Class Information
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
                    Price (Rp) <span class="text-red-500">*</span>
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
            {{ submitting ? 'Creating...' : 'Create Flight' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFlightStore } from '@/stores/flightStore'
import { useAirplaneStore } from '@/stores/airplaneStore'
import type { FlightPayload, ClassFlightPayload } from '@/interfaces/flight.interface'
import type { AirlineResponse, AirplaneResponse } from '@/interfaces/airplane.interface'
import {
  ArrowLeft,
  Building,
  Building2,
  MapPin,
  Armchair,
  Plus,
  X,
} from 'lucide-vue-next'
import { AIRPORTS } from '@/constants/airports'

const router = useRouter()
const flightStore = useFlightStore()
const airplaneStore = useAirplaneStore()

const airlines = ref<AirlineResponse[]>([])
const airplanes = ref<AirplaneResponse[]>([])
const airports = AIRPORTS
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
  classes: [
    {
      classType: '',
      seatCapacity: 0,
      price: 0,
    },
  ],
})

const filteredAirplanes = computed(() => {
  if (!formData.value.airlineId) return []
  return airplanes.value.filter(
    (airplane) => airplane.airline.id === formData.value.airlineId && !airplane.isDeleted
  )
})

const totalCapacity = computed(() => {
  return formData.value.classes.reduce((sum, classItem) => sum + (classItem.seatCapacity || 0), 0)
})

const onAirlineChange = () => {
  formData.value.airplaneId = ''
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

const handleSubmit = async () => {
  if (formData.value.classes.length === 0) {
    alert('Please add at least one class')
    return
  }

  submitting.value = true
  try {
    await flightStore.createFlight(formData.value)
    router.push('/flights')
  } catch (error) {
    console.error('Failed to create flight:', error)
  } finally {
    submitting.value = false
  }
}

const loadData = async () => {
  const [airlinesData, airplanesData] = await Promise.all([
    airplaneStore.getAllAirlines(),
    airplaneStore.getAllAirplanes(),
  ])
  if (airlinesData) airlines.value = airlinesData
  if (airplanesData) airplanes.value = airplanesData
}

onMounted(loadData)
</script>
