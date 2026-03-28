import { Link } from 'react-router-dom'
import {
  TrendingUp,
  BarChart2,
  Sparkles,
  ArrowRight,
  Triangle,
  ShieldCheck,
  Brain,
  Activity,
} from 'lucide-react'

const features = [
  {
    icon: Activity,
    title: 'Trade Tracking',
    desc: 'Log every trade automatically. No manual journaling. Full history at a glance.',
  },
  {
    icon: BarChart2,
    title: 'Performance Analytics',
    desc: 'Win rate, P&L trends, drawdown analysis, strategy breakdowns — all in one place.',
  },
  {
    icon: Brain,
    title: 'AI Behavioral Insights',
    desc: 'Detect overtrading, revenge trading, and bad risk patterns before they cost you.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk Management',
    desc: 'Understand your risk/reward ratio and position sizing across every session.',
  },
]

const stats = [
  { value: '94%', label: 'Accuracy on pattern detection' },
  { value: '3x', label: 'Faster performance review' },
  { value: '10k+', label: 'Trades analyzed' },
]

export default function Landing() {
  return (
    <div
      className="min-h-screen"
      style={{ background: '#0a0c0f' }}
    >
      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-16"
        style={{
            background: 'rgba(10,12,15,0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255,255,255,0.04)',
        }}
        >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #00e676 0%, #00c853 100%)',
              boxShadow: '0 0 16px rgba(0,230,118,0.3)',
            }}
          >
            <Triangle size={14} fill="#0a0c0f" color="#0a0c0f" strokeWidth={0} />
          </div>
          <span
            className="font-display font-semibold text-base"
            style={{ color: '#f0f2f5', letterSpacing: '-0.02em' }}
          >
            Envyloop <span style={{ color: '#00e676' }}>AI</span>
          </span>
        </div>

        {/* Nav links */}
        <div className="flex items-center gap-8">
        {['Features', 'Analytics', 'Pricing'].map((item) => (
        <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm transition-colors duration-200"
            style={{ color: '#4a5568' }}
            onMouseEnter={(e) => (e.target.style.color = '#8b949e')}
            onMouseLeave={(e) => (e.target.style.color = '#4a5568')}
        >
            {item}
        </a>
        ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="btn-ghost text-sm"
            style={{ color: '#8b949e' }}
          >
            Log in
          </Link>
          <Link to="/register" className="btn-primary" style={{ fontSize: '13px', padding: '8px 18px' }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-40 pb-28 px-6 overflow-hidden">

        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(0,230,118,0.08) 0%, transparent 70%)',
          }}
        />

        {/* Grid lines overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8"
          style={{
            background: 'rgba(0,230,118,0.08)',
            border: '1px solid rgba(0,230,118,0.18)',
            animation: 'fadeIn 0.6s ease forwards',
          }}
        >
          <Sparkles size={12} color="#00e676" />
          <span style={{ color: '#00e676', fontSize: '12px', fontWeight: 500 }}>
            AI-Powered Trading Intelligence
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-display font-bold mb-6 leading-tight"
          style={{
            fontSize: 'clamp(2.4rem, 6vw, 4.5rem)',
            color: '#f0f2f5',
            letterSpacing: '-0.03em',
            maxWidth: '800px',
            animation: 'fadeUp 0.7s ease 0.1s both',
          }}
        >
          Your Personal{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #00e676, #00bcd4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            AI Trading Coach
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="mb-10 leading-relaxed"
          style={{
            color: '#8b949e',
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            maxWidth: '520px',
            animation: 'fadeUp 0.7s ease 0.2s both',
          }}
        >
          Track trades, analyze patterns, detect behavioral mistakes, and get AI insights
          that actually make you a better trader.
        </p>

        {/* CTAs */}
        <div
          className="flex items-center gap-4 flex-wrap justify-center"
          style={{ animation: 'fadeUp 0.7s ease 0.3s both' }}
        >
          <Link to="/register" className="btn-primary" style={{ fontSize: '15px', padding: '12px 28px' }}>
            Start for free
            <ArrowRight size={16} />
          </Link>
          <Link to="/login" className="btn-secondary" style={{ fontSize: '15px', padding: '12px 28px' }}>
            View demo
          </Link>
        </div>

        {/* Mock dashboard preview */}
        <div
          className="mt-20 w-full max-w-4xl mx-auto rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(255,255,255,0.06)',
            background: '#111418',
            boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,230,118,0.05)',
            animation: 'fadeUp 0.8s ease 0.4s both',
          }}
        >
          {/* Fake top bar */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: '#0d1014' }}
          >
            <div className="w-3 h-3 rounded-full" style={{ background: '#ff4757' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#ffa502' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#00e676' }} />
            <span style={{ color: '#4a5568', fontSize: '12px', marginLeft: '8px', fontFamily: 'JetBrains Mono' }}>
              envyloop.ai/dashboard
            </span>
          </div>

          {/* Fake dashboard content */}
          <div className="p-6 grid grid-cols-4 gap-3">
            {[
              { label: 'Total P&L', value: '+$4,820', color: '#00e676' },
              { label: 'Win Rate', value: '67.3%', color: '#f0f2f5' },
              { label: 'Total Trades', value: '142', color: '#f0f2f5' },
              { label: 'Avg RR', value: '1.8x', color: '#f0f2f5' },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="rounded-xl p-4"
                style={{ background: '#13171d', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <p style={{ color: '#4a5568', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                  {label}
                </p>
                <p className="font-display font-bold" style={{ color, fontSize: '20px', letterSpacing: '-0.02em' }}>
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Fake chart bar */}
          <div className="px-6 pb-6">
            <div
              className="rounded-xl p-4"
              style={{ background: '#13171d', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex items-center justify-between mb-4">
                <p style={{ color: '#4a5568', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Equity Curve
                </p>
                <div className="badge-green">+12.4%</div>
              </div>
              {/* Fake SVG chart */}
              <svg width="100%" height="80" viewBox="0 0 600 80" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00e676" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#00e676" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,65 C50,60 80,55 120,50 C160,45 180,48 220,40 C260,32 280,35 320,25 C360,15 380,20 420,12 C460,4 500,8 540,5 L600,3 L600,80 L0,80 Z"
                  fill="url(#heroGrad)"
                />
                <path
                  d="M0,65 C50,60 80,55 120,50 C160,45 180,48 220,40 C260,32 280,35 320,25 C360,15 380,20 420,12 C460,4 500,8 540,5 L600,3"
                  fill="none"
                  stroke="#00e676"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section
        className="py-12 px-6"
        style={{ borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
      >
        <div className="max-w-3xl mx-auto grid grid-cols-3 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <p
                className="font-display font-bold mb-1"
                style={{ fontSize: '2rem', color: '#00e676', letterSpacing: '-0.03em' }}
              >
                {value}
              </p>
              <p style={{ color: '#4a5568', fontSize: '13px' }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="label mb-3" style={{ color: '#4a5568' }}>What we do</p>
            <h2
              className="font-display font-bold"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f0f2f5', letterSpacing: '-0.02em' }}
            >
              Everything you need to trade smarter
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="card-hover p-6 flex gap-4"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: 'rgba(0,230,118,0.08)',
                    border: '1px solid rgba(0,230,118,0.12)',
                  }}
                >
                  <Icon size={18} color="#00e676" strokeWidth={1.5} />
                </div>
                <div>
                  <h3
                    className="font-display font-semibold mb-2"
                    style={{ color: '#f0f2f5', fontSize: '15px' }}
                  >
                    {title}
                  </h3>
                  <p style={{ color: '#4a5568', fontSize: '13px', lineHeight: '1.6' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-6">
        <div
          className="max-w-2xl mx-auto text-center rounded-2xl p-12"
          style={{
            background: 'linear-gradient(135deg, rgba(0,230,118,0.06) 0%, rgba(0,188,212,0.04) 100%)',
            border: '1px solid rgba(0,230,118,0.12)',
          }}
        >
          <TrendingUp size={32} color="#00e676" className="mx-auto mb-4" />
          <h2
            className="font-display font-bold mb-4"
            style={{ fontSize: '1.8rem', color: '#f0f2f5', letterSpacing: '-0.02em' }}
          >
            Ready to stop trading blind?
          </h2>
          <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '28px' }}>
            Join traders who use data and AI to improve every single session.
          </p>
          <Link to="/register" className="btn-primary" style={{ fontSize: '15px', padding: '12px 32px' }}>
            Create free account
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-8 px-6 text-center"
        style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #00e676, #00c853)' }}
          >
            <Triangle size={9} fill="#0a0c0f" color="#0a0c0f" strokeWidth={0} />
          </div>
          <span className="font-display font-semibold text-sm" style={{ color: '#f0f2f5' }}>
            Envyloop AI
          </span>
        </div>
        <p style={{ color: '#4a5568', fontSize: '12px' }}>
          © {new Date().getFullYear()} Envyloop AI. Built for traders who take performance seriously.
        </p>
      </footer>
    </div>
  )
}