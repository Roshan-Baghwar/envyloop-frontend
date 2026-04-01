import { useState, useEffect } from 'react'
import {
  Sparkles, RefreshCw, AlertTriangle,
  TrendingDown, Clock, BarChart2,
  Layers, Timer, Zap, ShieldAlert,
  ChevronDown, ChevronUp, Brain,
} from 'lucide-react'
import { tradeService } from '../../services/tradeService'

// ── Insight type config ───────────────────────────────────────
const INSIGHT_CONFIG = {
  overtrading: {
    icon: Zap,
    color: '#f59e0b',
  },
  revenge_trading: {
    icon: AlertTriangle,
    color: '#ff4757',
  },
  poor_risk_reward: {
    icon: BarChart2,
    color: '#ff4757',
  },
  inconsistent_sizing: {
    icon: Layers,
    color: '#f59e0b',
  },
  time_of_day: {
    icon: Clock,
    color: '#f59e0b',
  },
  losing_streak: {
    icon: TrendingDown,
    color: '#ff4757',
  },
  strategy_underperforming: {
    icon: ShieldAlert,
    color: '#f59e0b',
  },
  holding_losers: {
    icon: Timer,
    color: '#ff4757',
  },
}

const SEVERITY_CONFIG = {
  high: { label: 'High', color: '#ff4757', bg: 'rgba(255,71,87,0.08)', border: 'rgba(255,71,87,0.2)' },
  medium: { label: 'Medium', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' },
  low: { label: 'Low', color: '#00e676', bg: 'rgba(0,230,118,0.08)', border: 'rgba(0,230,118,0.2)' },
}

// ── Trader score ring ─────────────────────────────────────────
function ScoreRing({ score }) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const progress = score / 100
  const offset = circumference - progress * circumference

  const scoreColor = score >= 80
    ? '#00e676'
    : score >= 60
      ? '#f59e0b'
      : score >= 40
        ? '#ff8c00'
        : '#ff4757'

  const scoreLabel = score >= 80
    ? 'Excellent'
    : score >= 60
      ? 'Good'
      : score >= 40
        ? 'Needs Work'
        : 'Critical'

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
        {/* Background ring */}
        <svg width="140" height="140" className="absolute">
          <circle
            cx="70" cy="70" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="10"
          />
        </svg>

        {/* Progress ring */}
        <svg width="140" height="140" className="absolute" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="70" cy="70" r={radius}
            fill="none"
            stroke={scoreColor}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease', filter: `drop-shadow(0 0 6px ${scoreColor}50)` }}
          />
        </svg>

        {/* Score text */}
        <div className="flex flex-col items-center z-10">
          <span
            className="font-mono font-bold"
            style={{ fontSize: '2rem', color: scoreColor, lineHeight: 1, letterSpacing: '-0.02em' }}
          >
            {score}
          </span>
          <span style={{ color: '#8b949e', fontSize: '11px', marginTop: '2px' }}>/ 100</span>
        </div>
      </div>

      <div className="text-center">
        <p
          className="font-display font-semibold"
          style={{ color: scoreColor, fontSize: '15px' }}
        >
          {scoreLabel}
        </p>
        <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '2px' }}>
          Trader Discipline Score
        </p>
      </div>
    </div>
  )
}

