import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User, Lock, Zap, ZapOff, Trash2,
  Eye, EyeOff, CheckCircle, AlertTriangle,
  RefreshCw, Shield,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'

// ── Section wrapper ───────────────────────────────────────────
function Section({ title, subtitle, icon: Icon, children, delay = 0 }) {
  return (
    <div
      className="card overflow-hidden"
      style={{ opacity: 0, animation: `fadeUp 0.5s ease ${delay}ms forwards` }}
    >
      {/* Section header */}
      <div
        className="flex items-center gap-3 px-6 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background: 'rgba(0,230,118,0.08)',
            border: '1px solid rgba(0,230,118,0.12)',
          }}
        >
          <Icon size={15} color="#00e676" strokeWidth={1.5} />
        </div>
        <div>
          <h2
            className="font-display font-semibold"
            style={{ color: '#f0f2f5', fontSize: '14px' }}
          >
            {title}
          </h2>
          {subtitle && (
            <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '1px' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Section body */}
      <div className="px-6 py-5">
        {children}
      </div>
    </div>
  )
}

// ── Toast notification ────────────────────────────────────────
function Toast({ message, type }) {
  if (!message) return null
  const isError = type === 'error'
  return (
    <div
      className="fixed bottom-6 right-6 flex items-center gap-3 px-4 py-3 rounded-xl z-50"
      style={{
        background: isError ? 'rgba(255,71,87,0.12)' : 'rgba(0,230,118,0.12)',
        border: `1px solid ${isError ? 'rgba(255,71,87,0.3)' : 'rgba(0,230,118,0.3)'}`,
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        animation: 'fadeUp 0.3s ease forwards',
      }}
    >
      {isError
        ? <AlertTriangle size={15} color="#ff4757" />
        : <CheckCircle size={15} color="#00e676" />
      }
      <span
        style={{
          color: isError ? '#ff4757' : '#00e676',
          fontSize: '13px',
          fontWeight: 500,
        }}
      >
        {message}
      </span>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────
export default function Settings() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // Toast
  const [toast, setToast] = useState({ message: '', type: 'success' })

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast({ message: '', type: 'success' }), 3500)
  }

  // ── Profile section ───────────────────────────────────────
  const [newEmail, setNewEmail] = useState(user?.email || '')
  const [emailLoading, setEmailLoading] = useState(false)

  const handleUpdateEmail = async (e) => {
    e.preventDefault()
    if (newEmail === user?.email) return
    setEmailLoading(true)
    try {
      await api.patch('/users/me', { email: newEmail })
      showToast('Email updated successfully')
    } catch (err) {
      showToast(err.response?.data?.detail || 'Failed to update email', 'error')
    } finally {
      setEmailLoading(false)
    }
  }

  // ── Password section ──────────────────────────────────────
  const [passwords, setPasswords] = useState({
    current: '', new: '', confirm: ''
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false, new: false, confirm: false
  })
  const [passwordLoading, setPasswordLoading] = useState(false)

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (passwords.new !== passwords.confirm) {
      showToast('New passwords do not match', 'error')
      return
    }
    if (passwords.new.length < 6) {
      showToast('New password must be at least 6 characters', 'error')
      return
    }
    setPasswordLoading(true)
    try {
      await api.post('/users/me/change-password', {
        current_password: passwords.current,
        new_password: passwords.new,
      })
      setPasswords({ current: '', new: '', confirm: '' })
      showToast('Password changed successfully')
    } catch (err) {
      showToast(err.response?.data?.detail || 'Failed to change password', 'error')
    } finally {
      setPasswordLoading(false)
    }
  }

  // ── Binance section ───────────────────────────────────────
  const [binanceKeys, setBinanceKeys] = useState({ api_key: '', api_secret: '' })
  const [showSecret, setShowSecret] = useState(false)
  const [binanceLoading, setBinanceLoading] = useState(false)
  const [syncLoading, setSyncLoading] = useState(false)
  const [syncResult, setSyncResult] = useState(null)
  const binanceConnected = user?.binance_connected || false

  const handleConnectBinance = async (e) => {
    e.preventDefault()
    setBinanceLoading(true)
    try {
      await api.post('/binance/connect', binanceKeys)
      setBinanceKeys({ api_key: '', api_secret: '' })
      showToast('Binance connected successfully')
      window.location.reload()
    } catch (err) {
      showToast(err.response?.data?.detail || 'Failed to connect Binance', 'error')
    } finally {
      setBinanceLoading(false)
    }
  }

  const handleDisconnectBinance = async () => {
    if (!window.confirm('Disconnect your Binance account?')) return
    setBinanceLoading(true)
    try {
      await api.delete('/binance/disconnect')
      showToast('Binance disconnected')
      window.location.reload()
    } catch (err) {
      showToast('Failed to disconnect Binance', 'error')
    } finally {
      setBinanceLoading(false)
    }
  }

  const handleSyncTrades = async () => {
    setSyncLoading(true)
    setSyncResult(null)
    try {
      const response = await api.post('/binance/sync?days_back=30')
      setSyncResult(response.data)
      showToast(`Synced ${response.data.synced} new trades`)
    } catch (err) {
      showToast('Sync failed. Check your API permissions.', 'error')
    } finally {
      setSyncLoading(false)
    }
  }

  // ── Avatar upload ────────────────────────────────────────
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || null)
  const [avatarLoading, setAvatarLoading] = useState(false)

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setAvatarLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/users/me/avatar`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('envyloop_token')}`,
          },
          body: formData,
        }
      )

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.detail || 'Upload failed')
      }

      const data = await response.json()
      setAvatarUrl(data.avatar_url)
      showToast('Profile picture updated successfully')
    } catch (err) {
      showToast(err.message || 'Failed to upload picture', 'error')
    } finally {
      setAvatarLoading(false)
    }
  }

  // ── Delete account ────────────────────────────────────────
  const [deleteLoading, setDeleteLoading] = useState(false)

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      'Are you sure? This will permanently delete your account and all trade data. This cannot be undone.'
    )
    if (!confirmed) return

    const doubleConfirm = window.confirm(
      'Last warning — all your data will be gone forever. Continue?'
    )
    if (!doubleConfirm) return

    setDeleteLoading(true)
    try {
      await api.delete('/users/me')
      logout()
      navigate('/')
    } catch (err) {
      showToast('Failed to delete account', 'error')
      setDeleteLoading(false)
    }
  }

  const togglePasswordVisibility = (field) => {
    setShowPasswords(p => ({ ...p, [field]: !p[field] }))
  }

  return (
    <div className="w-full space-y-5">

      {/* ── Header ── */}
      <div style={{ opacity: 0, animation: 'fadeUp 0.5s ease 0ms forwards' }}>
        <h1
          className="font-display font-medium"
          style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)', letterSpacing: '-0.02em' }}
        >
          <span style={{ color: '#f0f2f5' }}>Account </span>
          <span style={{ color: '#00e676' }}>Settings</span>
        </h1>
        <p style={{ color: '#8b949e', fontSize: '13px', marginTop: '3px' }}>
          Manage your profile, security, and integrations
        </p>
      </div>

      {/* ── Row 1: Profile — full width ── */}
      <div
        className="card overflow-hidden"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 50ms forwards' }}
      >
        {/* Card header */}
        <div
          className="flex items-center gap-3 px-6 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(0,230,118,0.08)', border: '1px solid rgba(0,230,118,0.12)' }}
          >
            <User size={15} color="#00e676" strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="font-display font-semibold" style={{ color: '#f0f2f5', fontSize: '14px' }}>
              Profile
            </h2>
            <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '1px' }}>
              Manage your account identity
            </p>
          </div>
        </div>

        {/* Card body — two columns inside */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">

          {/* Left — Avatar */}
          <div className="p-6 flex flex-col items-center gap-4 border-r border-white/5 md:border-r">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center overflow-hidden"
              style={{
                background: avatarUrl
                  ? 'transparent'
                  : 'linear-gradient(135deg, #00e676 0%, #00c853 100%)',
                boxShadow: '0 0 30px rgba(0,230,118,0.25)',
                fontSize: '2.2rem',
                fontWeight: 700,
                color: '#0a0c0f',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              {avatarUrl ? (
                <img
                  src={`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}${avatarUrl}`}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                user?.email?.charAt(0).toUpperCase()
              )}
            </div>

            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarUpload}
              disabled={avatarLoading}
            />

            <button
              onClick={() => document.getElementById('avatar-upload').click()}
              disabled={avatarLoading}
              className="btn-secondary"
              style={{
                fontSize: '12px',
                padding: '7px 16px',
                opacity: avatarLoading ? 0.7 : 1,
                cursor: avatarLoading ? 'not-allowed' : 'pointer',
              }}
            >
              {avatarLoading ? (
                <div
                  className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin"
                  style={{ borderColor: '#f0f2f5', borderTopColor: 'transparent' }}
                />
              ) : (
                <User size={13} />
              )}
              {avatarLoading ? 'Uploading...' : 'Change Picture'}
            </button>
            <p style={{ color: '#8b949e', fontSize: '11px' }}>JPG, PNG or GIF · Max 5MB</p>
          </div>

          {/* Right — Email form + account summary */}
          <div className="p-6 flex flex-col gap-5">
            {/* Email update */}
            <form onSubmit={handleUpdateEmail} className="space-y-3">
              <div className="flex flex-col gap-1.5">
                <label className="label">Email Address</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={e => setNewEmail(e.target.value)}
                  required
                  className="input-field"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={emailLoading || newEmail === user?.email}
                  className="btn-primary"
                  style={{
                    fontSize: '13px', padding: '8px 20px',
                    opacity: emailLoading || newEmail === user?.email ? 0.6 : 1,
                    cursor: emailLoading || newEmail === user?.email ? 'not-allowed' : 'pointer',
                  }}
                >
                  {emailLoading ? (
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin"
                      style={{ borderColor: '#0a0c0f', borderTopColor: 'transparent' }} />
                  ) : 'Save Changes'}
                </button>
              </div>
            </form>

            {/* Divider */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }} />

            {/* Account summary rows */}
            <div className="space-y-0">
              <p className="label mb-3">Account Summary</p>
              {[
                {
                  label: 'Account Status',
                  value: user?.is_active ? 'Active' : 'Inactive',
                  color: user?.is_active ? '#00e676' : '#ff4757',
                },
                {
                  label: 'Binance',
                  value: binanceConnected ? 'Connected' : 'Not connected',
                  color: binanceConnected ? '#00e676' : '#8b949e',
                },
                {
                  label: 'Account Type',
                  value: user?.is_superuser ? 'Admin' : 'Standard',
                  color: '#f0f2f5',
                },
              ].map(({ label, value, color }) => (
                <div
                  key={label}
                  className="flex items-center justify-between py-2.5"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                >
                  <span style={{ color: '#8b949e', fontSize: '12px' }}>{label}</span>
                  <span style={{ color, fontSize: '12px', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Row 2: Security + Binance — two equal columns ── */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 100ms forwards' }}
      >

        {/* Security */}
        <Section title="Security" subtitle="Change your account password" icon={Lock}>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            {[
              { field: 'current', label: 'Current Password' },
              { field: 'new', label: 'New Password' },
              { field: 'confirm', label: 'Confirm New Password' },
            ].map(({ field, label }) => (
              <div key={field} className="flex flex-col gap-1.5">
                <label className="label">{label}</label>
                <div className="relative">
                  <input
                    type={showPasswords[field] ? 'text' : 'password'}
                    value={passwords[field]}
                    onChange={e => setPasswords(p => ({ ...p, [field]: e.target.value }))}
                    required
                    placeholder="••••••••"
                    className="input-field"
                    style={{ paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility(field)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: '#8b949e', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    {showPasswords[field] ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {field === 'confirm' && passwords.confirm && passwords.new && (
                  <div className="flex items-center gap-1.5 mt-1">
                    <CheckCircle size={12} style={{
                      color: passwords.new === passwords.confirm ? '#00e676' : '#ff4757'
                    }} />
                    <span style={{
                      fontSize: '12px',
                      color: passwords.new === passwords.confirm ? '#00e676' : '#ff4757',
                    }}>
                      {passwords.new === passwords.confirm ? 'Passwords match' : 'Passwords do not match'}
                    </span>
                  </div>
                )}
              </div>
            ))}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={passwordLoading}
                className="btn-primary"
                style={{
                  fontSize: '13px', padding: '8px 20px',
                  opacity: passwordLoading ? 0.7 : 1,
                  cursor: passwordLoading ? 'not-allowed' : 'pointer',
                }}
              >
                {passwordLoading ? (
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin"
                    style={{ borderColor: '#0a0c0f', borderTopColor: 'transparent' }} />
                ) : 'Update Password'}
              </button>
            </div>
          </form>
        </Section>

        {/* Binance Integration */}
        <Section
          title="Binance Integration"
          subtitle="Connect your Binance account to auto-sync trades"
          icon={Zap}
        >
          {/* Status */}
          <div
            className="flex items-center justify-between p-4 rounded-xl mb-4"
            style={{
              background: binanceConnected ? 'rgba(0,230,118,0.05)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${binanceConnected ? 'rgba(0,230,118,0.15)' : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            <div className="flex items-center gap-3">
              {binanceConnected
                ? <Zap size={16} color="#00e676" />
                : <ZapOff size={16} color="#8b949e" />
              }
              <div>
                <p style={{ fontSize: '13px', fontWeight: 500, color: binanceConnected ? '#00e676' : '#8b949e' }}>
                  {binanceConnected ? 'Connected' : 'Not Connected'}
                </p>
                <p style={{ fontSize: '11px', color: '#8b949e', marginTop: '1px' }}>
                  {binanceConnected
                    ? 'Your Binance Futures account is linked'
                    : 'Connect to auto-sync your Futures trades'}
                </p>
              </div>
            </div>
            {binanceConnected && (
              <button
                onClick={handleDisconnectBinance}
                disabled={binanceLoading}
                className="text-xs px-3 py-1.5 rounded-lg"
                style={{
                  background: 'rgba(255,71,87,0.08)',
                  border: '1px solid rgba(255,71,87,0.2)',
                  color: '#ff4757',
                  cursor: binanceLoading ? 'not-allowed' : 'pointer',
                }}
              >
                Disconnect
              </button>
            )}
          </div>

          {/* Connect form */}
          {!binanceConnected && (
            <form onSubmit={handleConnectBinance} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="label">API Key</label>
                <input
                  type="text"
                  value={binanceKeys.api_key}
                  onChange={e => setBinanceKeys(p => ({ ...p, api_key: e.target.value }))}
                  placeholder="Your Binance API key"
                  required
                  className="input-field font-mono"
                  style={{ fontSize: '12px' }}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="label">API Secret</label>
                <div className="relative">
                  <input
                    type={showSecret ? 'text' : 'password'}
                    value={binanceKeys.api_secret}
                    onChange={e => setBinanceKeys(p => ({ ...p, api_secret: e.target.value }))}
                    placeholder="Your Binance API secret"
                    required
                    className="input-field font-mono"
                    style={{ fontSize: '12px', paddingRight: '42px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecret(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: '#8b949e', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    {showSecret ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div
                className="flex items-start gap-2.5 px-4 py-3 rounded-xl"
                style={{ background: 'rgba(0,230,118,0.04)', border: '1px solid rgba(0,230,118,0.1)' }}
              >
                <Shield size={14} color="#00e676" className="mt-0.5 flex-shrink-0" />
                <p style={{ color: '#8b949e', fontSize: '12px', lineHeight: '1.5' }}>
                  Your API keys are encrypted before storage. Use a{' '}
                  <span style={{ color: '#f0f2f5' }}>read-only + futures</span>{' '}
                  key with no withdrawal permissions.
                </p>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={binanceLoading}
                  className="btn-primary"
                  style={{
                    fontSize: '13px', padding: '8px 20px',
                    opacity: binanceLoading ? 0.7 : 1,
                    cursor: binanceLoading ? 'not-allowed' : 'pointer',
                  }}
                >
                  {binanceLoading ? (
                    <>
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin"
                        style={{ borderColor: '#0a0c0f', borderTopColor: 'transparent' }} />
                      Connecting...
                    </>
                  ) : (
                    <><Zap size={14} /> Connect Binance</>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Sync section */}
          {binanceConnected && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p style={{ color: '#f0f2f5', fontSize: '13px', fontWeight: 500 }}>
                    Sync Futures Trades
                  </p>
                  <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '2px' }}>
                    Pull last 30 days of trade history from Binance
                  </p>
                </div>
                <button
                  onClick={handleSyncTrades}
                  disabled={syncLoading}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl"
                  style={{
                    background: 'rgba(0,230,118,0.08)',
                    border: '1px solid rgba(0,230,118,0.2)',
                    color: '#00e676', fontSize: '13px', fontWeight: 500,
                    cursor: syncLoading ? 'not-allowed' : 'pointer',
                    opacity: syncLoading ? 0.7 : 1,
                  }}
                >
                  <RefreshCw size={13} className={syncLoading ? 'animate-spin' : ''} />
                  {syncLoading ? 'Syncing...' : 'Sync Now'}
                </button>
              </div>
              {syncResult && (
                <div
                  className="px-4 py-3 rounded-xl"
                  style={{ background: 'rgba(0,230,118,0.06)', border: '1px solid rgba(0,230,118,0.15)' }}
                >
                  <div className="grid grid-cols-3 gap-4 text-center">
                    {[
                      { label: 'Synced', value: syncResult.synced, color: '#00e676' },
                      { label: 'Skipped', value: syncResult.skipped, color: '#8b949e' },
                      { label: 'Total Fetched', value: syncResult.total_fetched, color: '#f0f2f5' },
                    ].map(({ label, value, color }) => (
                      <div key={label}>
                        <p className="font-mono font-medium" style={{ color, fontSize: '18px' }}>{value}</p>
                        <p style={{ color: '#8b949e', fontSize: '11px', marginTop: '2px' }}>{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Section>

      </div>

      {/* ── Row 3: Danger Zone — full width ── */}
      <div
        className="card overflow-hidden"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 150ms forwards' }}
      >
        <div
          className="flex items-center gap-3 px-6 py-4"
          style={{ borderBottom: '1px solid rgba(255,71,87,0.1)' }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.15)' }}
          >
            <AlertTriangle size={15} color="#ff4757" strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="font-display font-semibold" style={{ color: '#f0f2f5', fontSize: '14px' }}>
              Danger Zone
            </h2>
            <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '1px' }}>
              Irreversible account actions
            </p>
          </div>
        </div>

        <div className="px-6 py-5">
          <div className="flex items-center justify-between p-4 rounded-xl"
            style={{ background: 'rgba(255,71,87,0.04)', border: '1px solid rgba(255,71,87,0.12)' }}
          >
            <div>
              <p style={{ color: '#f0f2f5', fontSize: '13px', fontWeight: 500 }}>Delete Account</p>
              <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '2px' }}>
                Permanently delete your account and all trade data. This cannot be undone.
              </p>
            </div>
            <button
              onClick={handleDeleteAccount}
              disabled={deleteLoading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 flex-shrink-0 ml-4"
              style={{
                background: 'rgba(255,71,87,0.08)',
                border: '1px solid rgba(255,71,87,0.25)',
                color: '#ff4757', fontSize: '13px', fontWeight: 500,
                cursor: deleteLoading ? 'not-allowed' : 'pointer',
                opacity: deleteLoading ? 0.7 : 1,
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,71,87,0.15)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,71,87,0.08)'}
            >
              {deleteLoading ? (
                <div className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin"
                  style={{ borderColor: '#ff4757', borderTopColor: 'transparent' }} />
              ) : <Trash2 size={13} />}
              Delete Account
            </button>
          </div>
        </div>
      </div>

      <Toast message={toast.message} type={toast.type} />
    </div>
  )
}