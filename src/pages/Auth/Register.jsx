import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Triangle, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const requirements = [
  { label: 'At least 6 characters', test: (p) => p.length >= 6 },
  { label: 'Contains a number', test: (p) => /\d/.test(p) },
]

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await register(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: '#0a0c0f' }}
    >
      {/* Background glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(0,230,118,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
              style={{
                background: 'linear-gradient(135deg, #00e676 0%, #00c853 100%)',
                boxShadow: '0 0 24px rgba(0,230,118,0.3)',
              }}
            >
              <Triangle size={18} fill="#0a0c0f" color="#0a0c0f" strokeWidth={0} />
            </div>
          </Link>
          <h1
            className="font-display font-bold text-2xl"
            style={{ color: '#f0f2f5', letterSpacing: '-0.02em' }}
          >
            Create your account
          </h1>
          <p className="text-sm mt-1" style={{ color: '#4a5568' }}>
            Start trading smarter with AI insights
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: '#13171d',
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
          }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Error */}
            {error && (
              <div
                className="px-4 py-3 rounded-xl text-sm"
                style={{
                  background: 'rgba(255,71,87,0.08)',
                  border: '1px solid rgba(255,71,87,0.2)',
                  color: '#ff4757',
                }}
              >
                {error}
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="label">Email</label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: '#4a5568' }}
                />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field"
                  style={{ paddingLeft: '38px' }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="label">Password</label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: '#4a5568' }}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input-field"
                  style={{ paddingLeft: '38px', paddingRight: '42px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: '#4a5568' }}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              {/* Password requirements */}
              {password.length > 0 && (
                <div className="flex flex-col gap-1 mt-1">
                  {requirements.map(({ label, test }) => {
                    const passed = test(password)
                    return (
                      <div key={label} className="flex items-center gap-2">
                        <CheckCircle
                          size={12}
                          style={{ color: passed ? '#00e676' : '#4a5568' }}
                        />
                        <span
                          className="text-xs"
                          style={{ color: passed ? '#00e676' : '#4a5568' }}
                        >
                          {label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2"
              style={{
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? (
                <>
                  <div
                    className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
                    style={{ borderColor: '#0a0c0f', borderTopColor: 'transparent' }}
                  />
                  Creating account...
                </>
              ) : (
                <>
                  Create account
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Terms */}
        <p className="text-center text-xs mt-4 leading-relaxed" style={{ color: '#4a5568' }}>
          By creating an account you agree to our{' '}
          <span className="cursor-pointer" style={{ color: '#8b949e' }}>Terms of Service</span>
          {' '}and{' '}
          <span className="cursor-pointer" style={{ color: '#8b949e' }}>Privacy Policy</span>
        </p>

        {/* Footer link */}
        <p className="text-center text-sm mt-3" style={{ color: '#4a5568' }}>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium transition-colors"
            style={{ color: '#00e676' }}
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}