import type { BaseResponse } from '@/interfaces/base.interface'
import type { HomeResponse } from '@/interfaces/home.interface'
import axios from 'axios'
import { defineStore } from 'pinia'

export const useHomeStore = defineStore('home', () => {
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
    }
  }

  return {
    getHomeData,
  }
})
