<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-16">
    <div class="container mx-auto px-6 py-12">
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Airplane Management</h1>
        <p class="text-gray-600">
          Manage your fleet of airplanes. View, add, edit, and manage airplane information including
          registration details, models, and airline associations.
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
              @click="router.push('/airplanes/create')"
              class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
            >
              <Plus :size="20" />
              Register Airplane
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Search by ID, model, or airline..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              v-model="filters.status"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="active">Active Only</option>
              <option value="all">Include Inactive</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Airline</label>
            <select
              v-model="filters.airlineId"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Airlines</option>
              <option v-for="airline in airlines" :key="airline.id" :value="airline.id">
                {{ airline.name }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Manufacture Year</label>
            <select
              v-model="filters.manufactureYear"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Years</option>
              <option v-for="year in uniqueYears" :key="year" :value="year">
                {{ year }}
              </option>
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
                <th class="px-4 py-3 text-left text-sm font-semibold">Registration Number</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Airline</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Model</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Seat Capacity</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Manufacture Year</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Status</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Created At</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Updated At</th>
                <th class="px-4 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr
                v-for="(airplane, index) in filteredAirplanes"
                :key="(airplane as any).id"
                class="hover:bg-gray-50 transition-colors"
              >
                <td class="px-4 py-3 text-sm text-gray-700">{{ index + 1 }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ (airplane as any).id }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ airplane.airline.name }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ airplane.model }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ airplane.seatCapacity }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ airplane.manufactureYear }}</td>
                <td class="px-4 py-3 text-sm">
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-xs font-medium',
                      airplane.isDeleted
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700',
                    ]"
                  >
                    {{ airplane.isDeleted ? 'Inactive' : 'Active' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-sm text-gray-700">
                  {{ formatDate(airplane.createdAt) }}
                </td>
                <td class="px-4 py-3 text-sm text-gray-700">
                  {{ formatDate(airplane.updatedAt) }}
                </td>
                <td class="px-4 py-3 text-sm">
                  <div class="flex gap-2">
                    <button
                      v-if="!airplane.isDeleted"
                      @click="router.push(`/airplanes/${(airplane as any).id}/update`)"
                      class="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      <Edit2 :size="16" />
                      Edit
                    </button>
                    <button
                      v-if="!airplane.isDeleted"
                      @click="openCancelDialog(airplane as any)"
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

          <div v-if="filteredAirplanes.length === 0" class="text-center py-12 text-gray-500">
            <Plane :size="48" class="mx-auto mb-4 text-gray-400" />
            <p class="text-lg">No airplanes found</p>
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
            <h3 class="text-xl font-bold text-gray-800 mb-2">Cancel Airplane</h3>
            <p class="text-gray-600">
              Are you sure you want to cancel this airplane? This action will mark it as inactive.
            </p>
            <div v-if="airplaneToCancel" class="mt-3 p-3 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-700">
                <span class="font-medium">Model:</span> {{ airplaneToCancel.model }}
              </p>
              <p class="text-sm text-gray-700">
                <span class="font-medium">Airline:</span> {{ airplaneToCancel.airline.name }}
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
import { useAirplaneStore } from '@/stores/airplaneStore'
import type { AirlineResponse, AirplaneResponse } from '@/interfaces/airplane.interface'
import { Plus, RotateCcw, Edit2, X, Plane, AlertCircle } from 'lucide-vue-next'

const router = useRouter()
const airplaneStore = useAirplaneStore()

const airplanes = ref<AirplaneResponse[]>([])
const airlines = ref<AirlineResponse[]>([])
const loading = ref(true)
const showCancelDialog = ref(false)
const airplaneToCancel = ref<(AirplaneResponse & { id: string }) | null>(null)
const cancelling = ref(false)

const filters = ref({
  search: '',
  status: 'active',
  airlineId: '',
  manufactureYear: '',
})

const uniqueYears = computed(() => {
  const years = airplanes.value.map((a) => a.manufactureYear)
  return [...new Set(years)].sort((a, b) => b.localeCompare(a))
})

const filteredAirplanes = computed(() => {
  let result = airplanes.value

  if (filters.value.status === 'active') {
    result = result.filter((a) => !a.isDeleted)
  }

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(
      (a) =>
        (a as any).id?.toLowerCase().includes(search) ||
        a.model.toLowerCase().includes(search) ||
        a.airline.name.toLowerCase().includes(search),
    )
  }

  if (filters.value.airlineId) {
    result = result.filter((a) => a.airline.id === filters.value.airlineId)
  }

  if (filters.value.manufactureYear) {
    result = result.filter((a) => a.manufactureYear === filters.value.manufactureYear)
  }

  return result
})

const resetFilters = () => {
  filters.value = {
    search: '',
    status: 'active',
    airlineId: '',
    manufactureYear: '',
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

const openCancelDialog = (airplane: AirplaneResponse & { id: string }) => {
  airplaneToCancel.value = airplane
  showCancelDialog.value = true
}

const closeCancelDialog = () => {
  showCancelDialog.value = false
  airplaneToCancel.value = null
}

const confirmCancel = async () => {
  if (!airplaneToCancel.value) return

  cancelling.value = true
  try {
    await airplaneStore.cancelAirplanes(airplaneToCancel.value.id)
    await loadData()
    closeCancelDialog()
  } catch (error) {
    console.error('Failed to cancel airplane:', error)
  } finally {
    cancelling.value = false
  }
}

const loadData = async () => {
  loading.value = true
  const [airplanesData, airlinesData] = await Promise.all([
    airplaneStore.getAllAirplanes(),
    airplaneStore.getAllAirlines(),
  ])
  if (airplanesData) airplanes.value = airplanesData
  if (airlinesData) airlines.value = airlinesData
  loading.value = false
}

onMounted(loadData)
</script>
