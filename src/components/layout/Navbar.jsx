import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Bell, Zap, ZapOff } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const routeLabels = {
  '/dashboard': 'Dashboard',
  '/dashboard/trades': 'Trade Journal',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/ai-insights': 'AI Insights',
  '/dashboard/settings': 'Settings',
}

function UTCClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const h = String(now.getUTCHours()).padStart(2, '0')
      const m = String(now.getUTCMinutes()).padStart(2, '0')
      const s = String(now.getUTCSeconds()).padStart(2, '0')
      setTime(`${h}:${m}:${s}`)
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg"
      style={{
        background: '#13171d',
        border: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <span
        className="font-mono"
        style={{ color: '#8b949e', fontSize: '11px', letterSpacing: '0.05em' }}
      >
        UTC
      </span>
      <span
        className="font-mono font-medium"
        style={{ color: '#f0f2f5', fontSize: '12px', letterSpacing: '0.05em' }}
      >
        {time}
      </span>
    </div>
  )
}

export default function Navbar() {
  const { user } = useAuth()
  const location = useLocation()
  const [hasNotifications] = useState(true)

  const pageLabel = routeLabels[location.pathname] || 'Dashboard'
  const initial = user?.email?.charAt(0).toUpperCase() || '?'
  const avatarUrl = user?.avatar_url
    ? `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}${user.avatar_url}`
    : null
  const binanceConnected = user?.binance_connected || false

  return (
    <header
      className="fixed top-0 left-16 right-0 h-14 z-30 flex items-center justify-between px-6"
      style={{
        background: 'rgba(10,12,15,0.9)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Left — page label */}
      <div className="flex items-center gap-2">
        <span style={{ color: '#8b949e', fontSize: '13px' }}>›</span>
        <span
          className="font-display font-semibold text-sm"
          style={{ color: '#f0f2f5' }}
        >
          {pageLabel}
        </span>
      </div>

      {/* Right — controls */}
      <div className="flex items-center gap-3">

        {/* UTC Clock */}
        <UTCClock />

        {/* Binance connection status */}
        <div
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
          style={{
            background: '#13171d',
            border: `1px solid ${binanceConnected
              ? 'rgba(0,230,118,0.15)'
              : 'rgba(255,255,255,0.05)'}`,
          }}
        >
          {binanceConnected ? (
            <Zap
              size={12}
              style={{ color: '#00e676' }}
              strokeWidth={2}
            />
          ) : (
            <ZapOff
              size={12}
              style={{ color: '#8b949e' }}
              strokeWidth={2}
            />
          )}
          <span
            className="text-xs font-medium"
            style={{
              color: binanceConnected ? '#00e676' : '#8b949e',
              fontSize: '11px',
            }}
          >
            {binanceConnected ? 'Binance Connected' : 'Binance Disconnected'}
          </span>
        </div>

        {/* Notification bell */}
        <button
          className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
          style={{
            background: '#13171d',
            border: '1px solid rgba(255,255,255,0.05)',
            color: '#8b949e',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
            e.currentTarget.style.color = '#f0f2f5'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
            e.currentTarget.style.color = '#8b949e'
          }}
        >
          <Bell size={15} strokeWidth={1.5} />
          {hasNotifications && (
            <span
              className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
              style={{ background: '#ff4757' }}
            />
          )}
        </button>

        {/* Avatar - Now wrapped with Link */}
        <Link to="/dashboard/settings">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer
                      transition-all duration-200 flex-shrink-0 overflow-hidden"
            style={{
              background: avatarUrl
                ? 'transparent'
                : 'linear-gradient(135deg, #00e676 0%, #00c853 100%)',
              boxShadow: '0 0 12px rgba(0,230,118,0.2)',
              fontSize: '13px',
              fontWeight: '600',
              color: '#0a0c0f',
              fontFamily: 'Space Grotesk, sans-serif',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0,230,118,0.35)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = '0 0 12px rgba(0,230,118,0.2)'
            }}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              initial
            )}
          </div>
        </Link>

      </div>
    </header>
  )
}