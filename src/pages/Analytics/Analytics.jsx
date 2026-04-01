import { useState, useEffect } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend,
  AreaChart, Area,
} from 'recharts'
import {
  TrendingUp, TrendingDown, Target, Activity,
  BarChart2, PieChart as PieIcon, Calendar,
  Award, AlertTriangle, RefreshCw,
} from 'lucide-react'
import { tradeService } from '../../services/tradeService'
import { formatCurrency, formatPercent, formatShortDate } from '../../utils/formatters'

// ── Shared tooltip ────────────────────────────────────────────
function ChartTooltip({ active, payload, label, prefix = '$', suffix = '' }) {
  if (!active || !payload?.length) return null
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
      {payload.map((p, i) => (
        <p
          key={i}
          className="font-mono font-medium"
          style={{ color: p.color || '#00e676' }}
        >
          {prefix}{typeof p.value === 'number' ? p.value.toFixed(2) : p.value}{suffix}
        </p>
      ))}
    </div>
  )
}

// ── Section header ────────────────────────────────────────────
function SectionHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 mb-5">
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
          style={{ color: '#f0f2f5', fontSize: '15px' }}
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
  )
}

// ── Metric row item ───────────────────────────────────────────
function MetricRow({ label, value, valueColor = '#f0f2f5', mono = false }) {
  return (
    <div
      className="flex items-center justify-between py-3"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
    >
      <span style={{ color: '#8b949e', fontSize: '13px' }}>{label}</span>
      <span
        className={mono ? 'font-mono font-medium' : 'font-medium'}
        style={{ color: valueColor, fontSize: '13px' }}
      >
        {value}
      </span>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────
export default function Analytics() {
  const [summary, setSummary] = useState(null)
  const [dailyPnl, setDailyPnl] = useState([])
  const [strategyData, setStrategyData] = useState({})
  const [timeframeData, setTimeframeData] = useState({})
  const [equityCurve, setEquityCurve] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const loadData = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)

    try {
      const [s, daily, strategy, timeframe, equity] = await Promise.all([
        tradeService.getAnalytics(),
        tradeService.getDailyPnl(),
        tradeService.getStrategyAnalytics(),
        tradeService.getTimeframeAnalytics(),
        tradeService.getEquityCurve(),
      ])

      setSummary(s)
      setDailyPnl(daily.map(d => ({
        date: formatShortDate(d.date),
        pnl: parseFloat(d.pnl),
        trades: d.trade_count,
      })))
      setStrategyData(strategy)
      setTimeframeData(timeframe)
      setEquityCurve(equity.map(d => ({
        date: formatShortDate(d.date),
        equity: parseFloat(d.equity),
      })))
    } catch (err) {
      console.error('Analytics load error:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => { loadData() }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-7 h-7 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: '#00e676', borderTopColor: 'transparent' }}
          />
          <span style={{ color: '#8b949e', fontSize: '13px' }}>
            Loading analytics...
          </span>
        </div>
      </div>
    )
  }

  // Strategy chart data
  const strategyChartData = Object.entries(strategyData).map(([name, data]) => ({
    name,
    pnl: data.total_pnl,
    winRate: data.win_rate,
    trades: data.total_trades,
  }))

  // Timeframe pie data
  const timeframeChartData = Object.entries(timeframeData).map(([name, data]) => ({
    name,
    value: data.total_trades,
    pnl: data.total_pnl,
    winRate: data.win_rate,
  }))

  const PIE_COLORS = ['#00e676', '#00bcd4', '#f59e0b', '#8b5cf6', '#ff4757', '#8b949e']

  const pnlPositive = (summary?.total_pnl || 0) >= 0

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
            <span style={{ color: '#f0f2f5' }}>Performance </span>
            <span style={{ color: '#00e676' }}>Analytics</span>
          </h1>
          <p style={{ color: '#8b949e', fontSize: '13px', marginTop: '3px' }}>
            Deep dive into your trading statistics
          </p>
        </div>

        <button
          onClick={() => loadData(true)}
          disabled={refreshing}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
          style={{
            background: '#13171d',
            border: '1px solid rgba(255,255,255,0.06)',
            color: '#8b949e',
            cursor: refreshing ? 'not-allowed' : 'pointer',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#f0f2f5'}
          onMouseLeave={e => e.currentTarget.style.color = '#8b949e'}
        >
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* ── Key metrics grid ── */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 50ms forwards' }}
      >
        {[
          {
            label: 'Total P&L',
            value: formatCurrency(summary?.total_pnl || 0),
            color: pnlPositive ? '#00e676' : '#ff4757',
            icon: pnlPositive ? TrendingUp : TrendingDown,
          },
          {
            label: 'Win Rate',
            value: formatPercent(summary?.win_rate || 0),
            color: (summary?.win_rate || 0) >= 50 ? '#00e676' : '#ff4757',
            icon: Target,
          },
          {
            label: 'Profit Factor',
            value: summary?.profit_factor > 0 ? `${summary.profit_factor}x` : '—',
            color: (summary?.profit_factor || 0) >= 1 ? '#00e676' : '#ff4757',
            icon: Award,
          },
          {
            label: 'Max Drawdown',
            value: summary?.max_drawdown > 0
              ? formatCurrency(summary.max_drawdown)
              : '—',
            color: '#f59e0b',
            icon: AlertTriangle,
          },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="card-hover p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="label">{label}</span>
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon size={13} strokeWidth={1.5} style={{ color }} />
              </div>
            </div>
            <span
              className="font-mono font-medium"
              style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                color,
                letterSpacing: '-0.02em',
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* ── Two column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Left — Detailed metrics */}
        <div
          className="card p-6"
          style={{ opacity: 0, animation: 'fadeUp 0.5s ease 100ms forwards' }}
        >
          <SectionHeader
            icon={BarChart2}
            title="Trade Statistics"
            subtitle="Detailed breakdown of your performance"
          />
          <div>
            <MetricRow
              label="Total Trades"
              value={summary?.total_trades || 0}
              mono
            />
            <MetricRow
              label="Closed Trades"
              value={summary?.closed_trades || 0}
              mono
            />
            <MetricRow
              label="Open Trades"
              value={summary?.open_trades || 0}
              valueColor="#f59e0b"
              mono
            />
            <MetricRow
              label="Winning Trades"
              value={summary?.winning_trades || 0}
              valueColor="#00e676"
              mono
            />
            <MetricRow
              label="Losing Trades"
              value={summary?.losing_trades || 0}
              valueColor="#ff4757"
              mono
            />
            <MetricRow
              label="Average Win"
              value={formatCurrency(summary?.average_win || 0)}
              valueColor="#00e676"
              mono
            />
            <MetricRow
              label="Average Loss"
              value={formatCurrency(summary?.average_loss || 0)}
              valueColor="#ff4757"
              mono
            />
            <MetricRow
              label="Average R:R"
              value={summary?.average_rr > 0 ? `${summary.average_rr}:1` : '—'}
              valueColor="#00e676"
              mono
            />
            <MetricRow
              label="Best Trade"
              value={formatCurrency(summary?.best_trade || 0)}
              valueColor="#00e676"
              mono
            />
            <MetricRow
              label="Worst Trade"
              value={formatCurrency(summary?.worst_trade || 0)}
              valueColor="#ff4757"
              mono
            />
            <MetricRow
              label="Total Commission"
              value={formatCurrency(summary?.total_commission || 0)}
              valueColor="#f59e0b"
              mono
            />
          </div>
        </div>

        {/* Right — Equity curve */}
        <div
          className="card p-6"
          style={{ opacity: 0, animation: 'fadeUp 0.5s ease 150ms forwards' }}
        >
          <SectionHeader
            icon={TrendingUp}
            title="Equity Curve"
            subtitle="Cumulative P&L over time"
          />
          {equityCurve.length === 0 ? (
            <div className="flex items-center justify-center h-48">
              <p style={{ color: '#8b949e', fontSize: '13px' }}>No data yet</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={equityCurve} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="analyticsEquity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={pnlPositive ? '#00e676' : '#ff4757'} stopOpacity={0.12} />
                    <stop offset="100%" stopColor={pnlPositive ? '#00e676' : '#ff4757'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: '#8b949e', fontSize: 10, fontFamily: 'DM Sans' }}
                  axisLine={false}
                  tickLine={false}
                  dy={8}
                />
                <YAxis
                  tick={{ fill: '#8b949e', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={v => `$${v}`}
                  width={50}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.06)', strokeWidth: 1 }} />
                <Area
                  type="monotone"
                  dataKey="equity"
                  stroke={pnlPositive ? '#00e676' : '#ff4757'}
                  strokeWidth={2}
                  fill="url(#analyticsEquity)"
                  dot={false}
                  activeDot={{ r: 4, fill: pnlPositive ? '#00e676' : '#ff4757', strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* ── Daily P&L bar chart ── */}
      <div
        className="card p-6"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 200ms forwards' }}
      >
        <SectionHeader
          icon={Calendar}
          title="Daily P&L"
          subtitle="Profit and loss by trading day"
        />
        {dailyPnl.length === 0 ? (
          <div className="flex items-center justify-center h-48">
            <p style={{ color: '#8b949e', fontSize: '13px' }}>No data yet</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyPnl} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: '#8b949e', fontSize: 10, fontFamily: 'DM Sans' }}
                axisLine={false}
                tickLine={false}
                dy={8}
              />
              <YAxis
                tick={{ fill: '#8b949e', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={v => `$${v}`}
                width={50}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              />
              <Bar dataKey="pnl" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {dailyPnl.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.pnl >= 0 ? '#00e676' : '#ff4757'}
                    fillOpacity={0.8}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ── Strategy + Timeframe row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Strategy breakdown */}
        <div
          className="card p-6"
          style={{ opacity: 0, animation: 'fadeUp 0.5s ease 250ms forwards' }}
        >
          <SectionHeader
            icon={BarChart2}
            title="Strategy Breakdown"
            subtitle="Performance by trading strategy"
          />
          {strategyChartData.length === 0 ? (
            <div className="flex items-center justify-center h-48">
              <p style={{ color: '#8b949e', fontSize: '13px' }}>No strategy data yet</p>
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart
                  data={strategyChartData}
                  margin={{ top: 5, right: 5, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#8b949e', fontSize: 10, fontFamily: 'DM Sans' }}
                    axisLine={false}
                    tickLine={false}
                    dy={8}
                  />
                  <YAxis
                    tick={{ fill: '#8b949e', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={v => `$${v}`}
                    width={50}
                  />
                  <Tooltip
                    content={<ChartTooltip />}
                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  />
                  <Bar dataKey="pnl" radius={[4, 4, 0, 0]} maxBarSize={40}>
                    {strategyChartData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={entry.pnl >= 0 ? '#00e676' : '#ff4757'}
                        fillOpacity={0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>

              {/* Strategy table */}
              <div className="mt-4 space-y-0">
                {strategyChartData.map(({ name, pnl, winRate, trades }) => (
                  <div
                    key={name}
                    className="flex items-center justify-between py-2.5"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="badge-neutral">{name}</span>
                      <span style={{ color: '#8b949e', fontSize: '11px' }}>
                        {trades} trades
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span style={{ color: '#8b949e', fontSize: '11px' }}>
                        {winRate}% WR
                      </span>
                      <span
                        className="font-mono font-medium"
                        style={{
                          fontSize: '12px',
                          color: pnl >= 0 ? '#00e676' : '#ff4757',
                        }}
                      >
                        {pnl >= 0 ? '+' : ''}{formatCurrency(pnl)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Timeframe breakdown */}
        <div
          className="card p-6"
          style={{ opacity: 0, animation: 'fadeUp 0.5s ease 300ms forwards' }}
        >
          <SectionHeader
            icon={PieIcon}
            title="Timeframe Breakdown"
            subtitle="Trade distribution by timeframe"
          />
          {timeframeChartData.length === 0 ? (
            <div className="flex items-center justify-center h-48">
              <p style={{ color: '#8b949e', fontSize: '13px' }}>No timeframe data yet</p>
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={timeframeChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {timeframeChartData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                        fillOpacity={0.85}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null
                      const d = payload[0].payload
                      return (
                        <div
                          className="px-3 py-2.5 rounded-xl text-xs"
                          style={{
                            background: '#1e242c',
                            border: '1px solid rgba(255,255,255,0.08)',
                            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                          }}
                        >
                          <p style={{ color: '#f0f2f5', fontWeight: 600, marginBottom: '4px' }}>
                            {d.name}
                          </p>
                          <p style={{ color: '#8b949e' }}>{d.value} trades</p>
                          <p style={{ color: '#8b949e' }}>{d.winRate}% win rate</p>
                          <p style={{ color: d.pnl >= 0 ? '#00e676' : '#ff4757' }}>
                            {d.pnl >= 0 ? '+' : ''}{formatCurrency(d.pnl)}
                          </p>
                        </div>
                      )
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Timeframe legend */}
              <div className="mt-2 space-y-0">
                {timeframeChartData.map(({ name, value, winRate, pnl }, index) => (
                  <div
                    key={name}
                    className="flex items-center justify-between py-2.5"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ background: PIE_COLORS[index % PIE_COLORS.length] }}
                      />
                      <span
                        className="font-mono font-medium"
                        style={{ color: '#f0f2f5', fontSize: '12px' }}
                      >
                        {name}
                      </span>
                      <span style={{ color: '#8b949e', fontSize: '11px' }}>
                        {value} trades
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span style={{ color: '#8b949e', fontSize: '11px' }}>
                        {winRate}% WR
                      </span>
                      <span
                        className="font-mono font-medium"
                        style={{
                          fontSize: '12px',
                          color: pnl >= 0 ? '#00e676' : '#ff4757',
                        }}
                      >
                        {pnl >= 0 ? '+' : ''}{formatCurrency(pnl)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

    </div>
  )
}