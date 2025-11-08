<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="mb-8">
        <button
          @click="router.push('/flights')"
          class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors mb-4"
        >
          <ArrowLeft :size="20" />
          Back to Flights
        </button>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Create Booking</h1>
        <p class="text-gray-600">Fill in the booking details and confirm your reservation.</p>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else-if="!flight" class="bg-white rounded-xl shadow-lg p-6">
        <div class="text-center py-12">
          <AlertCircle :size="48" class="mx-auto mb-4 text-red-400" />
          <p class="text-lg text-gray-600">Flight not found. Please select a flight first.</p>
          <button
            @click="router.push('/flights')"
            class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Flights
          </button>
        </div>
      </div>

      <div v-else class="space-y-6">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Flight Information</h2>
          <div class="p-4 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg">
            <div class="flex items-center justify-between mb-4">
              <div class="flex-1">
                <p class="text-sm text-gray-500 mb-1">From</p>
                <p class="text-2xl font-bold text-gray-800">{{ flight.originAirportCode }}</p>
                <p class="text-sm text-gray-600 mt-1">
                  {{ formatDateTime(flight.departureTime) }}
                </p>
              </div>

              <div class="flex flex-col items-center px-6">
                <ArrowRight :size="28" class="text-blue-600" />
                <p class="text-xs text-gray-500 mt-1">{{ flight.timeTakes }}</p>
              </div>

              <div class="flex-1 text-right">
                <p class="text-sm text-gray-500 mb-1">To</p>
                <p class="text-2xl font-bold text-gray-800">{{ flight.destinationAirportCode }}</p>
                <p class="text-sm text-gray-600 mt-1">{{ formatDateTime(flight.arrivalTime) }}</p>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-4 text-sm">
              <div class="flex items-center gap-2 text-gray-600">
                <Plane :size="16" />
                <span>{{ flight.id }}</span>
              </div>
              <div class="flex items-center gap-2 text-gray-600">
                <Building :size="16" />
                <span>{{ flight.airline.name }}</span>
              </div>
              <div class="flex items-center gap-2 text-gray-600">
                <Building2 :size="16" />
                <span>Terminal {{ flight.terminal }}, Gate {{ flight.gate }}</span>
              </div>
            </div>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Contact Information</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.contactEmail"
                  type="email"
                  required
                  placeholder="example@email.com"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Contact Phone <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.contactPhone"
                  type="tel"
                  required
                  placeholder="+62 812 3456 7890"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Flight Class & Seats</h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Select Class <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.classFlightId"
                  required
                  @change="handleClassChange"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a class</option>
                  <option
                    v-for="flightClass in flight.classes"
                    :key="flightClass.id"
                    :value="flightClass.id"
                    :disabled="flightClass.availableSeats === 0"
                  >
                    {{ flightClass.classType }} - Rp{{ formatPrice(flightClass.price) }} ({{
                      flightClass.availableSeats
                    }}
                    seats available)
                  </option>
                </select>
              </div>

              <div v-if="selectedClass">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Number of Passengers <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.numberOfPassengers"
                  type="number"
                  min="1"
                  :max="selectedClass.availableSeats"
                  required
                  @input="handlePassengerCountChange"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p class="text-sm text-gray-500 mt-1">
                  Maximum {{ selectedClass.availableSeats }} passengers
                </p>
              </div>
            </div>
          </div>

          <div v-if="formData.numberOfPassengers > 0" class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Select Passengers</h2>
            <div class="space-y-4">
              <div
                v-for="(passengerId, index) in formData.passengers"
                :key="index"
                class="p-4 border-2 border-gray-200 rounded-lg"
              >
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Passenger {{ index + 1 }} <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.passengers[index]"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a passenger</option>
                  <option
                    v-for="passenger in availablePassengers"
                    :key="passenger.id"
                    :value="passenger.id"
                  >
                    {{ passenger.fullName }} - {{ getGenderText(passenger.gender) }} ({{
                      passenger.idPassport
                    }})
                  </option>
                </select>
              </div>
            </div>
          </div>

          <div
            v-if="selectedClass && formData.numberOfPassengers > 0"
            class="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Select Seats</h2>
            <div class="mb-4">
              <p class="text-sm text-gray-600">
                Please select {{ formData.numberOfPassengers }} seat(s). Selected:
                {{ formData.seatIds.length }}
              </p>
            </div>
            <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
              <button
                v-for="seat in selectedClass.classSeats"
                :key="seat.id"
                type="button"
                @click="toggleSeat(seat.id)"
                :disabled="seat.isBooked"
                :class="[
                  'p-3 rounded-lg text-center text-sm font-medium transition-all',
                  seat.isBooked
                    ? 'bg-red-100 text-red-700 cursor-not-allowed'
                    : formData.seatIds.includes(seat.id)
                      ? 'bg-blue-600 text-white'
                      : 'bg-green-100 text-green-700 hover:bg-green-200',
                ]"
              >
                {{ seat.seatCode.split('-').pop() }}
              </button>
            </div>
            <div class="flex items-center gap-6 mt-6 pt-6 border-t border-gray-200">
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 bg-green-100 border-2 border-green-600 rounded"></div>
                <span class="text-sm text-gray-600">Available</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 bg-blue-600 rounded"></div>
                <span class="text-sm text-gray-600">Selected</span>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 bg-red-100 border-2 border-red-600 rounded"></div>
                <span class="text-sm text-gray-600">Booked</span>
              </div>
            </div>
          </div>

          <div v-if="hasReturnFlight && returnFlight" class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Return Flight Information</h2>
            <div class="p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg mb-4">
              <div class="flex items-center justify-between mb-4">
                <div class="flex-1">
                  <p class="text-sm text-gray-500 mb-1">From</p>
                  <p class="text-2xl font-bold text-gray-800">{{ returnFlight.originAirportCode }}</p>
                  <p class="text-sm text-gray-600 mt-1">
                    {{ formatDateTime(returnFlight.departureTime) }}
                  </p>
                </div>

                <div class="flex flex-col items-center px-6">
                  <ArrowRight :size="28" class="text-green-600" />
                  <p class="text-xs text-gray-500 mt-1">{{ returnFlight.timeTakes }}</p>
                </div>

                <div class="flex-1 text-right">
                  <p class="text-sm text-gray-500 mb-1">To</p>
                  <p class="text-2xl font-bold text-gray-800">{{ returnFlight.destinationAirportCode }}</p>
                  <p class="text-sm text-gray-600 mt-1">{{ formatDateTime(returnFlight.arrivalTime) }}</p>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Select Return Flight Class <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.returnClassFlightId"
                  required
                  @change="handleReturnClassChange"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a class</option>
                  <option
                    v-for="flightClass in returnFlight.classes"
                    :key="flightClass.id"
                    :value="flightClass.id"
                    :disabled="flightClass.availableSeats === 0"
                  >
                    {{ flightClass.classType }} - Rp{{ formatPrice(flightClass.price) }} ({{
                      flightClass.availableSeats
                    }}
                    seats available)
                  </option>
                </select>
              </div>

              <div v-if="selectedReturnClass">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Select Return Flight Seats</h3>
                <div class="mb-4">
                  <p class="text-sm text-gray-600">
                    Please select {{ formData.numberOfPassengers }} seat(s). Selected:
                    {{ formData.returnFlightSeatIds.length }}
                  </p>
                </div>
                <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
                  <button
                    v-for="seat in selectedReturnClass.classSeats"
                    :key="seat.id"
                    type="button"
                    @click="toggleReturnSeat(seat.id)"
                    :disabled="seat.isBooked"
                    :class="[
                      'p-3 rounded-lg text-center text-sm font-medium transition-all',
                      seat.isBooked
                        ? 'bg-red-100 text-red-700 cursor-not-allowed'
                        : formData.returnFlightSeatIds.includes(seat.id)
                          ? 'bg-blue-600 text-white'
                          : 'bg-green-100 text-green-700 hover:bg-green-200',
                    ]"
                  >
                    {{ seat.seatCode.split('-').pop() }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div v-if="isFormValid" class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Booking Confirmation</h2>
            <div class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Flight</p>
                  <p class="font-semibold text-gray-800">{{ flight.id }}</p>
                  <p class="text-sm text-gray-600">
                    {{ flight.originAirportCode }} → {{ flight.destinationAirportCode }}
                  </p>
                </div>
                <div class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Class</p>
                  <p class="font-semibold text-gray-800">{{ selectedClass?.classType }}</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Contact Email</p>
                  <p class="font-semibold text-gray-800">{{ formData.contactEmail }}</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Contact Phone</p>
                  <p class="font-semibold text-gray-800">{{ formData.contactPhone }}</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Number of Passengers</p>
                  <p class="font-semibold text-gray-800">{{ formData.numberOfPassengers }}</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Outbound Seats</p>
                  <p class="font-semibold text-gray-800">{{ getSelectedSeatCodes() }}</p>
                </div>
                <div v-if="hasReturnFlight && returnFlight" class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Return Flight</p>
                  <p class="font-semibold text-gray-800">{{ returnFlight.id }}</p>
                  <p class="text-sm text-gray-600">
                    {{ returnFlight.originAirportCode }} → {{ returnFlight.destinationAirportCode }}
                  </p>
                </div>
                <div v-if="hasReturnFlight && selectedReturnClass" class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Return Class</p>
                  <p class="font-semibold text-gray-800">{{ selectedReturnClass?.classType }}</p>
                </div>
                <div v-if="hasReturnFlight" class="p-4 bg-gray-50 rounded-lg">
                  <p class="text-sm text-gray-500 mb-1">Return Seats</p>
                  <p class="font-semibold text-gray-800">{{ getSelectedReturnSeatCodes() }}</p>
                </div>
              </div>

              <div class="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-blue-200">
                <div class="flex justify-between items-center">
                  <div>
                    <p class="text-sm text-gray-600">Total Price</p>
                    <p class="text-3xl font-bold text-green-600">Rp{{ calculateTotalPrice() }}</p>
                  </div>
                  <DollarSign :size="48" class="text-green-600" />
                </div>
              </div>

              <div class="p-4 bg-blue-50 rounded-lg">
                <h3 class="font-semibold text-gray-800 mb-2">Selected Passengers</h3>
                <ul class="space-y-1">
                  <li
                    v-for="(passengerId, index) in formData.passengers"
                    :key="index"
                    class="text-sm text-gray-700"
                  >
                    {{ index + 1 }}. {{ getPassengerName(passengerId) }}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="flex gap-4 justify-end">
            <button
              type="button"
              @click="router.push('/flights')"
              class="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="!isFormValid || submitting"
              class="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ submitting ? 'Creating Booking...' : 'Confirm Booking' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useFlightStore } from '@/stores/flightStore'
import { usePassengerStore } from '@/stores/passengerStore'
import { useBookingStore } from '@/stores/bookingStore'
import type { FlightResponse, ClassFlightResponse } from '@/interfaces/flight.interface'
import type { PassengerResponse } from '@/interfaces/passenger.interface'
import type { CreateBookingPayload } from '@/interfaces/booking.interface'
import {
  ArrowLeft,
  ArrowRight,
  Plane,
  Building,
  Building2,
  AlertCircle,
  DollarSign,
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const flightStore = useFlightStore()
const passengerStore = usePassengerStore()
const bookingStore = useBookingStore()

const flight = ref<FlightResponse | null>(null)
const returnFlight = ref<FlightResponse | null>(null)
const passengers = ref<PassengerResponse[]>([])
const loading = ref(true)
const submitting = ref(false)

const formData = ref<{
  contactEmail: string
  contactPhone: string
  classFlightId: number | ''
  numberOfPassengers: number
  passengers: string[]
  seatIds: number[]
  returnClassFlightId: number | ''
  returnFlightSeatIds: number[]
}>({
  contactEmail: '',
  contactPhone: '',
  classFlightId: '',
  numberOfPassengers: 0,
  passengers: [],
  seatIds: [],
  returnClassFlightId: '',
  returnFlightSeatIds: [],
})

const selectedClass = computed<ClassFlightResponse | null>(() => {
  if (!flight.value || !formData.value.classFlightId) return null
  return (
    flight.value.classes.find((c) => c.id === formData.value.classFlightId) || null
  )
})

const selectedReturnClass = computed<ClassFlightResponse | null>(() => {
  if (!returnFlight.value || !formData.value.returnClassFlightId) return null
  return (
    returnFlight.value.classes.find((c) => c.id === formData.value.returnClassFlightId) || null
  )
})

const availablePassengers = computed(() => {
  return passengers.value
})

const hasReturnFlight = computed(() => {
  return !!returnFlight.value
})

const isFormValid = computed(() => {
  const baseValid =
    formData.value.contactEmail &&
    formData.value.contactPhone &&
    formData.value.classFlightId !== '' &&
    formData.value.numberOfPassengers > 0 &&
    formData.value.passengers.length === formData.value.numberOfPassengers &&
    formData.value.passengers.every((p) => p !== '') &&
    formData.value.seatIds.length === formData.value.numberOfPassengers

  if (!hasReturnFlight.value) {
    return baseValid
  }

  const returnValid =
    formData.value.returnClassFlightId !== '' &&
    formData.value.returnFlightSeatIds.length === formData.value.numberOfPassengers

  return baseValid && returnValid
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

const formatPrice = (price: number) => {
  return price.toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const getGenderText = (gender: number) => {
  return gender === 1 ? 'Male' : 'Female'
}

const handleClassChange = () => {
  formData.value.seatIds = []
  formData.value.numberOfPassengers = 0
  formData.value.passengers = []
}

const handleReturnClassChange = () => {
  formData.value.returnFlightSeatIds = []
}

const handlePassengerCountChange = () => {
  const count = formData.value.numberOfPassengers
  formData.value.passengers = Array(count).fill('')
  formData.value.seatIds = []
  formData.value.returnFlightSeatIds = []
}

const toggleSeat = (seatId: number) => {
  const index = formData.value.seatIds.indexOf(seatId)
  if (index > -1) {
    formData.value.seatIds.splice(index, 1)
  } else {
    if (formData.value.seatIds.length < formData.value.numberOfPassengers) {
      formData.value.seatIds.push(seatId)
    }
  }
}

const toggleReturnSeat = (seatId: number) => {
  const index = formData.value.returnFlightSeatIds.indexOf(seatId)
  if (index > -1) {
    formData.value.returnFlightSeatIds.splice(index, 1)
  } else {
    if (formData.value.returnFlightSeatIds.length < formData.value.numberOfPassengers) {
      formData.value.returnFlightSeatIds.push(seatId)
    }
  }
}

const getSelectedSeatCodes = () => {
  if (!selectedClass.value) return ''
  const selectedSeats = selectedClass.value.classSeats.filter((seat) =>
    formData.value.seatIds.includes(seat.id),
  )
  return selectedSeats.map((seat) => seat.seatCode.split('-').pop()).join(', ')
}

const getSelectedReturnSeatCodes = () => {
  if (!selectedReturnClass.value) return ''
  const selectedSeats = selectedReturnClass.value.classSeats.filter((seat) =>
    formData.value.returnFlightSeatIds.includes(seat.id),
  )
  return selectedSeats.map((seat) => seat.seatCode.split('-').pop()).join(', ')
}

const calculateTotalPrice = () => {
  if (!selectedClass.value) return '0.00'
  let total = selectedClass.value.price * formData.value.numberOfPassengers

  if (hasReturnFlight.value && selectedReturnClass.value) {
    total += selectedReturnClass.value.price * formData.value.numberOfPassengers
  }

  return formatPrice(total)
}

const getPassengerName = (passengerId: string) => {
  const passenger = passengers.value.find((p) => p.id === passengerId)
  return passenger ? passenger.fullName : 'Unknown'
}

const handleSubmit = async () => {
  if (!isFormValid.value || !flight.value) return

  submitting.value = true
  try {
    const payload: CreateBookingPayload = {
      flightId: flight.value.id,
      classFlightId: formData.value.classFlightId as number,
      contactEmail: formData.value.contactEmail,
      contactPhone: formData.value.contactPhone,
      numberOfPassengers: formData.value.numberOfPassengers,
      passengers: formData.value.passengers,
      seatIds: formData.value.seatIds,
    }

    if (hasReturnFlight.value && returnFlight.value) {
      payload.returnFlightId = returnFlight.value.id
      payload.returnClassFlightId = formData.value.returnClassFlightId as number
      payload.returnFlightSeatIds = formData.value.returnFlightSeatIds
    }

    const result = await bookingStore.createBooking(payload)
    if (result) {
      router.push(`/bookings/${result.id}`)
    }
  } catch (error) {
    console.error('Failed to create booking:', error)
  } finally {
    submitting.value = false
  }
}

const loadData = async () => {
  loading.value = true
  const flightId = route.query.flightId as string
  const returnFlightId = route.query.returnFlightId as string

  if (!flightId) {
    loading.value = false
    return
  }

  const promises: Promise<any>[] = [
    flightStore.getFlightById(flightId),
    passengerStore.getAllPassengers(),
  ]

  if (returnFlightId) {
    promises.push(flightStore.getFlightById(returnFlightId))
  }

  const results = await Promise.all(promises)
  const flightData = results[0]
  const passengersData = results[1]
  const returnFlightData = returnFlightId ? results[2] : null

  if (flightData) flight.value = flightData
  if (passengersData) passengers.value = passengersData
  if (returnFlightData) returnFlight.value = returnFlightData

  loading.value = false
}

onMounted(loadData)
</script>
