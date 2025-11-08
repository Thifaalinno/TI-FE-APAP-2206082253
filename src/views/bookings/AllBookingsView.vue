<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="mb-8 flex justify-between items-center">
        <div>
          <h1 class="text-4xl font-bold text-gray-800 mb-2">Flight Bookings</h1>
          <p class="text-gray-600">
            Manage flight bookings. View, track, and manage all booking information and passenger
            details.
          </p>
        </div>
        <button
          @click="router.push('/bookings/statistic')"
          class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
        >
          <BarChart3 :size="20" />
          View Statistics
        </button>
      </div>

      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-semibold text-gray-800">Filters</h2>
          <button
            @click="resetFilters"
            class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <RotateCcw :size="20" />
            Reset Filters
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Search by booking ID, flight, email..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Flight Number</label>
            <select
              v-model="filters.flightNumber"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Flights</option>
              <option v-for="flightId in uniqueFlightIds" :key="flightId" :value="flightId">
                {{ flightId }}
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
              <option value="1">Unpaid</option>
              <option value="2">Paid</option>
              <option value="3">Cancelled</option>
              <option value="4">Rescheduled</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <select
              v-model="filters.email"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Emails</option>
              <option v-for="email in uniqueEmails" :key="email" :value="email">
                {{ email }}
              </option>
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

      <div v-else class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-green-600 to-blue-600 text-white">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-semibold">No</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Booking ID</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Flight Number</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Route</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Class</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Contact Info</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Passengers</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Total Price</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Status</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Created At</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr
                v-for="(booking, index) in filteredBookings"
                :key="booking.id"
                class="hover:bg-gray-50 transition-colors"
              >
                <td class="px-4 py-3 text-sm text-gray-700">{{ index + 1 }}</td>
                <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ booking.id }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ booking.flightId.id }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">
                  <div class="flex items-center gap-1">
                    <span class="font-medium">{{ booking.flightId.originAirportCode }}</span>
                    <ArrowRight :size="14" class="text-gray-400" />
                    <span class="font-medium">{{ booking.flightId.destinationAirportCode }}</span>
                  </div>
                </td>
                <td class="px-4 py-3 text-sm text-gray-700">
                  <div class="flex flex-col gap-1">
                    <span
                      v-for="classType in getBookingClasses(booking)"
                      :key="classType"
                      class="text-xs"
                    >
                      {{ classType }}
                    </span>
                  </div>
                </td>
                <td class="px-4 py-3 text-sm text-gray-700">
                  <div class="flex flex-col gap-1">
                    <div class="flex items-center gap-1">
                      <Mail :size="14" class="text-gray-400" />
                      <span class="text-xs">{{ booking.contactEmail }}</span>
                    </div>
                    <div class="flex items-center gap-1">
                      <Phone :size="14" class="text-gray-400" />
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
                      getStatusColor(booking.status),
                    ]"
                  >
                    {{ getStatusText(booking.status) }}
                  </span>
                </td>
                <td class="px-4 py-3 text-sm text-gray-700">
                  {{ formatDate(booking.createdAt) }}
                </td>
                <td class="px-4 py-3 text-sm">
                  <div class="flex gap-2">
                    <button
                      @click="router.push(`/bookings/${booking.id}`)"
                      class="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      <Eye :size="16" />
                      Detail
                    </button>
                    <button
                      v-if="!booking.isDeleted && (booking.status === 1 || booking.status === 2)"
                      @click="openCancelDialog(booking)"
                      class="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      <X :size="16" />
                      Cancel
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <div v-if="filteredBookings.length === 0" class="text-center py-12 text-gray-500">
            <Ticket :size="48" class="mx-auto mb-4 text-gray-400" />
            <p class="text-lg">No bookings found</p>
          </div>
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
            <h3 class="text-xl font-bold text-gray-800 mb-2">Cancel Booking</h3>
            <p class="text-gray-600">
              Are you sure you want to cancel this booking? This action cannot be undone.
            </p>
            <div v-if="bookingToCancel" class="mt-3 p-3 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-700">
                <span class="font-medium">Booking ID:</span> {{ bookingToCancel.id }}
              </p>
              <p class="text-sm text-gray-700">
                <span class="font-medium">Flight:</span> {{ bookingToCancel.flightId.id }}
              </p>
              <p class="text-sm text-gray-700">
                <span class="font-medium">Passengers:</span> {{ bookingToCancel.passengerCount }}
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
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBookingStore } from '@/stores/bookingStore'
import type { BookingResponse } from '@/interfaces/booking.interface'
import {
  RotateCcw,
  Eye,
  X,
  Ticket,
  AlertCircle,
  ArrowRight,
  Mail,
  Phone,
  Users,
  BarChart3,
} from 'lucide-vue-next'

