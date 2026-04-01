import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import { tradeService } from '../../services/tradeService'

const TIMEFRAMES = ['1m', '5m', '15m', '30m', '1h', '4h', '1d', '1w']
const STRATEGIES = ['Breakout', 'Trend Following', 'Support Bounce', 'Scalping', 'Mean Reversion', 'Other']

const initialForm = {
  symbol: '',
  trade_type: 'BUY',
  entry_price: '',
  exit_price: '',
  stop_loss: '',
  take_profit: '',
  lot_size: '',
  pnl: '',
  commission: '',
  strategy: '',
  timeframe: '',
  notes: '',
  is_open: false,
}

export default function AddTradeModal({ onClose, onSuccess }) {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handle = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const payload = {
        symbol: form.symbol.toUpperCase(),
        trade_type: form.trade_type,
        entry_price: parseFloat(form.entry_price),
        exit_price: form.exit_price ? parseFloat(form.exit_price) : null,
        stop_loss: form.stop_loss ? parseFloat(form.stop_loss) : null,
        take_profit: form.take_profit ? parseFloat(form.take_profit) : null,
        lot_size: parseFloat(form.lot_size),
        pnl: form.pnl ? parseFloat(form.pnl) : null,
        commission: form.commission ? parseFloat(form.commission) : 0,
        strategy: form.strategy || null,
        timeframe: form.timeframe || null,
        notes: form.notes || null,
        is_open: form.is_open,
      }

      await tradeService.createTrade(payload)
      onSuccess()
      onClose()
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create trade. Please check your inputs.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-lg rounded-2xl flex flex-col"
        style={{
          background: '#13171d',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
          maxHeight: '90vh',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div>
            <h2
              className="font-display font-semibold"
              style={{ color: '#f0f2f5', fontSize: '16px' }}
            >
              Log New Trade
            </h2>
            <p style={{ color: '#8b949e', fontSize: '12px', marginTop: '2px' }}>
              Fill in the details of your trade
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#8b949e',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#f0f2f5'}
            onMouseLeave={e => e.currentTarget.style.color = '#8b949e'}
          >
            <X size={15} />
          </button>
        </div>

        {/* Form */}
        <div className="overflow-y-auto flex-1 px-6 py-5">
          <form id="trade-form" onSubmit={handleSubmit} className="space-y-4">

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

            {/* Symbol + Type */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="label">Symbol *</label>
                <input
                  name="symbol"
                  value={form.symbol}
                  onChange={handle}
                  placeholder="BTCUSDT"
                  required
                  className="input-field"
                  style={{ textTransform: 'uppercase' }}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="label">Type *</label>
                <div className="grid grid-cols-2 gap-2">
                  {['BUY', 'SELL'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setForm(p => ({ ...p, trade_type: type }))}
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        fontSize: '13px',
                        fontWeight: '600',
                        fontFamily: 'DM Sans, sans-serif',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        border: form.trade_type === type
                          ? type === 'BUY'
                            ? '1px solid rgba(0,230,118,0.4)'
                            : '1px solid rgba(255,71,87,0.4)'
                          : '1px solid rgba(255,255,255,0.06)',
                        background: form.trade_type === type
                          ? type === 'BUY'
                            ? 'rgba(0,230,118,0.1)'
                            : 'rgba(255,71,87,0.1)'
                          : '#181c22',
                        color: form.trade_type === type
                          ? type === 'BUY' ? '#00e676' : '#ff4757'
                          : '#8b949e',
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Entry + Exit */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="label">Entry Price *</label>
                <input
                  name="entry_price"
                  type="number"
                  step="any"
                  value={form.entry_price}
                  onChange={handle}
                  placeholder="0.00"
                  required
                  className="input-field font-mono"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="label">Exit Price</label>
                <input
                  name="exit_price"
                  type="number"
                  step="any"
                  value={form.exit_price}
                  onChange={handle}
                  placeholder="0.00"
                  className="input-field font-mono"
                />
              </div>
            </div>

            {/* SL + TP */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="label">Stop Loss</label>
                <input
                  name="stop_loss"
                  type="number"
                  step="any"
                  value={form.stop_loss}
                  onChange={handle}
                  placeholder="0.00"
                  className="input-field font-mono"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="label">Take Profit</label>
                <input
                  name="take_profit"
                  type="number"
                  step="any"
                  value={form.take_profit}
                  onChange={handle}
                  placeholder="0.00"
                  className="input-field font-mono"
                />
              </div>
            </div>

            {/* Lot size + PnL */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="label">Lot Size *</label>
                <input
                  name="lot_size"
                  type="number"
                  step="any"
                  value={form.lot_size}
                  onChange={handle}
                  placeholder="0.01"
                  required
                  className="input-field font-mono"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="label">P&L</label>
                <input
                  name="pnl"
                  type="number"
                  step="any"
                  value={form.pnl}
                  onChange={handle}
                  placeholder="0.00"
                  className="input-field font-mono"
                />
              </div>
            </div>

            {/* Strategy + Timeframe */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="label">Strategy</label>
                <select
                  name="strategy"
                  value={form.strategy}
                  onChange={handle}
                  className="input-field"
                  style={{ cursor: 'pointer' }}
                >
                  <option value="">Select strategy</option>
                  {STRATEGIES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="label">Timeframe</label>
                <select
                  name="timeframe"
                  value={form.timeframe}
                  onChange={handle}
                  className="input-field"
                  style={{ cursor: 'pointer' }}
                >
                  <option value="">Select timeframe</option>
                  {TIMEFRAMES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Commission */}
            <div className="flex flex-col gap-1.5">
              <label className="label">Commission</label>
              <input
                name="commission"
                type="number"
                step="any"
                value={form.commission}
                onChange={handle}
                placeholder="0.00"
                className="input-field font-mono"
              />
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-1.5">
              <label className="label">Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handle}
                placeholder="What was your reasoning? What did you learn?"
                rows={3}
                className="input-field"
                style={{ resize: 'none', lineHeight: '1.5' }}
              />
            </div>

            {/* Is open toggle */}
            <div
              className="flex items-center justify-between px-4 py-3 rounded-xl"
              style={{
                background: '#181c22',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div>
                <p style={{ color: '#f0f2f5', fontSize: '13px', fontWeight: 500 }}>
                  Trade still open?
                </p>
                <p style={{ color: '#8b949e', fontSize: '11px', marginTop: '2px' }}>
                  Toggle if this position is still active
                </p>
              </div>
              <button
                type="button"
                onClick={() => setForm(p => ({ ...p, is_open: !p.is_open }))}
                className="relative flex-shrink-0 transition-all duration-200"
                style={{
                  width: '44px',
                  height: '24px',
                  borderRadius: '12px',
                  background: form.is_open
                    ? 'rgba(0,230,118,0.2)'
                    : 'rgba(255,255,255,0.08)',
                  border: `1px solid ${form.is_open
                    ? 'rgba(0,230,118,0.4)'
                    : 'rgba(255,255,255,0.1)'}`,
                  cursor: 'pointer',
                }}
              >
                <span
                  className="absolute top-0.5 transition-all duration-200"
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: form.is_open ? '#00e676' : '#8b949e',
                    left: form.is_open ? '22px' : '2px',
                  }}
                />
              </button>
            </div>

          </form>
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-end gap-3 px-6 py-4 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
            style={{ fontSize: '13px', padding: '8px 20px' }}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="trade-form"
            disabled={loading}
            className="btn-primary"
            style={{
              fontSize: '13px',
              padding: '8px 20px',
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? (
              <>
                <div
                  className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin"
                  style={{ borderColor: '#0a0c0f', borderTopColor: 'transparent' }}
                />
                Saving...
              </>
            ) : (
              <>
                <Plus size={14} />
                Log Trade
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}