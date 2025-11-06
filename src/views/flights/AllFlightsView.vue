<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">All Flights</h1>
        <p class="text-gray-600">
          Manage your flights. View, add, edit, and manage flight information including routes,
          schedules, and class configurations.
        </p>
      </div>

      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-semibold text-gray-800">Filters</h2>
          <div class="flex gap-3">
            <button
              @click="resetFilters"
              class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <RotateCcw :size="20" />
              Reset Filters
            </button>
            <button
              @click="router.push('/flights/create')"
              class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
            >
              <Plus :size="20" />
              Create Flight
            </button>
          </div>
        </div>

        <div class="mb-6 flex items-center gap-4">
          <label class="block text-sm font-medium text-gray-700">Booking Type:</label>
          <div class="flex gap-2">
            <button
              @click="bookingType = 'one-way'"
              :class="[
                'px-4 py-2 rounded-lg font-medium transition-colors',
                bookingType === 'one-way'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
              ]"
            >
              One-Way
            </button>
            <button
              @click="bookingType = 'round-trip'"
              :class="[
                'px-4 py-2 rounded-lg font-medium transition-colors',
                bookingType === 'round-trip'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
              ]"
            >
              Round-Trip
            </button>
          </div>
        </div>

        <div v-if="bookingType === 'round-trip' && selectedFirstFlight" class="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-semibold text-green-800 mb-1">First Flight Selected:</p>
              <p class="text-gray-700">
                <span class="font-semibold">{{ selectedFirstFlight.id }}</span> -
                {{ selectedFirstFlight.originAirportCode }} → {{ selectedFirstFlight.destinationAirportCode }}
              </p>
              <p class="text-sm text-gray-600">
                Departure: {{ formatDateTime(selectedFirstFlight.departureTime) }}
              </p>
              <p class="text-sm text-gray-600">
                Arrival: {{ formatDateTime(selectedFirstFlight.arrivalTime) }}
              </p>
            </div>
            <button
              @click="clearFirstFlight"
              class="flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <X :size="16" />
              Clear
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Search by flight ID, airport..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Origin Airport</label>
            <select
              v-model="filters.originAirport"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Origins</option>
              <option v-for="airport in uniqueOriginAirports" :key="airport" :value="airport">
                {{ airport }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >Destination Airport</label
            >
            <select
              v-model="filters.destinationAirport"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Destinations</option>
              <option
                v-for="airport in uniqueDestinationAirports"
                :key="airport"
                :value="airport"
              >
                {{ airport }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Airline</label>
            <select
              v-model="filters.airlineId"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Airlines</option>
              <option v-for="airline in uniqueAirlines" :key="airline.id" :value="airline.id">
                {{ airline.name }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              v-model="filters.status"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="1">Scheduled</option>
              <option value="2">In Flight</option>
              <option value="3">Finished</option>
              <option value="4">Delayed</option>
              <option value="5">Cancelled</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Active Status</label>
            <select
              v-model="filters.activeStatus"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="active">Active Only</option>
              <option value="all">Include Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="flight in filteredFlights"
          :key="flight.id"
          class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
        >
          <div class="p-6">
            <div class="flex justify-between items-start mb-4">
              <div class="flex items-center gap-4">
                <div>
                  <div class="flex items-center gap-2 mb-2">
                    <Plane :size="20" class="text-blue-600" />
                    <h3 class="text-xl font-bold text-gray-800">{{ flight.id }}</h3>
                  </div>
                  <div class="flex items-center gap-2 text-sm text-gray-600">
                    <Building :size="16" />
                    <span>{{ flight.airline.name }}</span>
                    <span class="text-gray-400">"</span>
                    <span>{{ flight.airplane.model }}</span>
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-xs font-medium',
                    getStatusColor(flight.status),
                  ]"
                >
                  {{ getStatusText(flight.status) }}
                </span>
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-xs font-medium',
                    flight.isDeleted ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700',
                  ]"
                >
                  {{ flight.isDeleted ? 'Inactive' : 'Active' }}
                </span>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <div class="flex-1">
                    <p class="text-sm text-gray-500 mb-1">From</p>
                    <p class="text-2xl font-bold text-gray-800">
                      {{ flight.originAirportCode }}
                    </p>
                    <p class="text-sm text-gray-600">
                      {{ formatDateTime(flight.departureTime) }}
                    </p>
                  </div>

                  <div class="flex flex-col items-center px-4">
                    <ArrowRight :size="24" class="text-blue-600" />
                    <p class="text-xs text-gray-500 mt-1">{{ flight.timeTakes }}</p>
                  </div>

                  <div class="flex-1 text-right">
                    <p class="text-sm text-gray-500 mb-1">To</p>
                    <p class="text-2xl font-bold text-gray-800">
                      {{ flight.destinationAirportCode }}
                    </p>
                    <p class="text-sm text-gray-600">{{ formatDateTime(flight.arrivalTime) }}</p>
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-4 text-sm">
                  <div class="flex items-center gap-2 text-gray-600">
                    <Building2 :size="16" />
                    <span>Terminal {{ flight.terminal }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-gray-600">
                    <DoorOpen :size="16" />
                    <span>Gate {{ flight.gate }}</span>
                  </div>
                  <div class="flex items-center gap-2 text-gray-600">
                    <Luggage :size="16" />
                    <span>{{ flight.baggageAllowance }} kg</span>
                  </div>
                  <div class="flex items-center gap-2 text-gray-600">
                    <Sparkles :size="16" />
                    <span>{{ flight.facilities }}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 class="text-sm font-semibold text-gray-700 mb-3">Available Classes</h4>
                <div class="space-y-2">
                  <div
                    v-for="flightClass in flight.classes"
                    :key="flightClass.id"
                    class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div class="flex items-center gap-3">
                      <div
                        :class="[
                          'w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold',
                          getClassColor(flightClass.classType),
                        ]"
                      >
                        {{ flightClass.classType.charAt(0) }}
                      </div>
                      <div>
                        <p class="font-medium text-gray-800">{{ flightClass.classType }}</p>
                        <p class="text-xs text-gray-500">
                          {{ flightClass.availableSeats }}/{{ flightClass.seatCapacity }} seats
                          available
                        </p>
                      </div>
                    </div>
                    <div class="text-right">
                      <p class="text-lg font-bold text-green-600">
                        Rp{{ flightClass.price.toFixed(2) }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex gap-2 pt-4 border-t border-gray-200">
              <button
                @click="router.push(`/flights/${flight.id}`)"
                class="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Eye :size="16" />
                Detail
              </button>
              <button
                v-if="!flight.isDeleted && (flight.status === 1 || flight.status === 4)"
                @click="router.push(`/flights/${flight.id}/update`)"
                class="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Edit2 :size="16" />
                Update
              </button>
              <button
                v-if="!flight.isDeleted && (flight.status === 1 || flight.status === 4)"
                @click="openCancelDialog(flight)"
                class="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <X :size="16" />
                Cancel
              </button>
              <button
                v-if="!flight.isDeleted && flight.status === 1 && canBookFlight(flight)"
                @click="handleBookFlight(flight)"
                class="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all ml-auto"
              >
                <Ticket :size="16" />
                {{ getBookButtonText(flight) }}
              </button>
            </div>
          </div>
        </div>

        <div v-if="filteredFlights.length === 0" class="text-center py-12 text-gray-500">
          <Plane :size="48" class="mx-auto mb-4 text-gray-400" />
          <p class="text-lg">No flights found</p>
        </div>
      </div>
    </div>

    <div
      v-if="showCancelDialog"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[10000]"
      @click.self="closeCancelDialog"
    >
      <div class="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full mx-4">
        <div class="flex items-start gap-4 mb-4">
          <div
            class="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center"
          >
            <AlertCircle :size="24" class="text-red-600" />
          </div>
          <div>
            <h3 class="text-xl font-bold text-gray-800 mb-2">Cancel Flight</h3>
            <p class="text-gray-600">
              Are you sure you want to cancel this flight? This action will mark it as inactive.
            </p>
            <div v-if="flightToCancel" class="mt-3 p-3 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-700">
                <span class="font-medium">Flight:</span> {{ flightToCancel.id }}
              </p>
              <p class="text-sm text-gray-700 flex items-center gap-1">
                <span class="font-medium">Route:</span> {{ flightToCancel.originAirportCode }} →
                {{ flightToCancel.destinationAirportCode }}
              </p>
            </div>
          </div>
        </div>
        <div class="flex gap-3 justify-end">
          <button
            @click="closeCancelDialog"
            class="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            No, Keep It
          </button>
          <button
            @click="confirmCancel"
            :disabled="cancelling"
            class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            {{ cancelling ? 'Cancelling...' : 'Yes, Cancel It' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useFlightStore } from '@/stores/flightStore'
import type { FlightResponse } from '@/interfaces/flight.interface'
import {
  Plus,
  RotateCcw,
  Edit2,
  X,
  Plane,
  AlertCircle,
  ArrowRight,
  Building,
  Building2,
  DoorOpen,
  Luggage,
  Sparkles,
  Eye,
  Ticket,
} from 'lucide-vue-next'

const router = useRouter()
const flightStore = useFlightStore()

const flights = ref<FlightResponse[]>([])
const loading = ref(true)
const showCancelDialog = ref(false)
const flightToCancel = ref<FlightResponse | null>(null)
const cancelling = ref(false)

const bookingType = ref<'one-way' | 'round-trip'>('one-way')
const selectedFirstFlight = ref<FlightResponse | null>(null)

const filters = ref({
  search: '',
  originAirport: '',
  destinationAirport: '',
  airlineId: '',
  status: '',
  activeStatus: 'active',
})

watch(bookingType, (newValue) => {
  if (newValue === 'one-way') {
    selectedFirstFlight.value = null
    filters.value.originAirport = ''
    filters.value.destinationAirport = ''
  }
})

const uniqueOriginAirports = computed(() => {
  const airports = flights.value.map((f) => f.originAirportCode)

  if (bookingType.value === 'round-trip' && selectedFirstFlight.value) {
    airports.push(selectedFirstFlight.value.destinationAirportCode)
  }

  return [...new Set(airports)].sort()
})

const uniqueDestinationAirports = computed(() => {
  const airports = flights.value.map((f) => f.destinationAirportCode)

  if (bookingType.value === 'round-trip' && selectedFirstFlight.value) {
    airports.push(selectedFirstFlight.value.originAirportCode)
  }

  return [...new Set(airports)].sort()
})

const uniqueAirlines = computed(() => {
  const airlines = flights.value.map((f) => f.airline)
  const uniqueMap = new Map()
  airlines.forEach((airline) => {
    if (!uniqueMap.has(airline.id)) {
      uniqueMap.set(airline.id, airline)
    }
  })
  return Array.from(uniqueMap.values()).sort((a, b) => a.name.localeCompare(b.name))
})

const filteredFlights = computed(() => {
  let result = flights.value

  if (filters.value.activeStatus === 'active') {
    result = result.filter((f) => !f.isDeleted)
  }

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(
      (f) =>
        f.id.toLowerCase().includes(search) ||
        f.originAirportCode.toLowerCase().includes(search) ||
        f.destinationAirportCode.toLowerCase().includes(search) ||
        f.airline.name.toLowerCase().includes(search) ||
        f.airplane.model.toLowerCase().includes(search) ||
        f.terminal.toLowerCase().includes(search) ||
        f.gate.toLowerCase().includes(search),
    )
  }

  if (filters.value.originAirport) {
    result = result.filter((f) => f.originAirportCode === filters.value.originAirport)
  }

  if (filters.value.destinationAirport) {
    result = result.filter((f) => f.destinationAirportCode === filters.value.destinationAirport)
  }

  if (filters.value.airlineId) {
    result = result.filter((f) => f.airline.id === filters.value.airlineId)
  }

  if (filters.value.status) {
    result = result.filter((f) => f.status === Number(filters.value.status))
  }

  if (bookingType.value === 'round-trip' && selectedFirstFlight.value) {
    result = result.filter((f) => f.id !== selectedFirstFlight.value!.id)

    const firstFlightArrival = new Date(selectedFirstFlight.value.arrivalTime)
    result = result.filter((f) => {
      const flightDeparture = new Date(f.departureTime)
      return flightDeparture > firstFlightArrival
    })
  }

  return result.sort((a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime())
})

const resetFilters = () => {
  filters.value = {
    search: '',
    originAirport: '',
    destinationAirport: '',
    airlineId: '',
    status: '',
    activeStatus: 'active',
  }
}

const formatDateTime = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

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

const getStatusColor = (status: number) => {
  const colorMap: Record<number, string> = {
    1: 'bg-blue-100 text-blue-700',
    2: 'bg-yellow-100 text-yellow-700',
    3: 'bg-green-100 text-green-700',
    4: 'bg-orange-100 text-orange-700',
    5: 'bg-red-100 text-red-700',
  }
  return colorMap[status] || 'bg-gray-100 text-gray-700'
}

const getClassColor = (classType: string) => {
  const colorMap: Record<string, string> = {
    Economic: 'bg-blue-600',
    Business: 'bg-purple-600',
    First: 'bg-yellow-600',
  }
  return colorMap[classType] || 'bg-gray-600'
}

const openCancelDialog = (flight: FlightResponse) => {
  flightToCancel.value = flight
  showCancelDialog.value = true
}

const closeCancelDialog = () => {
  showCancelDialog.value = false
  flightToCancel.value = null
}

const confirmCancel = async () => {
  if (!flightToCancel.value) return

  cancelling.value = true
  try {
    await flightStore.deleteFlight(flightToCancel.value.id)
    await loadData()
    closeCancelDialog()
  } catch (error) {
    console.error('Failed to cancel flight:', error)
  } finally {
    cancelling.value = false
  }
}

const canBookFlight = (flight: FlightResponse) => {
  return true
}

const getBookButtonText = (flight: FlightResponse) => {
  if (bookingType.value === 'one-way') {
    return 'Book Flight'
  }

  if (bookingType.value === 'round-trip' && !selectedFirstFlight.value) {
    return 'Select Flight'
  }

  return 'Book Flight'
}

const handleBookFlight = (flight: FlightResponse) => {
  if (bookingType.value === 'one-way') {
    router.push({
      path: '/bookings/create',
      query: { flightId: flight.id }
    })
    return
  }

  if (bookingType.value === 'round-trip') {
    if (!selectedFirstFlight.value) {
      selectedFirstFlight.value = flight
      filters.value.originAirport = flight.destinationAirportCode
      filters.value.destinationAirport = flight.originAirportCode
    } else {
      router.push({
        path: '/bookings/create',
        query: {
          flightId: selectedFirstFlight.value.id,
          returnFlightId: flight.id
        }
      })
    }
  }
}

const clearFirstFlight = () => {
  selectedFirstFlight.value = null
  filters.value.originAirport = ''
  filters.value.destinationAirport = ''
}

const loadData = async () => {
  loading.value = true
  const flightsData = await flightStore.getAllFlights()
  if (flightsData) flights.value = flightsData
  loading.value = false
}

onMounted(loadData)
</script>