// ── Single insight card ───────────────────────────────────────
function InsightCard({ insight, index }) {
  const [expanded, setExpanded] = useState(false)
  const config = INSIGHT_CONFIG[insight.type] || { icon: AlertTriangle, color: '#8b949e' }
  const severity = SEVERITY_CONFIG[insight.severity] || SEVERITY_CONFIG.medium
  const Icon = config.icon

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        background: '#13171d',
        border: `1px solid ${expanded ? severity.border : 'rgba(255,255,255,0.06)'}`,
        boxShadow: expanded ? `0 8px 32px rgba(0,0,0,0.4)` : 'none',
        opacity: 0,
        animation: `fadeUp 0.5s ease ${index * 80}ms forwards`,
      }}
    >
      {/* Card header — always visible */}
      <button
        onClick={() => setExpanded(p => !p)}
        className="w-full flex items-start gap-4 p-5 text-left transition-colors duration-200"
        style={{ cursor: 'pointer', background: 'transparent', border: 'none' }}
      >
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{
            background: `${config.color}12`,
            border: `1px solid ${config.color}25`,
          }}
        >
          <Icon size={17} strokeWidth={1.5} style={{ color: config.color }} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <h3
              className="font-display font-semibold"
              style={{ color: '#f0f2f5', fontSize: '14px' }}
            >
              {insight.title}
            </h3>
            <span
              className="px-2 py-0.5 rounded-md text-xs font-semibold flex-shrink-0"
              style={{
                background: severity.bg,
                color: severity.color,
                border: `1px solid ${severity.border}`,
              }}
            >
              {severity.label}
            </span>
          </div>
          <p
            style={{
              color: '#8b949e',
              fontSize: '13px',
              lineHeight: '1.5',
              display: '-webkit-box',
              WebkitLineClamp: expanded ? 'unset' : 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {insight.description}
          </p>
        </div>

        {/* Expand chevron */}
        <div className="flex-shrink-0 mt-1" style={{ color: '#8b949e' }}>
          {expanded
            ? <ChevronUp size={16} />
            : <ChevronDown size={16} />
          }
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.04)',
            padding: '16px 20px 20px 20px',
          }}
        >
          {/* Full description */}
          <p style={{ color: '#8b949e', fontSize: '13px', lineHeight: '1.6', marginBottom: '16px' }}>
            {insight.description}
          </p>

          {/* Recommendation */}
          <div
            className="rounded-xl p-4"
            style={{
              background: 'rgba(0,230,118,0.05)',
              border: '1px solid rgba(0,230,118,0.12)',
            }}
          >
            <p
              className="font-medium mb-1.5"
              style={{ color: '#00e676', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}
            >
              💡 Recommendation
            </p>
            <p style={{ color: '#f0f2f5', fontSize: '13px', lineHeight: '1.6' }}>
              {insight.recommendation}
            </p>
          </div>

          {/* Data points */}
          {insight.data && Object.keys(insight.data).length > 0 && (
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.entries(insight.data).map(([key, value]) => (
                <div
                  key={key}
                  className="rounded-xl px-3 py-2.5"
                  style={{
                    background: '#181c22',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <p style={{ color: '#8b949e', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
                    {key.replace(/_/g, ' ')}
                  </p>
                  <p
                    className="font-mono font-medium"
                    style={{ color: '#f0f2f5', fontSize: '13px' }}
                  >
                    {typeof value === 'number' ? value.toFixed(2) : String(value)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────
export default function AIInsights() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const loadInsights = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/insights/`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('envyloop_token')}`,
          },
        }
      )
      const result = await response.json()
      setData(result)
    } catch (err) {
      console.error('Insights load error:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { loadInsights() }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-7 h-7 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: '#00e676', borderTopColor: 'transparent' }}
          />
          <span style={{ color: '#8b949e', fontSize: '13px' }}>
            Analyzing your trades...
          </span>
        </div>
      </div>
    )
  }

  const insights = data?.insights || []
  const score = data?.score
  const summary = data?.summary || ''
  const analyzedTrades = data?.analyzed_trades || 0

  const highCount = insights.filter(i => i.severity === 'high').length
  const mediumCount = insights.filter(i => i.severity === 'medium').length

  return (
    <div className="space-y-5 w-full">

      {/* ── Header ── */}
      <div
        className="flex items-center justify-between"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 0ms forwards' }}
      >
        <div>
          <h1
            className="font-display font-medium"
            style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)', letterSpacing: '-0.02em' }}
          >
            <span style={{ color: '#f0f2f5' }}>AI </span>
            <span style={{ color: '#00e676' }}>Insights</span>
          </h1>
          <p style={{ color: '#8b949e', fontSize: '13px', marginTop: '3px' }}>
            Behavioral pattern analysis across {analyzedTrades} closed trades
          </p>
        </div>

        <button
          onClick={() => loadInsights(true)}
          disabled={refreshing}
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all duration-200"
          style={{
            background: '#13171d',
            border: '1px solid rgba(255,255,255,0.06)',
            color: '#8b949e',
            cursor: refreshing ? 'not-allowed' : 'pointer',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(0,230,118,0.2)'
            e.currentTarget.style.color = '#00e676'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
            e.currentTarget.style.color = '#8b949e'
          }}
        >
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
          <span style={{ fontSize: '12px' }}>Re-analyze</span>
        </button>
      </div>

      {/* ── Score + Summary ── */}
      <div
        className="card p-6"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 50ms forwards' }}
      >
        <div className="flex flex-col sm:flex-row items-center gap-8">

          {/* Score ring */}
          {score !== null && score !== undefined ? (
            <ScoreRing score={score} />
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-32 h-32 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <Brain size={32} color="#8b949e" strokeWidth={1.5} />
              </div>
              <p style={{ color: '#8b949e', fontSize: '12px' }}>No score yet</p>
            </div>
          )}

          {/* Summary + stats */}
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={14} color="#00e676" />
                <span
                  className="font-display font-semibold"
                  style={{ color: '#f0f2f5', fontSize: '14px' }}
                >
                  Analysis Summary
                </span>
              </div>
              <p style={{ color: '#8b949e', fontSize: '13px', lineHeight: '1.7' }}>
                {summary}
              </p>
            </div>

            {/* Insight counts */}
            <div className="flex items-center gap-3 flex-wrap">
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{
                  background: 'rgba(255,71,87,0.08)',
                  border: '1px solid rgba(255,71,87,0.2)',
                }}
              >
                <AlertTriangle size={13} color="#ff4757" />
                <span style={{ color: '#ff4757', fontSize: '12px', fontWeight: 600 }}>
                  {highCount} High
                </span>
              </div>
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{
                  background: 'rgba(245,158,11,0.08)',
                  border: '1px solid rgba(245,158,11,0.2)',
                }}
              >
                <AlertTriangle size={13} color="#f59e0b" />
                <span style={{ color: '#f59e0b', fontSize: '12px', fontWeight: 600 }}>
                  {mediumCount} Medium
                </span>
              </div>
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{
                  background: 'rgba(0,230,118,0.08)',
                  border: '1px solid rgba(0,230,118,0.12)',
                }}
              >
                <Sparkles size={13} color="#00e676" />
                <span style={{ color: '#00e676', fontSize: '12px', fontWeight: 600 }}>
                  {insights.length} Total Insights
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── No insights state ── */}
      {insights.length === 0 && (
        <div
          className="card flex flex-col items-center justify-center py-16 gap-4"
          style={{ opacity: 0, animation: 'fadeUp 0.5s ease 100ms forwards' }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: 'rgba(0,230,118,0.06)',
              border: '1px solid rgba(0,230,118,0.1)',
            }}
          >
            <Sparkles size={24} color="#00e676" strokeWidth={1.5} />
          </div>
          <div className="text-center">
            <p style={{ color: '#f0f2f5', fontSize: '14px', fontWeight: 500 }}>
              No issues detected
            </p>
            <p style={{ color: '#8b949e', fontSize: '13px', marginTop: '4px' }}>
              Keep trading — more data means better insights
            </p>
          </div>
        </div>
      )}

      {/* ── Insights list ── */}
      {insights.length > 0 && (
        <div className="space-y-3">
          <div style={{ opacity: 0, animation: 'fadeUp 0.5s ease 100ms forwards' }}>
            <p className="label mb-3">
              {insights.length} pattern{insights.length !== 1 ? 's' : ''} detected — click to expand
            </p>
          </div>
          {insights.map((insight, index) => (
            <InsightCard key={insight.type} insight={insight} index={index} />
          ))}
        </div>
      )}

      {/* ── Disclaimer ── */}
      <div
        className="rounded-2xl px-5 py-4"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.04)',
          opacity: 0,
          animation: 'fadeUp 0.5s ease 400ms forwards',
        }}
      >
        <p style={{ color: '#8b949e', fontSize: '12px', lineHeight: '1.6' }}>
          <span style={{ color: '#f0f2f5', fontWeight: 500 }}>Note: </span>
          These insights are generated by rule-based pattern detection across your trade history.
          They are meant to highlight behavioral tendencies — not financial advice.
          Always use your own judgment when making trading decisions.
        </p>
      </div>

    </div>
  )
}