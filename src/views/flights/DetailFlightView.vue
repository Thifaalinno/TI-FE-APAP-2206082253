<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else-if="flight" class="space-y-6">
        <div class="flex items-center justify-between mb-6">
          <button
            @click="router.push('/flights')"
            class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft :size="20" />
            Back
          </button>

          <div class="flex gap-3">
            <button
              v-if="flight.status === 1 || flight.status === 4"
              @click="router.push(`/flights/${flight.id}/update`)"
              class="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Edit2 :size="20" />
              Update Flight
            </button>
            <button
              v-if="flight.status === 1 || flight.status === 4"
              @click="openCancelDialog"
              class="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <X :size="20" />
              Cancel Flight
            </button>
            <button
              v-if="flight.status === 1"
              class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
            >
              <Ticket :size="20" />
              Book Flight
            </button>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h1 class="text-3xl font-bold text-gray-800 mb-2">{{ flight.id }}</h1>
              <div class="flex items-center gap-2">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-sm font-medium',
                    getStatusColor(flight.status),
                  ]"
                >
                  {{ getStatusText(flight.status) }}
                </span>
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-sm font-medium',
                    flight.isDeleted ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700',
                  ]"
                >
                  {{ flight.isDeleted ? 'Inactive' : 'Active' }}
                </span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div class="lg:col-span-2">
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Flight Information</h2>
              <div class="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg">
                <div class="flex-1">
                  <p class="text-sm text-gray-500 mb-1">From</p>
                  <p class="text-3xl font-bold text-gray-800">{{ flight.originAirportCode }}</p>
                  <p class="text-sm text-gray-600 mt-1">
                    {{ formatDateTime(flight.departureTime) }}
                  </p>
                </div>

                <div class="flex flex-col items-center px-6">
                  <ArrowRight :size="32" class="text-blue-600" />
                  <p class="text-sm text-gray-500 mt-2">{{ flight.timeTakes }}</p>
                </div>

                <div class="flex-1 text-right">
                  <p class="text-sm text-gray-500 mb-1">To</p>
                  <p class="text-3xl font-bold text-gray-800">
                    {{ flight.destinationAirportCode }}
                  </p>
                  <p class="text-sm text-gray-600 mt-1">{{ formatDateTime(flight.arrivalTime) }}</p>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Building2 :size="24" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Terminal</p>
                    <p class="font-semibold text-gray-800">{{ flight.terminal }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <DoorOpen :size="24" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Gate</p>
                    <p class="font-semibold text-gray-800">{{ flight.gate }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Luggage :size="24" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Baggage Allowance</p>
                    <p class="font-semibold text-gray-800">{{ flight.baggageAllowance }} kg</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Sparkles :size="24" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Facilities</p>
                    <p class="font-semibold text-gray-800">{{ flight.facilities }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Aircraft Information</h2>
              <div class="space-y-4">
                <div class="p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg">
                  <div class="flex items-center gap-3 mb-3">
                    <Building :size="24" class="text-green-600" />
                    <p class="text-sm text-gray-500">Airline</p>
                  </div>
                  <p class="text-lg font-bold text-gray-800">{{ flight.airline.name }}</p>
                  <p class="text-sm text-gray-600">{{ flight.airline.country }}</p>
                </div>
                <div class="p-4 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg">
                  <div class="flex items-center gap-3 mb-3">
                    <Plane :size="24" class="text-blue-600" />
                    <p class="text-sm text-gray-500">Airplane</p>
                  </div>
                  <p class="text-lg font-bold text-gray-800">{{ flight.airplane.model }}</p>
                  <p class="text-sm text-gray-600">ID: {{ (flight.airplane as any).id }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Available Classes</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              v-for="flightClass in flight.classes"
              :key="flightClass.id"
              class="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors"
            >
              <div class="flex items-center gap-3 mb-3">
                <div
                  :class="[
                    'w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg',
                    getClassColor(flightClass.classType),
                  ]"
                >
                  {{ flightClass.classType.charAt(0) }}
                </div>
                <div>
                  <p class="font-semibold text-gray-800">{{ flightClass.classType }}</p>
                  <p class="text-sm text-gray-500">Class</p>
                </div>
              </div>
              <div class="space-y-2">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-600">Seat Capacity:</span>
                  <span class="font-semibold">{{ flightClass.seatCapacity }}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-600">Available Seats:</span>
                  <span
                    :class="[
                      'font-semibold',
                      flightClass.availableSeats > 0 ? 'text-green-600' : 'text-red-600',
                    ]"
                  >
                    {{ flightClass.availableSeats }}
                  </span>
                </div>
                <div class="pt-2 border-t border-gray-200">
                  <p class="text-2xl font-bold text-green-600">
                    Rp{{ flightClass.price.toFixed(2) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Seat Map</h2>
          <div class="space-y-6">
            <div v-for="flightClass in flight.classes" :key="flightClass.id">
              <h3 class="text-lg font-semibold text-gray-700 mb-3">
                {{ flightClass.classType }} Class
              </h3>
              <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
                <div
                  v-for="seat in flightClass.classSeats"
                  :key="seat.id"
                  :class="[
                    'p-3 rounded-lg text-center text-sm font-medium transition-all',
                    seat.isBooked
                      ? 'bg-red-100 text-red-700 cursor-not-allowed'
                      : 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer',
                  ]"
                  :title="seat.isBooked ? 'Booked' : 'Available'"
                >
                  {{ seat.seatCode.split('-').pop() }}
                </div>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-6 mt-6 pt-6 border-t border-gray-200">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 bg-green-100 border-2 border-green-600 rounded"></div>
              <span class="text-sm text-gray-600">Available</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 bg-red-100 border-2 border-red-600 rounded"></div>
              <span class="text-sm text-gray-600">Booked</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Bookings for this Flight</h2>
          <div v-if="loadingBookings" class="flex justify-center items-center py-12">
            <div
              class="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600"
            ></div>
          </div>
          <div v-else-if="flightBookings.length > 0" class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold">No</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Booking ID</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Contact Info</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Passengers</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Total Price</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Status</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Created At</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  v-for="(booking, index) in flightBookings"
                  :key="booking.id"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td class="px-4 py-3 text-sm text-gray-700">{{ index + 1 }}</td>
                  <td class="px-4 py-3 text-sm font-medium text-gray-800">
                    <button
                      @click="router.push(`/bookings/${booking.id}`)"
                      class="text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {{ booking.id }}
                    </button>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-700">
                    <div class="flex flex-col gap-1">
                      <div class="flex items-center gap-1">
                        <Mail :size="12" class="text-gray-400" />
                        <span class="text-xs">{{ booking.contactEmail }}</span>
                      </div>
                      <div class="flex items-center gap-1">
                        <Phone :size="12" class="text-gray-400" />
                        <span class="text-xs">{{ booking.contactPhone }}</span>
                      </div>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-700">
                    <div class="flex items-center gap-1">
                      <Users :size="14" class="text-gray-400" />
                      <span>{{ booking.passengerCount }}</span>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">
                    Rp{{ formatPrice(booking.totalPrice) }}
                  </td>
                  <td class="px-4 py-3 text-sm">
                    <span
                      :class="[
                        'px-3 py-1 rounded-full text-xs font-medium',
                        getBookingStatusColor(booking.status),
                      ]"
                    >
                      {{ getBookingStatusText(booking.status) }}
                    </span>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-700">
                    {{ formatDate(booking.createdAt) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else class="text-center py-12 text-gray-500">
            <Users :size="48" class="mx-auto mb-4 text-gray-400" />
            <p class="text-lg">No bookings for this flight yet</p>
          </div>
        </div>

        <div
          v-if="flightBookings.length > 0"
          class="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 class="text-xl font-semibold text-gray-800 mb-4">All Passengers</h2>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold">No</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Booking ID</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Full Name</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Birth Date</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Gender</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">ID/Passport</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Seat Code</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <template v-for="booking in flightBookings" :key="booking.id">
                  <tr
                    v-for="(passenger, pIndex) in booking.passengers"
                    :key="passenger.id"
                    class="hover:bg-gray-50 transition-colors"
                  >
                    <td class="px-4 py-3 text-sm text-gray-700">
                      {{ getPassengerNumber(booking.id, pIndex) }}
                    </td>
                    <td class="px-4 py-3 text-sm font-medium text-gray-800">
                      <button
                        @click="router.push(`/bookings/${booking.id}`)"
                        class="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {{ booking.id }}
                      </button>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-700">{{ passenger.fullName }}</td>
                    <td class="px-4 py-3 text-sm text-gray-700">
                      {{ formatDate(passenger.birthDate) }}
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-700">
                      <span
                        :class="[
                          'px-2 py-1 rounded-full text-xs font-medium',
                          passenger.gender === 1
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-pink-100 text-pink-700',
                        ]"
                      >
                        {{ getGenderText(passenger.gender) }}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-700">{{ passenger.idPassport }}</td>
                    <td class="px-4 py-3 text-sm">
                      <span class="px-2 py-1 bg-green-100 text-green-700 rounded font-medium">
                        {{ passenger.seatCode }}
                      </span>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <AlertCircle :size="48" class="mx-auto mb-4 text-red-400" />
        <p class="text-lg text-gray-600">Flight not found</p>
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
            <div v-if="flight" class="mt-3 p-3 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-700">
                <span class="font-medium">Flight:</span> {{ flight.id }}
              </p>
              <p class="text-sm text-gray-700">
                <span class="font-medium">Route:</span> {{ flight.originAirportCode }} →
                {{ flight.destinationAirportCode }}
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
import { onMounted, ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useFlightStore } from '@/stores/flightStore'
import { useBookingStore } from '@/stores/bookingStore'
import type { FlightResponse } from '@/interfaces/flight.interface'
import type { BookingResponse } from '@/interfaces/booking.interface'
import {
  ArrowLeft,
  Edit2,
  X,
  Ticket,
  ArrowRight,
  Building,
  Building2,
  DoorOpen,
  Luggage,
  Sparkles,
  Plane,
  AlertCircle,
  Mail,
  Phone,
  Users,
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const flightStore = useFlightStore()
const bookingStore = useBookingStore()

const flight = ref<FlightResponse | null>(null)
const loading = ref(true)
const showCancelDialog = ref(false)
const cancelling = ref(false)
const allBookings = ref<BookingResponse[]>([])
const loadingBookings = ref(true)

const flightBookings = computed(() => {
  if (!flight.value) return []
  return allBookings.value.filter(
    (booking) => booking.flightId.id === flight.value!.id && booking.status !== 3 && booking.isDeleted === false,
  )
})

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

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

const formatPrice = (price: number) => {
  return price.toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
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

const getBookingStatusText = (status: number) => {
  const statusMap: Record<number, string> = {
    1: 'Unpaid',
    2: 'Paid',
    3: 'Cancelled',
    4: 'Rescheduled',
  }
  return statusMap[status] || 'Unknown'
}

const getBookingStatusColor = (status: number) => {
  const colorMap: Record<number, string> = {
    1: 'bg-yellow-100 text-yellow-700',
    2: 'bg-green-100 text-green-700',
    3: 'bg-red-100 text-red-700',
    4: 'bg-blue-100 text-blue-700',
  }
  return colorMap[status] || 'bg-gray-100 text-gray-700'
}

const getGenderText = (gender: number) => {
  return gender === 1 ? 'Male' : 'Female'
}

const getPassengerNumber = (bookingId: string, passengerIndex: number) => {
  let count = 0
  for (const booking of flightBookings.value) {
    if (booking.id === bookingId) {
      return count + passengerIndex + 1
    }
    count += booking.passengers.length
  }
  return count + passengerIndex + 1
}

const openCancelDialog = () => {
  showCancelDialog.value = true
}

const closeCancelDialog = () => {
  showCancelDialog.value = false
}

const confirmCancel = async () => {
  if (!flight.value) return

  cancelling.value = true
  try {
    await flightStore.deleteFlight(flight.value.id)
    router.push('/flights')
  } catch (error) {
    console.error('Failed to cancel flight:', error)
  } finally {
    cancelling.value = false
  }
}

const loadData = async () => {
  loading.value = true
  loadingBookings.value = true
  const flightId = route.params.id as string

  const [flightData, bookingsData] = await Promise.all([
    flightStore.getFlightById(flightId),
    bookingStore.getAllBookings(),
  ])

  if (flightData) flight.value = flightData
  if (bookingsData) allBookings.value = bookingsData

  loading.value = false
  loadingBookings.value = false
}

onMounted(loadData)
</script>
