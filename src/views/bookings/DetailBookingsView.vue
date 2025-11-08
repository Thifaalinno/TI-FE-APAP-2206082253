<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div v-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else-if="booking" class="space-y-6">
        <div class="flex items-center justify-between mb-6">
          <button
            @click="router.push('/bookings')"
            class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft :size="20" />
            Back
          </button>

          <div class="flex gap-3">
            <button
              v-if="!booking.isDeleted && (booking.status === 1 || booking.status === 2)"
              @click="router.push(`/bookings/${booking.id}/update`)"
              class="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Edit2 :size="20" />
              Update Booking
            </button>
            <button
              v-if="!booking.isDeleted && (booking.status === 1 || booking.status === 2)"
              @click="openCancelDialog"
              class="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <X :size="20" />
              Cancel Booking
            </button>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h1 class="text-3xl font-bold text-gray-800 mb-2">Booking {{ booking.id }}</h1>
              <div class="flex items-center gap-2">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-sm font-medium',
                    getStatusColor(booking.status),
                  ]"
                >
                  {{ getStatusText(booking.status) }}
                </span>
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-sm font-medium',
                    booking.isDeleted ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700',
                  ]"
                >
                  {{ booking.isDeleted ? 'Inactive' : 'Active' }}
                </span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Booking Information</h2>
              <div class="space-y-3">
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar :size="20" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Created At</p>
                    <p class="font-semibold text-gray-800">{{ formatDateTime(booking.createdAt) }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar :size="20" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Last Updated</p>
                    <p class="font-semibold text-gray-800">{{ formatDateTime(booking.updatedAt) }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Users :size="20" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Number of Passengers</p>
                    <p class="font-semibold text-gray-800">{{ booking.passengerCount }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <DollarSign :size="20" class="text-green-600" />
                  <div>
                    <p class="text-sm text-gray-500">Total Price</p>
                    <p class="font-semibold text-green-600 text-xl">
                      Rp{{ formatPrice(booking.totalPrice) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 class="text-xl font-semibold text-gray-800 mb-4">Contact Information</h2>
              <div class="space-y-3">
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Mail :size="20" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Email</p>
                    <p class="font-semibold text-gray-800">{{ booking.contactEmail }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Phone :size="20" class="text-blue-600" />
                  <div>
                    <p class="text-sm text-gray-500">Phone</p>
                    <p class="font-semibold text-gray-800">{{ booking.contactPhone }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Flight Information</h2>
          <div class="space-y-4">
            <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Plane :size="20" class="text-blue-600" />
              <div>
                <p class="text-sm text-gray-500">Flight Number</p>
                <p class="font-semibold text-gray-800">{{ booking.flightId.id }}</p>
              </div>
            </div>

            <div class="p-4 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg">
              <div class="flex items-center justify-between">
                <div class="flex-1">
                  <p class="text-sm text-gray-500 mb-1">From</p>
                  <p class="text-2xl font-bold text-gray-800">
                    {{ booking.flightId.originAirportCode }}
                  </p>
                  <p class="text-sm text-gray-600 mt-1">
                    {{ formatDateTime(booking.flightId.departureTime) }}
                  </p>
                </div>

                <div class="flex flex-col items-center px-6">
                  <ArrowRight :size="28" class="text-blue-600" />
                  <p class="text-xs text-gray-500 mt-1">{{ booking.flightId.timeTakes }}</p>
                </div>

                <div class="flex-1 text-right">
                  <p class="text-sm text-gray-500 mb-1">To</p>
                  <p class="text-2xl font-bold text-gray-800">
                    {{ booking.flightId.destinationAirportCode }}
                  </p>
                  <p class="text-sm text-gray-600 mt-1">
                    {{ formatDateTime(booking.flightId.arrivalTime) }}
                  </p>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Building2 :size="20" class="text-blue-600" />
                <div>
                  <p class="text-sm text-gray-500">Terminal</p>
                  <p class="font-semibold text-gray-800">{{ booking.flightId.terminal }}</p>
                </div>
              </div>
              <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <DoorOpen :size="20" class="text-blue-600" />
                <div>
                  <p class="text-sm text-gray-500">Gate</p>
                  <p class="font-semibold text-gray-800">{{ booking.flightId.gate }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Passengers</h2>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold">No</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Full Name</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Birth Date</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Gender</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">ID/Passport</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Seat Code</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  v-for="(passenger, index) in booking.passengers"
                  :key="passenger.id"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td class="px-4 py-3 text-sm text-gray-700">{{ index + 1 }}</td>
                  <td class="px-4 py-3 text-sm font-medium text-gray-800">
                    {{ passenger.fullName }}
                  </td>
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
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <AlertCircle :size="48" class="mx-auto mb-4 text-red-400" />
        <p class="text-lg text-gray-600">Booking not found</p>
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
            <h3 class="text-xl font-bold text-gray-800 mb-2">Cancel Booking</h3>
            <p class="text-gray-600">
              Are you sure you want to cancel this booking? This action cannot be undone.
            </p>
            <div v-if="booking" class="mt-3 p-3 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-700">
                <span class="font-medium">Booking ID:</span> {{ booking.id }}
              </p>
              <p class="text-sm text-gray-700">
                <span class="font-medium">Flight:</span> {{ booking.flightId.id }}
              </p>
              <p class="text-sm text-gray-700">
                <span class="font-medium">Passengers:</span> {{ booking.passengerCount }}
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
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBookingStore } from '@/stores/bookingStore'
import type { BookingResponse } from '@/interfaces/booking.interface'
import {
  ArrowLeft,
  Edit2,
  X,
  ArrowRight,
  Building2,
  DoorOpen,
  Plane,
  AlertCircle,
  Calendar,
  Users,
  Mail,
  Phone,
  DollarSign,
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const bookingStore = useBookingStore()

const booking = ref<BookingResponse | null>(null)
const loading = ref(true)
const showCancelDialog = ref(false)
const cancelling = ref(false)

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

const getGenderText = (gender: number) => {
  return gender === 1 ? 'Male' : 'Female'
}

const openCancelDialog = () => {
  showCancelDialog.value = true
}

const closeCancelDialog = () => {
  showCancelDialog.value = false
}

const confirmCancel = async () => {
  if (!booking.value) return

  cancelling.value = true
  try {
    const success = await bookingStore.deleteBooking(booking.value.id)
    if (success) {
      router.push('/bookings')
    }
  } catch (error) {
    console.error('Failed to cancel booking:', error)
  } finally {
    cancelling.value = false
  }
}

const loadData = async () => {
  loading.value = true
  const bookingId = route.params.id as string
  const bookingData = await bookingStore.getBookingById(bookingId)
  if (bookingData) booking.value = bookingData
  loading.value = false
}

onMounted(loadData)
</script>
