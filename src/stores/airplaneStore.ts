import type {
  AirlineResponse,
  AirplanePayload,
  AirplaneResponse,
} from '@/interfaces/airplane.interface'
import type { BaseResponse } from '@/interfaces/base.interface'
import axios from 'axios'
import { defineStore } from 'pinia'

export const useAirplaneStore = defineStore('airplane', () => {
  const getAllAirlines = async () => {
    try {
      const response = await axios.get<BaseResponse<AirlineResponse[]>>(
        `${import.meta.env.VITE_API_URL}/airlines`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data maskapai:', error)
    }
  }

  const getAllAirplanes = async () => {
    try {
      const response = await axios.get<BaseResponse<AirplaneResponse[]>>(
        `${import.meta.env.VITE_API_URL}/airplanes`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data pesawat:', error)
    }
  }

  const getAirplaneById = async (id: string) => {
    try {
      const response = await axios.get<BaseResponse<AirplaneResponse>>(
        `${import.meta.env.VITE_API_URL}/airplanes/${id}`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data pesawat:', error)
    }
  }

  const createAirplanes = async (request: AirplanePayload) => {
    try {
      const response = await axios.post<BaseResponse<AirplaneResponse>>(
        `${import.meta.env.VITE_API_URL}/airplanes/create`,
        request,
      )

      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal membuat pesawat:', error)
    }
  }

  const updateAirplane = async (id: string, request: AirplanePayload) => {
    try {
      const response = await axios.put<BaseResponse<AirplaneResponse>>(
        `${import.meta.env.VITE_API_URL}/airplanes/${id}/update`,
        request,
      )

      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal membuat pesawat:', error)
    }
  }

  const cancelAirplanes = async (id: string) => {
    try {
      const response = await axios.delete<BaseResponse<AirplaneResponse>>(
        `${import.meta.env.VITE_API_URL}/airplanes/${id}/delete`,
      )

      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal membuat pesawat:', error)
    }
  }

  return {
    getAllAirlines,
    getAllAirplanes,
    createAirplanes,
    cancelAirplanes,
    getAirplaneById,
    updateAirplane,
  }
})
