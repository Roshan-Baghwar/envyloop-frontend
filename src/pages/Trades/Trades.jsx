import { useState, useEffect, useCallback } from 'react'
import {
  Plus, Filter, RefreshCw, Trash2,
  TrendingUp, TrendingDown, Search,
  ChevronDown, BookOpen,
} from 'lucide-react'
import { tradeService } from '../../services/tradeService'
import AddTradeModal from '../../components/trade/AddTradeModal'
import {
  formatCurrency, formatDate, isPnlPositive
} from '../../utils/formatters'

const SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT']
const STRATEGIES = ['Breakout', 'Trend Following', 'Support Bounce', 'Scalping', 'Mean Reversion', 'Other']

export default function Trades() {
  const [trades, setTrades] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [deleting, setDeleting] = useState(null)

  // Filters
  const [filters, setFilters] = useState({
    symbol: '',
    trade_type: '',
    strategy: '',
    is_open: '',
  })
  const [showFilters, setShowFilters] = useState(false)
  const [search, setSearch] = useState('')

  const loadTrades = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)

    try {
      const params = { limit: 100 }
      if (filters.symbol) params.symbol = filters.symbol
      if (filters.trade_type) params.trade_type = filters.trade_type
      if (filters.strategy) params.strategy = filters.strategy
      if (filters.is_open !== '') params.is_open = filters.is_open === 'true'

      const data = await tradeService.getTrades(params)
      setTrades(data)
    } catch (err) {
      console.error('Failed to load trades:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [filters])

  useEffect(() => { loadTrades() }, [loadTrades])

  const handleDelete = async (tradeId) => {
    if (!window.confirm('Delete this trade? This cannot be undone.')) return
    setDeleting(tradeId)
    try {
      await tradeService.deleteTrade(tradeId)
      setTrades(prev => prev.filter(t => t.id !== tradeId))
    } catch (err) {
      console.error('Delete failed:', err)
    } finally {
      setDeleting(null)
    }
  }

  const resetFilters = () => {
    setFilters({ symbol: '', trade_type: '', strategy: '', is_open: '' })
    setSearch('')
  }

  const activeFilterCount = Object.values(filters).filter(v => v !== '').length

  // Client-side symbol search
  const filteredTrades = trades.filter(t =>
    search ? t.symbol.toLowerCase().includes(search.toLowerCase()) : true
  )

  const totalPnl = filteredTrades.reduce((sum, t) => sum + (t.pnl || 0), 0)
  const wins = filteredTrades.filter(t => t.pnl > 0).length
  const losses = filteredTrades.filter(t => t.pnl < 0).length
  const openTrades = filteredTrades.filter(t => t.is_open).length

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-7 h-7 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: '#00e676', borderTopColor: 'transparent' }}
          />
          <span style={{ color: '#8b949e', fontSize: '13px' }}>
            Loading trades...
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5 w-full">

      {/* ── Header ── */}
      <div
        className="flex items-center justify-between"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 0ms forwards' }}
      >
        <div>
          <h1
            className="font-display font-normal"
            style={{
              fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)',
              letterSpacing: '-0.02em',
            }}
          >
            <span style={{ color: '#f0f2f5' }}>Trade </span>
            <span style={{ color: '#00e676' }}>Journal</span>
          </h1>
          <p style={{ color: '#8b949e', fontSize: '13px', marginTop: '3px' }}>
            {filteredTrades.length} trades · {openTrades} open
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Refresh */}
          <button
            onClick={() => loadTrades(true)}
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

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(p => !p)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all duration-200"
            style={{
              background: showFilters ? 'rgba(0,230,118,0.08)' : '#13171d',
              border: `1px solid ${showFilters
                ? 'rgba(0,230,118,0.25)'
                : 'rgba(255,255,255,0.06)'}`,
              color: showFilters ? '#00e676' : '#8b949e',
              cursor: 'pointer',
            }}
          >
            <Filter size={13} />
            <span style={{ fontSize: '12px' }}>Filters</span>
            {activeFilterCount > 0 && (
              <span
                className="w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: '#00e676', color: '#0a0c0f', fontSize: '10px' }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Add trade */}
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary"
            style={{ fontSize: '13px', padding: '8px 16px' }}
          >
            <Plus size={14} />
            Log Trade
          </button>
        </div>
      </div>

      {/* ── Summary bar ── */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 50ms forwards' }}
      >
        {[
          {
            label: 'Total P&L',
            value: formatCurrency(totalPnl),
            color: totalPnl >= 0 ? '#00e676' : '#ff4757',
          },
          {
            label: 'Wins',
            value: wins,
            color: '#00e676',
          },
          {
            label: 'Losses',
            value: losses,
            color: '#ff4757',
          },
          {
            label: 'Open',
            value: openTrades,
            color: '#f59e0b',
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="card-hover px-4 py-3 flex flex-col gap-1"
          >
            <span className="label">{label}</span>
            <span
              className="font-mono font-medium"
              style={{ color, fontSize: '18px', letterSpacing: '-0.02em' }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      {/* ── Filters panel ── */}
      {showFilters && (
        <div
          className="card p-4"
          style={{ opacity: 0, animation: 'fadeUp 0.3s ease 0ms forwards' }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Search */}
            <div className="relative">
              <Search
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: '#8b949e' }}
              />
              <input
                type="text"
                placeholder="Search symbol..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field"
                style={{ paddingLeft: '32px', fontSize: '13px' }}
              />
            </div>

            {/* Trade type */}
            <div className="relative">
              <select
                value={filters.trade_type}
                onChange={e => setFilters(p => ({ ...p, trade_type: e.target.value }))}
                className="input-field"
                style={{ fontSize: '13px', cursor: 'pointer' }}
              >
                <option value="">All Types</option>
                <option value="BUY">BUY</option>
                <option value="SELL">SELL</option>
              </select>
            </div>

            {/* Strategy */}
            <div className="relative">
              <select
                value={filters.strategy}
                onChange={e => setFilters(p => ({ ...p, strategy: e.target.value }))}
                className="input-field"
                style={{ fontSize: '13px', cursor: 'pointer' }}
              >
                <option value="">All Strategies</option>
                {STRATEGIES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="relative">
              <select
                value={filters.is_open}
                onChange={e => setFilters(p => ({ ...p, is_open: e.target.value }))}
                className="input-field"
                style={{ fontSize: '13px', cursor: 'pointer' }}
              >
                <option value="">All Status</option>
                <option value="false">Closed</option>
                <option value="true">Open</option>
              </select>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="flex justify-end mt-3">
              <button
                onClick={resetFilters}
                className="text-xs transition-colors"
                style={{ color: '#8b949e' }}
                onMouseEnter={e => e.target.style.color = '#ff4757'}
                onMouseLeave={e => e.target.style.color = '#8b949e'}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── Trades table ── */}
      <div
        className="card"
        style={{ opacity: 0, animation: 'fadeUp 0.5s ease 100ms forwards' }}
      >
        {filteredTrades.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: 'rgba(0,230,118,0.06)',
                border: '1px solid rgba(0,230,118,0.1)',
              }}
            >
              <BookOpen size={24} color="#00e676" strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <p style={{ color: '#f0f2f5', fontSize: '14px', fontWeight: 500 }}>
                No trades found
              </p>
              <p style={{ color: '#8b949e', fontSize: '13px', marginTop: '4px' }}>
                {activeFilterCount > 0
                  ? 'Try adjusting your filters'
                  : 'Log your first trade to get started'
                }
              </p>
            </div>
            {activeFilterCount === 0 && (
              <button
                onClick={() => setShowModal(true)}
                className="btn-primary"
                style={{ fontSize: '13px', padding: '8px 20px' }}
              >
                <Plus size={14} />
                Log Trade
              </button>
            )}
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
                  <th>SL</th>
                  <th>TP</th>
                  <th>Lot</th>
                  <th>P&L</th>
                  <th>Strategy</th>
                  <th>TF</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredTrades.map((trade) => {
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
                          className="font-mono"
                          style={{ fontSize: '12px', color: '#ff4757' }}
                        >
                          {trade.stop_loss
                            ? `$${trade.stop_loss.toFixed(2)}`
                            : '—'
                          }
                        </span>
                      </td>
                      <td>
                        <span
                          className="font-mono"
                          style={{ fontSize: '12px', color: '#00e676' }}
                        >
                          {trade.take_profit
                            ? `$${trade.take_profit.toFixed(2)}`
                            : '—'
                          }
                        </span>
                      </td>
                      <td>
                        <span className="font-mono" style={{ fontSize: '12px' }}>
                          {trade.lot_size}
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
                        <span
                          className="font-mono"
                          style={{ fontSize: '11px', color: '#8b949e' }}
                        >
                          {trade.timeframe || '—'}
                        </span>
                      </td>
                      <td>
                        <span className={trade.is_open
                          ? 'badge-green'
                          : 'badge-neutral'
                        }>
                          {trade.is_open ? 'Open' : 'Closed'}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: '11px', color: '#8b949e' }}>
                          {formatDate(trade.created_at)}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDelete(trade.id)}
                          disabled={deleting === trade.id}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200"
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#8b949e',
                            cursor: deleting === trade.id ? 'not-allowed' : 'pointer',
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(255,71,87,0.1)'
                            e.currentTarget.style.color = '#ff4757'
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = 'transparent'
                            e.currentTarget.style.color = '#8b949e'
                          }}
                        >
                          {deleting === trade.id
                            ? <div
                                className="w-3 h-3 rounded-full border border-t-transparent animate-spin"
                                style={{ borderColor: '#ff4757', borderTopColor: 'transparent' }}
                              />
                            : <Trash2 size={13} />
                          }
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Add Trade Modal ── */}
      {showModal && (
        <AddTradeModal
          onClose={() => setShowModal(false)}
          onSuccess={() => loadTrades(true)}
        />
      )}
    </div>
  )
}