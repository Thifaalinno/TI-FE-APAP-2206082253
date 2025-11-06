import type {
  FlightResponse,
  FlightPayload,
} from '@/interfaces/flight.interface'
import type { BaseResponse } from '@/interfaces/base.interface'
import axios from 'axios'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

export const useFlightStore = defineStore('flight', () => {
  const toast = useToast()
  const getAllFlights = async () => {
    try {
      const response = await axios.get<BaseResponse<FlightResponse[]>>(
        `${import.meta.env.VITE_API_URL}/flights`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data penerbangan:', error)
      toast.error('Gagal mendapatkan data penerbangan')
    }
  }

  const getFlightById = async (id: string) => {
    try {
      const response = await axios.get<BaseResponse<FlightResponse>>(
        `${import.meta.env.VITE_API_URL}/flights/${id}`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data penerbangan:', error)
      toast.error('Gagal mendapatkan data penerbangan')
    }
  }

  const createFlight = async (request: FlightPayload) => {
    try {
      const response = await axios.post<BaseResponse<FlightResponse>>(
        `${import.meta.env.VITE_API_URL}/flights/create`,
        request,
      )

      if (response.data) {
        toast.success('Penerbangan berhasil dibuat')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal membuat penerbangan:', error)
      toast.error('Gagal membuat penerbangan')
    }
  }

  const updateFlight = async (id: string, request: FlightPayload) => {
    try {
      const response = await axios.put<BaseResponse<FlightResponse>>(
        `${import.meta.env.VITE_API_URL}/flights/${id}/update`,
        request,
      )

      if (response.data) {
        toast.success('Penerbangan berhasil diperbarui')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal memperbarui penerbangan:', error)
      toast.error('Gagal memperbarui penerbangan')
    }
  }

  const deleteFlight = async (id: string) => {
    try {
      const response = await axios.delete<BaseResponse<FlightResponse>>(
        `${import.meta.env.VITE_API_URL}/flights/${id}/delete`,
      )

      if (response.data) {
        toast.success('Penerbangan berhasil dihapus')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal menghapus penerbangan:', error)
      toast.error('Gagal menghapus penerbangan')
    }
  }

  return {
    getAllFlights,
    getFlightById,
    createFlight,
    updateFlight,
    deleteFlight,
  }
})
