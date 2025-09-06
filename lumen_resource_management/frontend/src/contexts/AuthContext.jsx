import React, { createContext, useContext, useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const token = Cookies.get('access_token')
      if (token) {
        try {
          const response = await authAPI.getProfile()
          setUser(response.data)
          
          const adminResponse = await authAPI.checkAdmin()
          setIsAdmin(adminResponse.data.is_admin)
        } catch (error) {
          console.error('Auth initialization failed:', error)
          // Clear invalid tokens
          Cookies.remove('access_token')
          Cookies.remove('refresh_token')
        }
      }
      setLoading(false)
    }

    initAuth()
  }, [])

  const login = async (username, password) => {
    try {
      const response = await authAPI.login(username, password)
      const { user: userData, tokens } = response.data
      
      // Store tokens in cookies
      Cookies.set('access_token', tokens.access, { expires: 1 }) // 1 day
      Cookies.set('refresh_token', tokens.refresh, { expires: 7 }) // 7 days
      
      setUser(userData)
      
      // Check if user is admin
      const adminResponse = await authAPI.checkAdmin()
      setIsAdmin(adminResponse.data.is_admin)
      
      return { success: true }
    } catch (error) {
      console.error('Login failed:', error)
      return { 
        success: false, 
        error: error.response?.data?.error || 'Login failed' 
      }
    }
  }

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData)
      const { user: newUser, tokens } = response.data
      
      // Store tokens in cookies
      Cookies.set('access_token', tokens.access, { expires: 1 })
      Cookies.set('refresh_token', tokens.refresh, { expires: 7 })
      
      setUser(newUser)
      
      // Check if user is admin
      const adminResponse = await authAPI.checkAdmin()
      setIsAdmin(adminResponse.data.is_admin)
      
      return { success: true }
    } catch (error) {
      console.error('Registration failed:', error)
      return { 
        success: false, 
        error: error.response?.data?.error || 'Registration failed' 
      }
    }
  }

  const logout = async () => {
    try {
      const refreshToken = Cookies.get('refresh_token')
      if (refreshToken) {
        await authAPI.logout(refreshToken)
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear tokens and user data
      Cookies.remove('access_token')
      Cookies.remove('refresh_token')
      setUser(null)
      setIsAdmin(false)
    }
  }

  const value = {
    user,
    isAdmin,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}