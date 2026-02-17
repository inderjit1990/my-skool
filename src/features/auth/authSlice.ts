import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { AuthState, AuthResponse } from '../../types/auth.types'

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true
      state.error = null
    },
    loginSuccess(state, action: PayloadAction<AuthResponse>) {
      state.loading = false
      state.token = action.payload.token
      state.user = action.payload.user
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.loading = false
      state.error = action.payload
    },
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout } =
  authSlice.actions

export default authSlice.reducer
