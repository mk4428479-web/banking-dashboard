import { createSlice } from '@reduxjs/toolkit'

const stored = localStorage.getItem('banking_user')
const initialState = {
  user: stored ? JSON.parse(stored) : null,
  isAuthenticated: !!stored,
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) { state.loading = true; state.error = null },
    loginSuccess(state, { payload }) {
      state.user = payload
      state.isAuthenticated = true
      state.loading = false
      localStorage.setItem('banking_user', JSON.stringify(payload))
    },
    loginFailure(state, { payload }) { state.loading = false; state.error = payload },
    logout(state) {
      state.user = null
      state.isAuthenticated = false
      localStorage.removeItem('banking_user')
    },
    updateUser(state, { payload }) {
      state.user = { ...state.user, ...payload }
      localStorage.setItem('banking_user', JSON.stringify(state.user))
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, updateUser } = authSlice.actions
export default authSlice.reducer
