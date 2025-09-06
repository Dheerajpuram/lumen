import axios from 'axios'
import Cookies from 'js-cookie'

const API_BASE_URL = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = Cookies.get('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle token refresh on 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = Cookies.get('refresh_token')
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
            refresh: refreshToken
          })
          const { access } = response.data
          Cookies.set('access_token', access, { expires: 1 })
          
          // Retry the original request
          error.config.headers.Authorization = `Bearer ${access}`
          return api.request(error.config)
        } catch (refreshError) {
          // Refresh failed, redirect to login
          Cookies.remove('access_token')
          Cookies.remove('refresh_token')
          window.location.href = '/login'
        }
      }
    }
    return Promise.reject(error)
  }
)

// Authentication API
export const authAPI = {
  login: (username, password) => api.post('/auth/login/', { username, password }),
  register: (userData) => api.post('/auth/register/', userData),
  logout: (refreshToken) => api.post('/auth/logout/', { refresh: refreshToken }),
  getProfile: () => api.get('/auth/profile/'),
  checkAdmin: () => api.get('/auth/check-admin/'),
}

// Dashboard API
export const getDashboardStats = () => api.get('/dashboard-stats/')

// Devices API
export const getDevices = () => api.get('/devices/')
export const getDevice = (id) => api.get(`/devices/${id}/`)

// Locations API (removed - no longer used)

// Utilization API
export const getUtilizationLogs = () => api.get('/utilization-logs/')

// Alerts API
export const getAlerts = () => api.get('/alerts/')

export default api