<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="mb-8">
        <button
          @click="router.push(`/bookings/${bookingId}`)"
          class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors mb-4"
        >
          <ArrowLeft :size="20" />
          Back to Booking
        </button>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Update Booking</h1>
        <p class="text-gray-600">Modify booking details and passenger information.</p>
      </div>

      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else-if="errorMessage" class="bg-white rounded-xl shadow-lg p-6">
        <div class="text-center py-12">
          <AlertCircle :size="48" class="mx-auto mb-4 text-red-400" />
          <p class="text-lg text-gray-600 mb-4">{{ errorMessage }}</p>
          <button
            @click="router.push('/bookings')"
            class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go to Bookings
          </button>
        </div>
      </div>

      <div v-else-if="booking && flight" class="space-y-6">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Booking Information</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="p-4 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-500 mb-1">Booking ID</p>
              <p class="font-semibold text-gray-800">{{ booking.id }}</p>
            </div>
            <div class="p-4 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-500 mb-1">Status</p>
              <span
                :class="[
                  'px-3 py-1 rounded-full text-sm font-medium',
                  getStatusColor(booking.status),
                ]"
              >
                {{ getStatusText(booking.status) }}
              </span>
            </div>
            <div class="p-4 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-500 mb-1">Created At</p>
              <p class="font-semibold text-gray-800">{{ formatDateTime(booking.createdAt) }}</p>
            </div>
          </div>
        </div>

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
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Flight Class</h2>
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
                <option
                  v-for="flightClass in flight.classes"
                  :key="flightClass.id"
                  :value="flightClass.id"
                  :disabled="
                    flightClass.availableSeats === 0 && flightClass.id !== formData.classFlightId
                  "
                >
                  {{ flightClass.classType }} - Rp{{ formatPrice(flightClass.price) }} ({{
                    flightClass.availableSeats
                  }}
                  seats available)
                </option>
              </select>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-lg p-6">
            <div class="flex justify-between items-center mb-4">
              <h2 class="text-xl font-semibold text-gray-800">Passengers</h2>
              <button
                type="button"
                @click="addPassenger"
                class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
              >
                <Plus :size="20" />
                Add Passenger
              </button>
            </div>

            <div class="space-y-4">
              <div
                v-for="(passenger, index) in formData.passengers"
                :key="index"
                class="p-4 border-2 border-gray-200 rounded-lg"
              >
                <div class="flex justify-between items-start mb-4">
                  <h3 class="text-lg font-semibold text-gray-800">
                    Passenger {{ index + 1 }}
                    <span v-if="passenger.id === ''" class="text-sm text-green-600">(New)</span>
                  </h3>
                  <button
                    type="button"
                    @click="removePassenger(index)"
                    class="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                  >
                    <Trash2 :size="16" />
                    Remove
                  </button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span class="text-red-500">*</span>
                    </label>
                    <input
                      v-model="passenger.fullName"
                      type="text"
                      required
                      placeholder="John Doe"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Birth Date <span class="text-red-500">*</span>
                    </label>
                    <input
                      v-model="passenger.birthDate"
                      type="date"
                      required
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Gender <span class="text-red-500">*</span>
                    </label>
                    <select
                      v-model.number="passenger.gender"
                      required
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option :value="1">Male</option>
                      <option :value="2">Female</option>
                    </select>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      ID/Passport <span class="text-red-500">*</span>
                    </label>
                    <input
                      v-model="passenger.idPassport"
                      type="text"
                      required
                      placeholder="1234567890"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Seat <span class="text-red-500">*</span>
                    </label>
                    <select
                      v-model.number="passenger.seatId"
                      required
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select a seat</option>
                      <option
                        v-for="seat in availableSeatsForPassenger(passenger)"
                        :key="seat.id"
                        :value="seat.id"
                      >
                        {{ seat.seatCode }} - {{ seat.isBooked ? '(Currently booked by you)' : 'Available' }}
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <div v-if="formData.passengers.length === 0" class="text-center py-8 text-gray-500">
                <Users :size="48" class="mx-auto mb-4 text-gray-400" />
                <p class="text-lg">No passengers. Add at least one passenger.</p>
              </div>
            </div>
          </div>

          <div v-if="selectedClass" class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Available Seats</h2>
            <div class="mb-4">
              <p class="text-sm text-gray-600">
                Selected seats: {{ getSelectedSeatsCount() }} / {{ formData.passengers.length }}
                passengers
              </p>
            </div>
            <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
              <div
                v-for="seat in selectedClass.classSeats"
                :key="seat.id"
                :class="[
                  'p-3 rounded-lg text-center text-sm font-medium',
                  getSeatClass(seat),
                ]"
              >
                {{ seat.seatCode.split('-').pop() }}
              </div>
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

          <div class="flex gap-4 justify-end">
            <button
              type="button"
              @click="router.push(`/bookings/${bookingId}`)"
              class="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="!isFormValid || submitting"
              class="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ submitting ? 'Updating...' : 'Update Booking' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBookingStore } from '@/stores/bookingStore'
