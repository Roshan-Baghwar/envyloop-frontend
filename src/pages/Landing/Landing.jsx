import { Link } from 'react-router-dom';
import {
  TrendingUp,
  BarChart2,
  Sparkles,
  ArrowRight,
  Triangle,
  ShieldCheck,
  Brain,
  Activity,
  CheckCircle,
  Zap,
  Target,
  BookOpen,
} from 'lucide-react';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Analytics', href: '#analytics' },
];

const features = [
  {
    icon: Activity,
    title: 'Trade Tracking',
    desc: 'Log every Binance Futures trade automatically. No manual journaling. Full history at a glance.',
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
];

const stats = [
  { value: '8', label: 'Behavioral patterns detected' },
  { value: '100', label: 'Trader score out of' },
  { value: '0', label: 'Manual logging needed' },
];

const howItWorks = [
  {
    step: '01',
    title: 'Connect Binance',
    desc: 'Link your Binance Futures account with a read-only API key. Your credentials are encrypted and never shared.',
    icon: Zap,
  },
  {
    step: '02',
    title: 'Sync Your Trades',
    desc: 'We pull your complete Futures trade history automatically. Manual logging is optional for other assets.',
    icon: BookOpen,
  },
  {
    step: '03',
    title: 'Get AI Insights',
    desc: 'Our engine analyzes your patterns, scores your discipline, and tells you exactly what\'s costing you money.',
    icon: Target,
  },
];

const included = [
  'Binance Futures auto-sync',
  'Full analytics dashboard',
  'AI behavioral pattern detection',
  'Trader discipline score',
  'Strategy & timeframe breakdown',
  'Equity curve tracking',
  'Risk/reward analysis',
  'Encrypted API key storage',
];

export default function Landing() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0c0f' }}>

      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-16"
        style={{
          background: 'rgba(10,12,15,0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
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
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm transition-colors duration-200"
              style={{ color: '#8b949e' }}
              onMouseEnter={(e) => (e.target.style.color = '#f0f2f5')}
              onMouseLeave={(e) => (e.target.style.color = '#8b949e')}
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium transition-colors duration-200"
            style={{ color: '#8b949e' }}
            onMouseEnter={(e) => (e.target.style.color = '#f0f2f5')}
            onMouseLeave={(e) => (e.target.style.color = '#8b949e')}
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="btn-primary"
            style={{ fontSize: '13px', padding: '8px 20px' }}
          >
            Get Started
            <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-44 pb-24 px-6 overflow-hidden">
        {/* Atmospheric glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: '800px',
            height: '500px',
            background: 'radial-gradient(ellipse at 50% 0%, rgba(0,230,118,0.07) 0%, transparent 65%)',
          }}
        />

        {/* Grid lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at 50% 0%, black 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 0%, transparent 70%)',
          }}
        />

        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
          style={{
            background: 'rgba(0,230,118,0.07)',
            border: '1px solid rgba(0,230,118,0.2)',
            animation: 'fadeIn 0.6s ease forwards',
          }}
        >
          <Sparkles size={12} color="#00e676" />
          <span style={{ color: '#00e676', fontSize: '12px', fontWeight: 500, letterSpacing: '0.02em' }}>
            AI-Powered Trading Intelligence
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-display font-bold mb-6 leading-tight"
          style={{
            fontSize: 'clamp(2.6rem, 6vw, 4.8rem)',
            color: '#f0f2f5',
            letterSpacing: '-0.03em',
            maxWidth: '820px',
            animation: 'fadeUp 0.7s ease 0.1s both',
          }}
        >
          Stop trading blind.{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #00e676 0%, #00bcd4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Start trading smart.
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="mb-10 leading-relaxed"
          style={{
            color: '#8b949e',
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            maxWidth: '540px',
            animation: 'fadeUp 0.7s ease 0.2s both',
          }}
        >
          Envyloop AI connects to your Binance Futures account, analyzes every trade,
          and tells you exactly what behavioral patterns are costing you money.
        </p>

        {/* CTAs */}
        <div
          className="flex items-center gap-4 flex-wrap justify-center mb-5"
          style={{ animation: 'fadeUp 0.7s ease 0.3s both' }}
        >
          <Link
            to="/register"
            className="btn-primary"
            style={{ fontSize: '15px', padding: '13px 30px' }}
          >
            Start for free
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/login"
            className="btn-secondary"
            style={{ fontSize: '15px', padding: '13px 30px' }}
          >
            Sign in
          </Link>
        </div>

        {/* Trust line */}
        <p
          style={{
            color: '#8b949e',
            fontSize: '12px',
            animation: 'fadeUp 0.7s ease 0.35s both',
          }}
        >
          No credit card required · Free forever · Binance Futures only
        </p>

        {/* Mock dashboard preview */}
        <div
          className="mt-16 w-full max-w-4xl mx-auto rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(255,255,255,0.07)',
            background: '#111418',
            boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,230,118,0.04)',
            animation: 'fadeUp 0.8s ease 0.4s both',
          }}
        >
          {/* Browser bar */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: '#0d1014' }}
          >
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff4757' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ffa502' }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#00e676' }} />
            </div>
            <div
              className="flex items-center gap-2 mx-auto px-3 py-1 rounded-md"
              style={{ background: '#13171d', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="w-2 h-2 rounded-full" style={{ background: '#00e676' }} />
              <span style={{ color: '#8b949e', fontSize: '11px', fontFamily: 'JetBrains Mono' }}>
                envyloop.ai/dashboard
              </span>
            </div>
          </div>

          {/* Fake dashboard */}
          <div className="p-5">
            {/* Stat cards */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[
                { label: 'Total P&L', value: '+$4,820', color: '#00e676' },
                { label: 'Win Rate', value: '67.3%', color: '#f0f2f5' },
                { label: 'Profit Factor', value: '2.4x', color: '#f0f2f5' },
                { label: 'Max Drawdown', value: '$340', color: '#f59e0b' },
              ].map(({ label, value, color }) => (
                <div
                  key={label}
                  className="rounded-xl p-4"
                  style={{ background: '#13171d', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <p
                    style={{
                      color: '#8b949e',
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginBottom: '8px',
                    }}
                  >
                    {label}
                  </p>
                  <p className="font-mono font-medium" style={{ color, fontSize: '18px', letterSpacing: '-0.02em' }}>
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart + right panel */}
            <div className="grid grid-cols-3 gap-3">
              {/* Chart */}
              <div
                className="col-span-2 rounded-xl p-4"
                style={{ background: '#13171d', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <p
                    style={{
                      color: '#8b949e',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    Equity Curve
                  </p>
                  <div className="badge-green">+12.4%</div>
                </div>
                <svg width="100%" height="80" viewBox="0 0 500 80" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00e676" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#00e676" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,65 C40,60 70,55 110,48 C150,41 170,45 210,36 C250,27 270,30 310,20 C350,10 380,14 420,7 L500,2 L500,80 L0,80 Z"
                    fill="url(#heroGrad)"
                  />
                  <path
                    d="M0,65 C40,60 70,55 110,48 C150,41 170,45 210,36 C250,27 270,30 310,20 C350,10 380,14 420,7 L500,2"
                    fill="none"
                    stroke="#00e676"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Quick stats */}
              <div
                className="rounded-xl p-4"
                style={{ background: '#13171d', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <p
                  style={{
                    color: '#8b949e',
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: '12px',
                  }}
                >
                  Quick Stats
                </p>
                {[
                  { label: 'Best Trade', value: '+$312', color: '#00e676' },
                  { label: 'Worst Trade', value: '-$98', color: '#ff4757' },
                  { label: 'Avg R:R', value: '1.8:1', color: '#f0f2f5' },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-2"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <span style={{ color: '#8b949e', fontSize: '10px' }}>{label}</span>
                    <span className="font-mono" style={{ color, fontSize: '11px', fontWeight: 500 }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section
        className="py-14 px-6"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          background: 'rgba(255,255,255,0.01)',
        }}
      >
        <div className="max-w-3xl mx-auto grid grid-cols-3 gap-0">
          {stats.map(({ value, label }, i) => (
            <div
              key={label}
              className="text-center px-8"
              style={{
                borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}
            >
              <p
                className="font-display font-bold mb-1"
                style={{ fontSize: '2.4rem', color: '#00e676', letterSpacing: '-0.03em' }}
              >
                {value}
              </p>
              <p style={{ color: '#8b949e', fontSize: '13px' }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="label mb-3">What we do</p>
            <h2
              className="font-display font-bold"
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#f0f2f5',
                letterSpacing: '-0.02em',
                maxWidth: '560px',
                margin: '0 auto',
              }}
            >
              Everything a serious trader needs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="card-hover p-6 flex gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: 'rgba(0,230,118,0.08)',
                    border: '1px solid rgba(0,230,118,0.15)',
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
                  <p style={{ color: '#8b949e', fontSize: '13px', lineHeight: '1.7' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section
        id="how-it-works"
        className="py-28 px-6"
        style={{
          background: 'rgba(255,255,255,0.01)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="label mb-3">Simple setup</p>
            <h2
              className="font-display font-bold"
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#f0f2f5',
                letterSpacing: '-0.02em',
              }}
            >
              Up and running in 3 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks.map(({ step, title, desc, icon: Icon }) => (
              <div key={step} className="relative">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'rgba(0,230,118,0.08)',
                        border: '1px solid rgba(0,230,118,0.2)',
                      }}
                    >
                      <Icon size={20} color="#00e676" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="pt-1">
                    <span
                      className="font-mono font-medium"
                      style={{ color: '#00e676', fontSize: '11px', letterSpacing: '0.08em' }}
                    >
                      STEP {step}
                    </span>
                    <h3
                      className="font-display font-semibold mt-1 mb-2"
                      style={{ color: '#f0f2f5', fontSize: '16px' }}
                    >
                      {title}
                    </h3>
                    <p style={{ color: '#8b949e', fontSize: '13px', lineHeight: '1.7' }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's included ── */}
      <section id="analytics" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — text */}
            <div>
              <p className="label mb-3">Everything included</p>
              <h2
                className="font-display font-bold mb-6"
                style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                  color: '#f0f2f5',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                }}
              >
                One tool. <span style={{ color: '#00e676' }}>Everything</span> you need.
              </h2>
              <p
                style={{
                  color: '#8b949e',
                  fontSize: '14px',
                  lineHeight: '1.8',
                  marginBottom: '32px',
                }}
              >
                No paywalled features. No upsells. Everything in Envyloop AI is available from day one — for free.
              </p>

              <div className="grid grid-cols-1 gap-2.5">
                {included.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={15} color="#00e676" strokeWidth={2} />
                    <span style={{ color: '#f0f2f5', fontSize: '14px' }}>{item}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/register"
                className="btn-primary mt-10 inline-flex"
                style={{ fontSize: '14px', padding: '12px 28px' }}
              >
                Get started free
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Right — AI insights preview card */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                border: '1px solid rgba(255,255,255,0.07)',
                background: '#111418',
                boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
              }}
            >
              {/* Card header */}
              <div
                className="flex items-center gap-3 px-5 py-4"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)' }}
                >
                  <Sparkles size={13} color="#00e676" />
                </div>
                <span className="font-display font-semibold" style={{ color: '#f0f2f5', fontSize: '13px' }}>
                  AI Insights
                </span>
                <div className="badge-green ml-auto">3 patterns found</div>
              </div>

              {/* Mock insights */}
              <div className="p-4 space-y-3">
                {[
                  {
                    title: 'Revenge Trading Detected',
                    desc: '5 trades placed within 10 mins of a loss. 80% resulted in further losses.',
                    severity: 'high',
                    color: '#ff4757',
                    bg: 'rgba(255,71,87,0.08)',
                    border: 'rgba(255,71,87,0.2)',
                  },
                  {
                    title: 'Poor Risk/Reward Ratio',
                    desc: 'Your avg win ($42) is smaller than your avg loss ($68). Not sustainable.',
                    severity: 'high',
                    color: '#ff4757',
                    bg: 'rgba(255,71,87,0.08)',
                    border: 'rgba(255,71,87,0.2)',
                  },
                  {
                    title: 'Inconsistent Position Sizing',
                    desc: 'Lot sizes vary 4.2x across trades — sign of emotional decision making.',
                    severity: 'medium',
                    color: '#f59e0b',
                    bg: 'rgba(245,158,11,0.08)',
                    border: 'rgba(245,158,11,0.2)',
                  },
                ].map(({ title, desc, color, bg, border, severity }) => (
                  <div
                    key={title}
                    className="rounded-xl p-4"
                    style={{ background: bg, border: `1px solid ${border}` }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="font-display font-semibold" style={{ color: '#f0f2f5', fontSize: '13px' }}>
                        {title}
                      </p>
                      <span
                        className="px-2 py-0.5 rounded-md"
                        style={{
                          background: bg,
                          color,
                          fontSize: '10px',
                          fontWeight: 600,
                          border: `1px solid ${border}`,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {severity}
                      </span>
                    </div>
                    <p style={{ color: '#8b949e', fontSize: '12px', lineHeight: '1.5' }}>{desc}</p>
                  </div>
                ))}

                {/* Score */}
                <div
                  className="rounded-xl p-4 flex items-center justify-between"
                  style={{ background: '#13171d', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div>
                    <p style={{ color: '#8b949e', fontSize: '11px', marginBottom: '2px' }}>
                      Trader Discipline Score
                    </p>
                    <p className="font-mono font-bold" style={{ color: '#f59e0b', fontSize: '1.4rem' }}>
                      62
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ color: '#8b949e', fontSize: '11px', marginBottom: '2px' }}>Status</p>
                    <p className="font-medium" style={{ color: '#f59e0b', fontSize: '13px' }}>
                      Needs Work
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-24 px-6"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          background: 'rgba(255,255,255,0.01)',
        }}
      >
        <div
          className="max-w-2xl mx-auto text-center rounded-2xl p-14"
          style={{
            background: 'linear-gradient(135deg, rgba(0,230,118,0.05) 0%, rgba(0,188,212,0.03) 100%)',
            border: '1px solid rgba(0,230,118,0.12)',
            boxShadow: '0 0 60px rgba(0,230,118,0.04)',
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{
              background: 'rgba(0,230,118,0.1)',
              border: '1px solid rgba(0,230,118,0.2)',
            }}
          >
            <TrendingUp size={24} color="#00e676" strokeWidth={1.5} />
          </div>
          <h2
            className="font-display font-bold mb-4"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#f0f2f5', letterSpacing: '-0.02em' }}
          >
            Ready to trade with an edge?
          </h2>
          <p
            style={{
              color: '#8b949e',
              fontSize: '14px',
              marginBottom: '32px',
              lineHeight: '1.7',
            }}
          >
            Join traders who use Envyloop AI to understand their patterns, fix their mistakes, and trade with real
            discipline.
          </p>
          <Link
            to="/register"
            className="btn-primary"
            style={{ fontSize: '15px', padding: '13px 36px' }}
          >
            Create free account
            <ArrowRight size={16} />
          </Link>
          <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '16px' }}>
            Free forever · No credit card required
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-12 px-8"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00e676, #00c853)' }}
            >
              <Triangle size={10} fill="#0a0c0f" color="#0a0c0f" strokeWidth={0} />
            </div>
            <span className="font-display font-semibold text-sm" style={{ color: '#f0f2f5' }}>
              Envyloop AI
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {[
              { label: 'Features', href: '#features' },
              { label: 'How it works', href: '#how-it-works' },
              { label: 'Login', href: '/login', isLink: true },
              { label: 'Register', href: '/register', isLink: true },
            ].map(({ label, href, isLink }) =>
              isLink ? (
                <Link
                  key={label}
                  to={href}
                  className="text-xs transition-colors"
                  style={{ color: '#8b949e' }}
                  onMouseEnter={(e) => (e.target.style.color = '#f0f2f5')}
                  onMouseLeave={(e) => (e.target.style.color = '#8b949e')}
                >
                  {label}
                </Link>
              ) : (
                <a
                  key={label}
                  href={href}
                  className="text-xs transition-colors"
                  style={{ color: '#8b949e' }}
                  onMouseEnter={(e) => (e.target.style.color = '#f0f2f5')}
                  onMouseLeave={(e) => (e.target.style.color = '#8b949e')}
                >
                  {label}
                </a>
              )
            )}
          </div>

          {/* Copyright */}
          <p style={{ color: '#8b949e', fontSize: '12px' }}>© {new Date().getFullYear()} Envyloop AI</p>
        </div>
      </footer>
    </div>
  );
}