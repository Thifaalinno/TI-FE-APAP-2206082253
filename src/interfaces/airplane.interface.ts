export interface AirplaneResponse {
  model: string
  seatCapacity: number
  manufactureYear: string
  isDeleted: boolean
  createdAt: string
  updatedAt: string
  airline: AirlineResponse
}

export interface AirlineResponse {
  id: string
  name: string
  country: string
  createdAt: string
  updatedAt: string
}

export interface AirplanePayload {
  airlineId: string
  model: string
  seatCapacity: number
  manufactureYear: number
}