import { useFlightStore } from '@/stores/flightStore'
import type { BookingResponse } from '@/interfaces/booking.interface'
import type { FlightResponse, ClassFlightResponse, SeatResponse } from '@/interfaces/flight.interface'
import type { UpdateBookingPayload, UpdatePassengerPayload } from '@/interfaces/booking.interface'
import {
  ArrowLeft,
  ArrowRight,
  Plane,
  Building,
  Building2,
  AlertCircle,
  Plus,
  Trash2,
  Users,
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const bookingStore = useBookingStore()
const flightStore = useFlightStore()

const bookingId = route.params.id as string
const booking = ref<BookingResponse | null>(null)
const flight = ref<FlightResponse | null>(null)
const loading = ref(true)
const submitting = ref(false)
const errorMessage = ref('')

const formData = ref<{
  contactEmail: string
  contactPhone: string
  classFlightId: number
  passengers: {
    id: string
    fullName: string
    birthDate: string
    gender: number
    idPassport: string
    seatId: number
  }[]
}>({
  contactEmail: '',
  contactPhone: '',
  classFlightId: 0,
  passengers: [],
})

const selectedClass = computed<ClassFlightResponse | null>(() => {
  if (!flight.value || !formData.value.classFlightId) return null
  return flight.value.classes.find((c) => c.id === formData.value.classFlightId) || null
})

const isFormValid = computed(() => {
  return (
    formData.value.contactEmail &&
    formData.value.contactPhone &&
    formData.value.classFlightId > 0 &&
    formData.value.passengers.length > 0 &&
    formData.value.passengers.every(
      (p) =>
        p.fullName &&
        p.birthDate &&
        p.gender > 0 &&
        p.idPassport &&
        p.seatId > 0,
    )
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

const formatPrice = (price: number) => {
  return price.toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const getStatusText = (status: number) => {
  const statusMap: Record<number, string> = {
    1: 'Unpaid',
    2: 'Paid',
    3: 'Cancelled',
    4: 'Rescheduled',
  }
  return statusMap[status] || 'Unknown'
}

const getStatusColor = (status: number) => {
  const colorMap: Record<number, string> = {
    1: 'bg-yellow-100 text-yellow-700',
    2: 'bg-green-100 text-green-700',
    3: 'bg-red-100 text-red-700',
    4: 'bg-blue-100 text-blue-700',
  }
  return colorMap[status] || 'bg-gray-100 text-gray-700'
}

const handleClassChange = () => {
  formData.value.passengers.forEach((p) => {
    p.seatId = 0
  })
}

const addPassenger = () => {
  formData.value.passengers.push({
    id: '',
    fullName: '',
    birthDate: '',
    gender: 1,
    idPassport: '',
    seatId: 0,
  })
}

const removePassenger = (index: number) => {
  formData.value.passengers.splice(index, 1)
}

const availableSeatsForPassenger = (
  passenger: {
    id: string
    fullName: string
    birthDate: string
    gender: number
    idPassport: string
    seatId: number
  },
) => {
  if (!selectedClass.value) return []

  const selectedSeatIds = formData.value.passengers
    .filter((p) => p.seatId !== passenger.seatId)
    .map((p) => p.seatId)

  const originalPassengerSeatIds = booking.value?.passengers.map((p) => {
    const seat = flight.value?.classes
      .flatMap((c) => c.classSeats)
      .find((s) => s.seatCode === p.seatCode)
    return seat?.id
  }).filter(Boolean) || []

  return selectedClass.value.classSeats.filter((seat) => {
    if (seat.id === passenger.seatId) return true
    if (selectedSeatIds.includes(seat.id)) return false
    if (originalPassengerSeatIds.includes(seat.id)) return true
    return !seat.isBooked
  })
}

const getSeatClass = (seat: SeatResponse) => {
  const isSelected = formData.value.passengers.some((p) => p.seatId === seat.id)
  const originalPassengerSeatIds = booking.value?.passengers.map((p) => {
    const originalSeat = flight.value?.classes
      .flatMap((c) => c.classSeats)
      .find((s) => s.seatCode === p.seatCode)
    return originalSeat?.id
  }).filter(Boolean) || []

  if (isSelected) {
    return 'bg-blue-600 text-white'
  }

  if (originalPassengerSeatIds.includes(seat.id)) {
    return 'bg-green-100 text-green-700'
  }

  if (seat.isBooked) {
    return 'bg-red-100 text-red-700'
  }

  return 'bg-green-100 text-green-700'
}

const getSelectedSeatsCount = () => {
  return formData.value.passengers.filter((p) => p.seatId > 0).length
}

const handleSubmit = async () => {
  if (!isFormValid.value || !booking.value) return

  submitting.value = true
  try {
    const payload: UpdateBookingPayload = {
      contactEmail: formData.value.contactEmail,
      contactPhone: formData.value.contactPhone,
      classFlightId: formData.value.classFlightId,
      passengers: formData.value.passengers.map((p) => ({
        id: p.id,
        fullName: p.fullName,
        birthDate: p.birthDate,
        gender: p.gender,
        idPassport: p.idPassport,
        seatId: p.seatId,
      })),
    }

    const result = await bookingStore.updateBooking(bookingId, payload)
    if (result) {
      router.push(`/bookings/${bookingId}`)
    }
  } catch (error) {
    console.error('Failed to update booking:', error)
  } finally {
    submitting.value = false
  }
}

const loadData = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const bookingData = await bookingStore.getBookingById(bookingId)

    if (!bookingData) {
      errorMessage.value = 'Booking not found.'
      loading.value = false
      return
    }

    if (bookingData.status !== 1 && bookingData.status !== 2) {
      errorMessage.value = 'This booking cannot be updated. Only Unpaid or Paid bookings can be modified.'
      loading.value = false
      return
    }

    const flightData = await flightStore.getFlightById(bookingData.flightId.id)

    if (!flightData) {
      errorMessage.value = 'Flight not found.'
      loading.value = false
      return
    }

    if (flightData.status !== 1 && flightData.status !== 4) {
      errorMessage.value = 'This booking cannot be updated. Flight must be Scheduled or Delayed.'
      loading.value = false
      return
    }

    booking.value = bookingData
    flight.value = flightData

    const currentClass = flightData.classes.find((c) =>
      c.classSeats.some((s) =>
        bookingData.passengers.some((p) => p.seatCode === s.seatCode),
      ),
    )

    formData.value = {
      contactEmail: bookingData.contactEmail,
      contactPhone: bookingData.contactPhone,
      classFlightId: currentClass?.id || flightData.classes[0]?.id || 0,
      passengers: bookingData.passengers.map((p) => {
        const seat = flightData.classes
          .flatMap((c) => c.classSeats)
          .find((s) => s.seatCode === p.seatCode)

        return {
          id: p.id,
          fullName: p.fullName,
          birthDate: p.birthDate ? p.birthDate.substring(0, 10) : '',
          gender: p.gender,
          idPassport: p.idPassport,
          seatId: seat?.id || 0,
        }
      }),
    }
  } catch (error) {
    console.error('Failed to load booking:', error)
    errorMessage.value = 'Failed to load booking data.'
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>
