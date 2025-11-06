import type { AirlineResponse, AirplaneResponse } from './airplane.interface'

export interface FlightResponse {
  id: string
  airline: AirlineResponse
  airplane: AirplaneResponse
  originAirportCode: string
  destinationAirportCode: string
  departureTime: string
  arrivalTime: string
  timeTakes: string
  terminal: string
  gate: string
  baggageAllowance: number
  facilities: string
  status: number
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  classes: ClassFlightResponse[]
}

export interface ClassFlightResponse {
  id: number
  classType: string
  seatCapacity: number
  classSeats: SeatResponse[]
  availableSeats: number
  price: number
}

export interface SeatResponse {
  id: number
  seatCode: string
  isBooked: boolean
  createdAt: string
  updatedAt: string
}

export interface FlightPayload {
  airlineId: string
  airplaneId: string
  terminal: string
  gate: string
  baggageAllowance: number
  facilities: string
  originAirportCode: string
  destinationAirportCode: string
  departureTime: string
  arrivalTime: string
  classes: ClassFlightPayload[]
}

export interface ClassFlightPayload {
  classType: string
  seatCapacity: number
  price: number
}
