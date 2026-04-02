import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import Landing from '../pages/Landing/Landing'
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'
import DashboardLayout from '../components/layout/DashboardLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import Trades from '../pages/Trades/Trades'
import Analytics from '../pages/Analytics/Analytics'
import AIInsights from '../pages/AIInsights/AIInsights'
import Settings from '../pages/Settings/Settings'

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
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="trades" element={<Trades />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="ai-insights" element={<AIInsights />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}