import api from './api'

export const tradeService = {
  async getTrades(params = {}) {
    const response = await api.get('/trades/', { params })
    return response.data
  },

  async createTrade(tradeData) {
    const response = await api.post('/trades/', tradeData)
    return response.data
  },

  async updateTrade(tradeId, tradeData) {
    const response = await api.patch(`/trades/${tradeId}`, tradeData)
    return response.data
  },

  async deleteTrade(tradeId) {
    const response = await api.delete(`/trades/${tradeId}`)
    return response.data
  },

  async getAnalytics() {
    const response = await api.get('/trades/analytics/summary')
    return response.data
  },

  async getStrategyAnalytics() {
    const response = await api.get('/trades/analytics/strategy')
    return response.data
  },

  async getTimeframeAnalytics() {
    const response = await api.get('/trades/analytics/timeframe')
    return response.data
  },

  async getDailyPnl() {
    const response = await api.get('/trades/analytics/daily')
    return response.data
  },

  async getEquityCurve() {
    const response = await api.get('/trades/analytics/equity')
    return response.data
  },
}