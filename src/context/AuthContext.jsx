import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // On app load — check if token exists and fetch user
  useEffect(() => {
    const token = localStorage.getItem('envyloop_token')
    if (token) {
      authService
        .getMe()
        .then(setUser)
        .catch(() => localStorage.removeItem('envyloop_token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const data = await authService.login(email, password)
    localStorage.setItem('envyloop_token', data.access_token)
    const me = await authService.getMe()
    setUser(me)
    return me
  }

  const register = async (email, password) => {
    const data = await authService.register(email, password)
    localStorage.setItem('envyloop_token', data.access_token)
    const me = await authService.getMe()
    setUser(me)
    return me
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}