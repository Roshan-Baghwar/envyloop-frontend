import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import {
  TrendingUp, TrendingDown, Target,
  BookOpen, Sparkles, ArrowUpRight,
  Activity, RefreshCw, BarChart2,
} from 'lucide-react'
import { tradeService } from '../../services/tradeService'
import { useAuth } from '../../context/AuthContext'
import {
  formatCurrency, formatPercent, formatShortDate, isPnlPositive
} from '../../utils/formatters'

// ── Custom chart tooltip ──────────────────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const value = payload[0].value
  const isPos = value >= 0

  return (
    <div
      className="px-3 py-2.5 rounded-xl text-xs"
      style={{
        background: '#1e242c',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
      }}
    >
      <p style={{ color: '#8b949e', marginBottom: '4px' }}>{label}</p>
      <p
        className="font-mono font-medium"
        style={{ color: isPos ? '#00e676' : '#ff4757' }}
      >
        {isPos ? '+' : ''}{formatCurrency(value)}
      </p>
    </div>
  )
}

// ── Stat card component ───────────────────────────────────────
function StatCard({ label, value, sub, icon: Icon, iconColor, valueColor, delay }) {
  return (
    <div
      className="card-hover p-5 flex flex-col gap-3"
      style={{
        opacity: 0,
        animation: `fadeUp 0.5s ease ${delay}ms forwards`,
      }}
    >
      <div className="flex items-start justify-between">
        <span className="label">{label}</span>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background: `${iconColor}15`,
            border: `1px solid ${iconColor}25`,
          }}
        >
          <Icon size={15} strokeWidth={1.5} style={{ color: iconColor }} />
        </div>
      </div>

      <div>
        <p
          className="font-mono font-medium"
          style={{
            fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
            color: valueColor || '#f0f2f5',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          {value}
        </p>
        {sub && (
          <p className="text-xs mt-1" style={{ color: '#8b949e' }}>{sub}</p>
        )}
      </div>
    </div>
  )
}

