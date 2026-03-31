import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: '#0a0c0f' }}
      >
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-7 h-7 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: '#00e676', borderTopColor: 'transparent' }}
          />
          <span style={{ color: '#8b949e', fontSize: '13px' }}>Loading...</span>
        </div>
      </div>
    )
  }

  return user ? children : <Navigate to="/login" replace />
}