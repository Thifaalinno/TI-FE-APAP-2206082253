import type { PassengerResponse } from '@/interfaces/passenger.interface'
import type { BaseResponse } from '@/interfaces/base.interface'
import axios from 'axios'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

export const usePassengerStore = defineStore('passenger', () => {
  const toast = useToast()

  const getAllPassengers = async () => {
    try {
      const response = await axios.get<BaseResponse<PassengerResponse[]>>(
        `${import.meta.env.VITE_API_URL}/passengers`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data penumpang:', error)
      toast.error('Gagal mendapatkan data penumpang')
    }
  }

  return {
    getAllPassengers,
  }
})
