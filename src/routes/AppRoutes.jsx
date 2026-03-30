import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import Landing from '../pages/Landing/Landing'
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'

const Placeholder = ({ name }) => (
  <div style={{ color: '#00e676', padding: '40px', fontFamily: 'DM Sans, sans-serif' }}>
    {name} — coming soon
  </div>
)

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Placeholder name="Dashboard" />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}