// ── Main dashboard ────────────────────────────────────────────
export default function Dashboard() {
  const { user } = useAuth()
  const [analytics, setAnalytics] = useState(null)
  const [equityCurve, setEquityCurve] = useState([])
  const [recentTrades, setRecentTrades] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const loadData = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)

    try {
      const [analyticsData, curveData, tradesData] = await Promise.all([
        tradeService.getAnalytics(),
        tradeService.getEquityCurve(),
        tradeService.getTrades({ limit: 6 }),
      ])

      setAnalytics(analyticsData)
      setEquityCurve(
        curveData.map(d => ({
          date: formatShortDate(d.date),
          equity: parseFloat(d.equity),
          daily: parseFloat(d.daily_pnl),
        }))
      )
      setRecentTrades(tradesData)
    } catch (err) {
      console.error('Dashboard load error:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const totalPnl = analytics?.total_pnl ?? 0
  const pnlPositive = totalPnl >= 0
  const winRate = analytics?.win_rate ?? 0
  const totalTrades = analytics?.total_trades ?? 0
  const winningTrades = analytics?.winning_trades ?? 0
  const losingTrades = analytics?.losing_trades ?? 0
  const profitFactor = analytics?.profit_factor ?? 0
  const maxDrawdown = analytics?.max_drawdown ?? 0

  const displayName = user?.email?.split('@')[0] || 'Trader'

  // ── Loading state ─────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-7 h-7 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: '#00e676', borderTopColor: 'transparent' }}
          />
          <span style={{ color: '#8b949e', fontSize: '13px' }}>
            Loading your data...
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5 max-w-[1200px]">

      {/* ── Header ── */}
      <div
        className="flex items-center justify-between"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 0ms forwards' }}
      >
        <div>
          <h1
            className="font-display font-medium"
            style={{
              fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)',
              letterSpacing: '-0.02em',
            }}
          >
            <span style={{ color: '#f0f2f5' }}>Welcome, </span>
            <span style={{ color: '#00e676' }}>{displayName}</span>
            <span> 👋</span>
          </h1>
          <p style={{ color: '#8b949e', fontSize: '13px', marginTop: '3px' }}>
            Here's your trading performance overview.
          </p>
        </div>

        {/* Refresh button */}
        <button
          onClick={() => loadData(true)}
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
          <RefreshCw
            size={14}
            className={refreshing ? 'animate-spin' : ''}
          />
          <span style={{ fontSize: '12px' }}>Refresh</span>
        </button>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total P&L"
          value={formatCurrency(totalPnl)}
          sub={pnlPositive ? 'Overall Profit' : 'Overall Loss'}
          icon={pnlPositive ? TrendingUp : TrendingDown}
          iconColor={pnlPositive ? '#00e676' : '#ff4757'}
          valueColor={pnlPositive ? '#00e676' : '#ff4757'}
          delay={50}
        />
        <StatCard
          label="Win Rate"
          value={formatPercent(winRate)}
          sub={`${winningTrades} Win · ${losingTrades} Loss`}
          icon={Target}
          iconColor={winRate >= 50 ? '#00e676' : '#ff4757'}
          delay={100}
        />
        <StatCard
          label="Profit Factor"
          value={profitFactor > 0 ? `${profitFactor}x` : '—'}
          sub="Gross Profit / Gross Loss"
          icon={BarChart2Icon}
          iconColor="#00e676"
          delay={150}
        />
        <StatCard
          label="Max Drawdown"
          value={maxDrawdown > 0 ? formatCurrency(maxDrawdown) : '—'}
          sub={`${totalTrades} Total Trades`}
          icon={Activity}
          iconColor="#00e676"
          valueColor={maxDrawdown > 0 ? '#f59e0b' : '#f0f2f5'}
          delay={200}
        />
      </div>

      {/* ── Equity curve ── */}
      <div
        className="card p-6"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 250ms forwards' }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="label mb-1">Performance</p>
            <h2
              className="font-display font-semibold"
              style={{ color: '#f0f2f5', fontSize: '15px' }}
            >
              Equity Curve
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {equityCurve.length > 0 && (
              <div className={pnlPositive ? 'badge-green' : 'badge-red'}>
                {pnlPositive
                  ? <TrendingUp size={10} />
                  : <TrendingDown size={10} />
                }
                {formatCurrency(totalPnl)}
              </div>
            )}
          </div>
        </div>

        {equityCurve.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center h-56 gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(0,230,118,0.08)', border: '1px solid rgba(0,230,118,0.12)' }}
            >
              <Activity size={22} color="#00e676" strokeWidth={1.5} />
            </div>
            <p style={{ color: '#8b949e', fontSize: '14px' }}>
              No trade data yet
            </p>
            <Link
              to="/dashboard/trades"
              className="btn-primary"
              style={{ fontSize: '12px', padding: '8px 18px' }}
            >
              Log your first trade
            </Link>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart
              data={equityCurve}
              margin={{ top: 5, right: 5, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="equityGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={pnlPositive ? '#00e676' : '#ff4757'}
                    stopOpacity={0.12}
                  />
                  <stop
                    offset="100%"
                    stopColor={pnlPositive ? '#00e676' : '#ff4757'}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke="rgba(255,255,255,0.03)"
                strokeDasharray="0"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: '#8b949e', fontSize: 11, fontFamily: 'DM Sans' }}
                axisLine={false}
                tickLine={false}
                dy={8}
              />
              <YAxis
                tick={{ fill: '#8b949e', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) =>
                  `$${Math.abs(v) >= 1000
                    ? (v / 1000).toFixed(1) + 'k'
                    : v}`
                }
                width={55}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{
                  stroke: 'rgba(255,255,255,0.06)',
                  strokeWidth: 1,
                }}
              />
              <Area
                type="monotone"
                dataKey="equity"
                stroke={pnlPositive ? '#00e676' : '#ff4757'}
                strokeWidth={2}
                fill="url(#equityGrad)"
                dot={false}
                activeDot={{
                  r: 4,
                  fill: pnlPositive ? '#00e676' : '#ff4757',
                  strokeWidth: 0,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ── Recent trades ── */}
      <div
        className="card"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 300ms forwards' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
        >
          <div>
            <p className="label mb-1">Activity</p>
            <h2
              className="font-display font-semibold"
              style={{ color: '#f0f2f5', fontSize: '15px' }}
            >
              Recent Trades
            </h2>
          </div>
          <Link
            to="/dashboard/trades"
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200"
            style={{
              color: '#8b949e',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = '#00e676'
              e.currentTarget.style.borderColor = 'rgba(0,230,118,0.2)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = '#8b949e'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
            }}
          >
            View all <ArrowUpRight size={12} />
          </Link>
        </div>

        {recentTrades.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <p style={{ color: '#8b949e', fontSize: '13px' }}>
              No trades yet.{' '}
              <Link
                to="/dashboard/trades"
                style={{ color: '#00e676' }}
              >
                Add your first trade
              </Link>
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Type</th>
                  <th>Entry</th>
                  <th>Exit</th>
                  <th>P&L</th>
                  <th>Strategy</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTrades.map((trade) => {
                  const pos = isPnlPositive(trade.pnl)
                  return (
                    <tr key={trade.id}>
                      <td>
                        <span
                          className="font-mono font-medium"
                          style={{ color: '#f0f2f5', fontSize: '12px' }}
                        >
                          {trade.symbol}
                        </span>
                      </td>
                      <td>
                        <span className={trade.trade_type === 'BUY'
                          ? 'badge-green'
                          : 'badge-red'
                        }>
                          {trade.trade_type}
                        </span>
                      </td>
                      <td>
                        <span className="font-mono" style={{ fontSize: '12px' }}>
                          ${trade.entry_price?.toFixed(2)}
                        </span>
                      </td>
                      <td>
                        <span className="font-mono" style={{ fontSize: '12px' }}>
                          {trade.exit_price
                            ? `$${trade.exit_price.toFixed(2)}`
                            : '—'
                          }
                        </span>
                      </td>
                      <td>
                        <span
                          className="font-mono font-medium"
                          style={{
                            fontSize: '12px',
                            color: trade.pnl === null
                              ? '#8b949e'
                              : pos ? '#00e676' : '#ff4757',
                          }}
                        >
                          {trade.pnl !== null
                            ? `${pos ? '+' : ''}$${parseFloat(trade.pnl).toFixed(2)}`
                            : '—'
                          }
                        </span>
                      </td>
                      <td>
                        {trade.strategy
                          ? <span className="badge-neutral">{trade.strategy}</span>
                          : <span style={{ color: '#8b949e' }}>—</span>
                        }
                      </td>
                      <td>
                        <span className={trade.is_open ? 'badge-green' : 'badge-neutral'}>
                          {trade.is_open ? 'Open' : 'Closed'}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  )
}

// Inline icon to avoid import confusion
function BarChart2Icon({ size, strokeWidth, style }) {
  return <BarChart2 size={size} strokeWidth={strokeWidth} style={style} />
}