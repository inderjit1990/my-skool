import axiosInstance from '../../services/axiosInstance'
import { LoginPayload, AuthResponse } from '../../types/auth.types'

export const loginAPI = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const response = await axiosInstance.post('/login', payload)
  return response.data
}
