import type {
  AirlineResponse,
  AirplanePayload,
  AirplaneResponse,
} from '@/interfaces/airplane.interface'
import type { BaseResponse } from '@/interfaces/base.interface'
import axios from 'axios'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

export const useAirplaneStore = defineStore('airplane', () => {
  const toast = useToast()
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
      toast.error('Gagal mendapatkan data maskapai')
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
      toast.error('Gagal mendapatkan data pesawat')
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
      toast.error('Gagal mendapatkan data pesawat')
    }
  }

  const createAirplanes = async (request: AirplanePayload) => {
    try {
      const response = await axios.post<BaseResponse<AirplaneResponse>>(
        `${import.meta.env.VITE_API_URL}/airplanes/create`,
        request,
      )

      if (response.data) {
        toast.success('Pesawat berhasil dibuat')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal membuat pesawat:', error)
      toast.error('Gagal membuat pesawat')
    }
  }

  const updateAirplane = async (id: string, request: AirplanePayload) => {
    try {
      const response = await axios.put<BaseResponse<AirplaneResponse>>(
        `${import.meta.env.VITE_API_URL}/airplanes/${id}/update`,
        request,
      )

      if (response.data) {
        toast.success('Pesawat berhasil diperbarui')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal memperbarui pesawat:', error)
      toast.error('Gagal memperbarui pesawat')
    }
  }

  const cancelAirplanes = async (id: string) => {
    try {
      const response = await axios.delete<BaseResponse<AirplaneResponse>>(
        `${import.meta.env.VITE_API_URL}/airplanes/${id}/delete`,
      )

      if (response.data) {
        toast.success('Pesawat berhasil dihapus')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal menghapus pesawat:', error)
      toast.error('Gagal menghapus pesawat')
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
