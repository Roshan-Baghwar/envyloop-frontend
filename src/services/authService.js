import api from './api'

export const authService = {
  async login(email, password) {
    // FastAPI OAuth2 expects form-encoded data for login
    const formData = new URLSearchParams()
    formData.append('username', email)
    formData.append('password', password)

    const response = await api.post('/auth/login', formData, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })
    return response.data
  },

  async register(email, password) {
    const response = await api.post('/auth/signup', { email, password })
    return response.data
  },

  async getMe() {
    const response = await api.get('/auth/me')
    return response.data
  },

  logout() {
    localStorage.removeItem('envyloop_token')
  },
}