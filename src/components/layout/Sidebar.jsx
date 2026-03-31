import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Sparkles,
  Settings,
  LogOut,
  Triangle,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/dashboard/trades', icon: BookOpen, label: 'Trade Journal' },
  { to: '/dashboard/analytics', icon: BarChart2, label: 'Analytics' },
  { to: '/dashboard/ai-insights', icon: Sparkles, label: 'AI Insights' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <aside
      className="fixed left-0 top-0 h-full w-16 flex flex-col items-center py-5 z-40"
      style={{
        background: '#0d1014',
        borderRight: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Logo mark */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-8 flex-shrink-0"
        style={{
          background: 'linear-gradient(135deg, #00e676 0%, #00c853 100%)',
          boxShadow: '0 0 20px rgba(0,230,118,0.25)',
        }}
      >
        <Triangle size={15} fill="#0a0c0f" color="#0a0c0f" strokeWidth={0} />
      </div>

      {/* Nav items */}
      <nav className="flex flex-col items-center gap-1.5 flex-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            className={({ isActive }) =>
              `nav-item group${isActive ? ' active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={19} strokeWidth={isActive ? 2 : 1.5} />

                {/* Tooltip on hover */}
                <span
                  className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg text-xs font-medium
                             whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100
                             transition-all duration-200 translate-x-1 group-hover:translate-x-0"
                  style={{
                    background: '#1e242c',
                    color: '#f0f2f5',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                    zIndex: 99,
                  }}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        title="Logout"
        className="nav-item group relative mt-auto"
        style={{ color: '#8b949e' }}
      >
        <LogOut size={18} strokeWidth={1.5} />
        <span
          className="absolute left-full ml-3 px-2.5 py-1.5 rounded-lg text-xs font-medium
                     whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100
                     transition-all duration-200 translate-x-1 group-hover:translate-x-0"
          style={{
            background: '#1e242c',
            color: '#ff4757',
            border: '1px solid rgba(255,71,87,0.15)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            zIndex: 99,
          }}
        >
          Logout
        </span>
      </button>
    </aside>
  )
}