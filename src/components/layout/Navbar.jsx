import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, Bell, ChevronDown, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const routeLabels = {
  '/dashboard': 'Dashboard',
  '/dashboard/trades': 'Trade Journal',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/ai-insights': 'AI Insights',
  '/dashboard/settings': 'Settings',
}

export default function Navbar() {
  const { user } = useAuth()
  const location = useLocation()
  const [searchFocused, setSearchFocused] = useState(false)

  const pageLabel = routeLabels[location.pathname] || 'Dashboard'

  // Extract name and short ID from email
  const emailName = user?.email?.split('@')[0] || 'Trader'
  const displayName = emailName.charAt(0).toUpperCase() + emailName.slice(1)
  const shortId = user?.id?.slice(0, 8).toUpperCase() || '—'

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

        {/* Search */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-200"
          style={{
            background: '#181c22',
            border: `1px solid ${searchFocused
              ? 'rgba(0,230,118,0.25)'
              : 'rgba(255,255,255,0.05)'}`,
            width: searchFocused ? '200px' : '140px',
            transition: 'all 0.2s ease',
          }}
        >
          <Search size={13} style={{ color: '#8b949e', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#8b949e',
              fontSize: '12px',
              fontFamily: 'DM Sans, sans-serif',
              width: '100%',
            }}
          />
        </div>

        {/* Notification bell */}
        <button
          className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
          style={{ color: '#8b949e' }}
          onMouseEnter={e => e.currentTarget.style.background = '#181c22'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <Bell size={16} strokeWidth={1.5} />
          {/* Red dot */}
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
            style={{ background: '#ff4757' }}
          />
        </button>

        {/* Profile capsule — matching the reference image */}
        <div
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-full cursor-pointer
                     transition-all duration-200"
          style={{
            background: '#181c22',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(0,230,118,0.2)'
            e.currentTarget.style.background = '#1e242c'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
            e.currentTarget.style.background = '#181c22'
          }}
        >
          {/* Avatar circle */}
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #00e676 0%, #00c853 100%)',
            }}
          >
            <User size={13} color="#0a0c0f" strokeWidth={2.5} />
          </div>

          {/* Name + ID */}
          <div className="hidden sm:flex flex-col leading-none">
            <span
              className="font-display font-semibold"
              style={{ color: '#f0f2f5', fontSize: '12px', letterSpacing: '-0.01em' }}
            >
              {displayName}
            </span>
            <span
              className="font-mono"
              style={{ color: '#8b949e', fontSize: '10px', marginTop: '2px' }}
            >
              {shortId}
            </span>
          </div>

          {/* Chevron */}
          <ChevronDown size={13} style={{ color: '#8b949e', flexShrink: 0 }} />
        </div>

      </div>
    </header>
  )
}