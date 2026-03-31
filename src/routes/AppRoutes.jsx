import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import Landing from '../pages/Landing/Landing'
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'
import DashboardLayout from '../components/layout/DashboardLayout'

const Placeholder = ({ name }) => (
  <div style={{ color: '#00e676', padding: '40px', fontFamily: 'DM Sans, sans-serif' }}>
    {name} — coming soon
  </div>
)

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected — dashboard layout wraps all inner pages */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Placeholder name="Dashboard Home" />} />
        <Route path="trades" element={<Placeholder name="Trade Journal" />} />
        <Route path="analytics" element={<Placeholder name="Analytics" />} />
        <Route path="ai-insights" element={<Placeholder name="AI Insights" />} />
        <Route path="settings" element={<Placeholder name="Settings" />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}