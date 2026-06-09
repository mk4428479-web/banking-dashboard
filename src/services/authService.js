import api from './api'
import { MOCK_USER } from '../utils/mockData'

export const authService = {
  async login({ username, password }) {
    // Use dummyjson auth
    const { data } = await api.post('/auth/login', { username, password, expiresInMins: 60 })
    const user = {
      ...MOCK_USER,
      id: data.id,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      avatar: data.image,
      token: data.accessToken,
    }
    localStorage.setItem('banking_token', data.accessToken)
    return user
  },

  async getProfile() {
    const { data } = await api.get('/auth/me')
    return data
  },

  async updateProfile(payload) {
    const { data } = await api.put('/users/1', payload)
    return data
  },
}
