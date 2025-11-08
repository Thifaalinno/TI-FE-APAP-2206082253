import type {
  BookingResponse,
  CreateBookingPayload,
  UpdateBookingPayload,
  BookingStatisticResponse,
} from '@/interfaces/booking.interface'
import type { BaseResponse } from '@/interfaces/base.interface'
import axios from 'axios'
import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

export const useBookingStore = defineStore('booking', () => {
  const toast = useToast()

  const getAllBookings = async () => {
    try {
      const response = await axios.get<BaseResponse<BookingResponse[]>>(
        `${import.meta.env.VITE_API_URL}/bookings`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data booking:', error)
      toast.error('Gagal mendapatkan data booking')
    }
  }

  const getBookingById = async (id: string) => {
    try {
      const response = await axios.get<BaseResponse<BookingResponse>>(
        `${import.meta.env.VITE_API_URL}/bookings/${id}`,
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan data booking:', error)
      toast.error('Gagal mendapatkan data booking')
    }
  }

  const createBooking = async (request: CreateBookingPayload) => {
    try {
      const response = await axios.post<BaseResponse<BookingResponse>>(
        `${import.meta.env.VITE_API_URL}/bookings/create`,
        request,
      )

      if (response.data) {
        toast.success('Booking berhasil dibuat')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal membuat booking:', error)
      toast.error('Gagal membuat booking')
    }
  }

  const updateBooking = async (id: string, request: UpdateBookingPayload) => {
    try {
      const response = await axios.put<BaseResponse<BookingResponse>>(
        `${import.meta.env.VITE_API_URL}/bookings/${id}/update`,
        request,
      )

      if (response.data) {
        toast.success('Booking berhasil diperbarui')
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal memperbarui booking:', error)
      toast.error('Gagal memperbarui booking')
    }
  }

  const deleteBooking = async (id: string) => {
    try {
      const response = await axios.delete<BaseResponse<void>>(
        `${import.meta.env.VITE_API_URL}/bookings/${id}/delete`,
      )

      if (response.data) {
        toast.success('Booking berhasil dihapus')
        return true
      }
    } catch (error) {
      console.error('Gagal menghapus booking:', error)
      toast.error('Gagal menghapus booking')
      return false
    }
  }

  const getBookingStats = async (month: number, year: number) => {
    try {
      const response = await axios.get<BaseResponse<BookingStatisticResponse[]>>(
        `${import.meta.env.VITE_API_URL}/bookings/stats`,
        {
          params: { month, year },
        },
      )
      if (response.data) {
        return response.data.data
      }
    } catch (error) {
      console.error('Gagal mendapatkan statistik booking:', error)
      toast.error('Gagal mendapatkan statistik booking')
    }
  }

  return {
    getAllBookings,
    getBookingById,
    createBooking,
    updateBooking,
    deleteBooking,
    getBookingStats,
  }
})
