<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="mb-8 flex justify-between items-center">
        <div>
          <h1 class="text-4xl font-bold text-gray-800 mb-2">Booking Statistics</h1>
          <p class="text-gray-600">
            View booking performance and revenue analytics by month and year.
          </p>
        </div>
        <button
          @click="router.push('/bookings')"
          class="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <ArrowLeft :size="20" />
          Back to Bookings
        </button>
      </div>

      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Filters</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Month <span class="text-red-500">*</span>
            </label>
            <select
              v-model.number="filters.month"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Month</option>
              <option :value="1">January</option>
              <option :value="2">February</option>
              <option :value="3">March</option>
              <option :value="4">April</option>
              <option :value="5">May</option>
              <option :value="6">June</option>
              <option :value="7">July</option>
              <option :value="8">August</option>
              <option :value="9">September</option>
              <option :value="10">October</option>
              <option :value="11">November</option>
              <option :value="12">December</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Year <span class="text-red-500">*</span>
            </label>
            <select
              v-model.number="filters.year"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Year</option>
              <option v-for="year in availableYears" :key="year" :value="year">
                {{ year }}
              </option>
            </select>
          </div>

          <div class="flex items-end">
            <button
              @click="loadStatistics"
              :disabled="!isFilterValid || loading"
              class="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading">Loading...</span>
              <span v-else class="flex items-center justify-center gap-2">
                <BarChart3 :size="20" />
                View Statistics
              </span>
            </button>
          </div>
        </div>
      </div>

      <div v-if="!hasData && !loading" class="text-center py-12">
        <BarChart3 :size="48" class="mx-auto mb-4 text-gray-400" />
        <p class="text-lg text-gray-600">Select month and year to view statistics</p>
      </div>

      <div v-else-if="loading" class="flex justify-center items-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        ></div>
      </div>

      <div v-else-if="hasData" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white rounded-xl shadow-lg p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Total Bookings</p>
                <p class="text-3xl font-bold text-blue-600">{{ totalBookings }}</p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Ticket :size="24" class="text-blue-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-lg p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Total Revenue</p>
                <p class="text-3xl font-bold text-green-600">Rp{{ formatPrice(totalRevenue) }}</p>
              </div>
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign :size="24" class="text-green-600" />
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-lg p-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-500 mb-1">Top Flight</p>
                <p class="text-xl font-bold text-purple-600">{{ topFlight?.flightId || 'N/A' }}</p>
                <p class="text-sm text-gray-600">
                  Rp{{ formatPrice(topFlight?.flightRevenue || 0) }}
                </p>
              </div>
              <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <TrendingUp :size="24" class="text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">
            Revenue by Flight - {{ getMonthName(filters.month) }} {{ filters.year }}
          </h2>
          <div class="h-96">
            <Bar :data="chartData" :options="chartOptions" />
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4">Detailed Statistics</h2>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold">No</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Flight ID</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Total Bookings</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Revenue</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold">Avg per Booking</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  v-for="(stat, index) in statistics"
                  :key="stat.flightId"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td class="px-4 py-3 text-sm text-gray-700">{{ index + 1 }}</td>
                  <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ stat.flightId }}</td>
                  <td class="px-4 py-3 text-sm text-gray-700">{{ stat.bookingAmount }}</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">
                    Rp{{ formatPrice(stat.flightRevenue) }}
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-700">
                    Rp{{ formatPrice(stat.flightRevenue / stat.bookingAmount) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBookingStore } from '@/stores/bookingStore'
import type { BookingStatisticResponse } from '@/interfaces/booking.interface'
import {
  ArrowLeft,
  BarChart3,
  Ticket,
  DollarSign,
  TrendingUp,
} from 'lucide-vue-next'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const router = useRouter()
const bookingStore = useBookingStore()

const statistics = ref<BookingStatisticResponse[]>([])
const loading = ref(false)
const hasData = ref(false)

const filters = ref({
  month: '' as number | '',
  year: '' as number | '',
})

const availableYears = computed(() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let i = currentYear - 5; i <= currentYear + 1; i++) {
    years.push(i)
  }
  return years
})

const isFilterValid = computed(() => {
  return filters.value.month !== '' && filters.value.year !== ''
})

const totalBookings = computed(() => {
  return statistics.value.reduce((sum, stat) => sum + stat.bookingAmount, 0)
})

const totalRevenue = computed(() => {
  return statistics.value.reduce((sum, stat) => sum + stat.flightRevenue, 0)
})

const topFlight = computed(() => {
  if (statistics.value.length === 0) return null
  return statistics.value.reduce((top, current) =>
    current.flightRevenue > top.flightRevenue ? current : top,
  )
})

const chartData = computed(() => {
  return {
    labels: statistics.value.map((stat) => stat.flightId),
    datasets: [
      {
        label: 'Revenue (Rp)',
        data: statistics.value.map((stat) => stat.flightRevenue),
        backgroundColor: 'rgba(34, 197, 94, 0.7)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 2,
      },
    ],
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'top' as const,
    },
    title: {
      display: false,
    },
    tooltip: {
      callbacks: {
        label: function (context: any) {
          const value = context.parsed.y
          return `Revenue: Rp${formatPrice(value)}`
        },
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function (value: any) {
          return 'Rp' + (value / 1000000).toFixed(1) + 'M'
        },
      },
    },
  },
}

const formatPrice = (price: number) => {
  return price.toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const getMonthName = (month: number | '') => {
  if (month === '') return ''
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]
  return monthNames[month - 1] || ''
}

const loadStatistics = async () => {
  if (!isFilterValid.value) return

  loading.value = true
  try {
    const data = await bookingStore.getBookingStats(
      filters.value.month as number,
      filters.value.year as number,
    )
    if (data) {
      statistics.value = data
      hasData.value = true
    }
  } catch (error) {
    console.error('Failed to load statistics:', error)
  } finally {
    loading.value = false
  }
}
</script>
