import type { FlightResponse } from './flight.interface'

export interface BookingResponse {
  id: string
  flightId: FlightResponse
  contactEmail: string
  contactPhone: string
  passengerCount: number
  totalPrice: number
  status: number
  createdAt: string
  updatedAt: string
  passengers: PassengerResponse[]
  isDeleted: boolean
}

export interface PassengerResponse {
  id: string
  fullName: string
  birthDate: string
  idPassport: string
  seatCode: string
  gender: number
}

export interface CreateBookingPayload {
  flightId: string
  classFlightId: number
  contactEmail: string
  contactPhone: string
  numberOfPassengers: number
  passengers: string[]
  seatIds: number[]
  returnFlightId?: string
  returnClassFlightId?: number
  returnFlightSeatIds?: number[]
}

export interface UpdateBookingPayload {
  contactEmail?: string
  contactPhone?: string
  classFlightId?: number
  passengers?: UpdatePassengerPayload[]
}

export interface UpdatePassengerPayload {
  id: string
  fullName?: string
  birthDate?: string
  gender?: number
  idPassport?: string
  seatId: number
}

export interface BookingStatisticResponse {
  flightId: string
  flightRevenue: number
  bookingAmount: number
}