const router = useRouter()
const bookingStore = useBookingStore()

const bookings = ref<BookingResponse[]>([])
const loading = ref(true)
const showCancelDialog = ref(false)
const bookingToCancel = ref<BookingResponse | null>(null)
const cancelling = ref(false)

const filters = ref({
  search: '',
  flightNumber: '',
  status: '',
  email: '',
  activeStatus: 'active',
})

const uniqueFlightIds = computed(() => {
  const flightIds = bookings.value.map((b) => b.flightId.id)
  return [...new Set(flightIds)].sort()
})

const uniqueEmails = computed(() => {
  const emails = bookings.value.map((b) => b.contactEmail)
  return [...new Set(emails)].sort()
})

const filteredBookings = computed(() => {
  let result = bookings.value

  if (filters.value.activeStatus === 'active') {
    result = result.filter((b) => !b.isDeleted)
  }

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(
      (b) =>
        b.id.toLowerCase().includes(search) ||
        b.flightId.id.toLowerCase().includes(search) ||
        b.contactEmail.toLowerCase().includes(search) ||
        b.contactPhone.toLowerCase().includes(search) ||
        b.flightId.originAirportCode.toLowerCase().includes(search) ||
        b.flightId.destinationAirportCode.toLowerCase().includes(search),
    )
  }

  if (filters.value.flightNumber) {
    result = result.filter((b) => b.flightId.id === filters.value.flightNumber)
  }

  if (filters.value.status) {
    result = result.filter((b) => b.status === Number(filters.value.status))
  }

  if (filters.value.email) {
    result = result.filter((b) => b.contactEmail === filters.value.email)
  }

  return result.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
})

const resetFilters = () => {
  filters.value = {
    search: '',
    flightNumber: '',
    status: '',
    email: '',
    activeStatus: 'active',
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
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

const getBookingClasses = (booking: BookingResponse) => {
  const seatCodes = booking.passengers.map((p) => p.seatCode)
  const uniqueClasses = new Set<string>()

  seatCodes.forEach((seatCode) => {
    booking.flightId.classes.forEach((flightClass) => {
      if (flightClass.classSeats.some((seat) => seat.seatCode === seatCode)) {
        uniqueClasses.add(flightClass.classType)
      }
    })
  })

  return Array.from(uniqueClasses)
}

const openCancelDialog = (booking: BookingResponse) => {
  bookingToCancel.value = booking
  showCancelDialog.value = true
}

const closeCancelDialog = () => {
  showCancelDialog.value = false
  bookingToCancel.value = null
}

const confirmCancel = async () => {
  if (!bookingToCancel.value) return

  cancelling.value = true
  try {
    const success = await bookingStore.deleteBooking(bookingToCancel.value.id)
    if (success) {
      await loadData()
      closeCancelDialog()
    }
  } catch (error) {
    console.error('Failed to cancel booking:', error)
  } finally {
    cancelling.value = false
  }
}

const loadData = async () => {
  loading.value = true
  const bookingsData = await bookingStore.getAllBookings()
  if (bookingsData) bookings.value = bookingsData
  loading.value = false
}

onMounted(loadData)
</script>
