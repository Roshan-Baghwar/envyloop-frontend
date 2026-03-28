export const formatCurrency = (value, decimals = 2) => {
  if (value === null || value === undefined) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(parseFloat(value))
}

export const formatPnl = (value) => {
  if (value === null || value === undefined) return '—'
  const num = parseFloat(value)
  const sign = num >= 0 ? '+' : ''
  return `${sign}${formatCurrency(num)}`
}

export const formatPercent = (value, decimals = 1) => {
  if (value === null || value === undefined) return '—'
  return `${parseFloat(value).toFixed(decimals)}%`
}

export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const formatShortDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export const isPnlPositive = (value) => parseFloat(value) >= 0

export const truncateEmail = (email) => {
  if (!email) return ''
  const [name, domain] = email.split('@')
  return name.length > 12 ? `${name.slice(0, 10)}...@${domain}` : email
}