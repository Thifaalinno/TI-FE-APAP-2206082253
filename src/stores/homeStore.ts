import type { BaseResponse } from '@/interfaces/base.interface'
import type { HomeResponse } from '@/interfaces/home.interface'
import axios from 'axios'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

export const useHomeStore = defineStore('home', () => {
  const toast = useToast()
  const getHomeData = async () => {
    try {
      const response = await axios.get<BaseResponse<HomeResponse>>(
        `${import.meta.env.VITE_API_URL}/home`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Error fetching home data:', error)
      toast.error('Gagal mendapatkan data home')
    }
  }

  return {
    getHomeData,
  }
})
