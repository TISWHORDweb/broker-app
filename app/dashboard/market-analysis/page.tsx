'use client'

import { useState, useEffect } from 'react'
import { 
  FiTrendingUp, 
  FiTrendingDown, 
  FiBarChart2, 
  FiFileText, 
  FiRefreshCw,
  FiActivity,
  FiDollarSign,
  FiGlobe,
  FiZap
} from 'react-icons/fi'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts'

interface MarketData {
  symbol: string
  name?: string
  price: string
  change: string
  changePercent: number
  high: string
  low: string
  volume?: number
  timestamp: string
}

interface ChartData {
  time: string
  timestamp: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface NewsItem {
  id: number
  title: string
  summary: string
  source: string
  category: string
  publishedAt: string
  sentiment: 'bullish' | 'bearish' | 'neutral'
}

export default function MarketAnalysisPage() {
  const [activeTab, setActiveTab] = useState<'forex' | 'crypto' | 'stocks' | 'commodities'>('forex')
  const [selectedSymbol, setSelectedSymbol] = useState<string>('EURUSD')
  const [timeframe, setTimeframe] = useState<string>('1h')
  const [chartType, setChartType] = useState<'area' | 'line' | 'candlestick'>('area')
  const [marketData, setMarketData] = useState<MarketData[]>([])
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [chartLoading, setChartLoading] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [showIndicators, setShowIndicators] = useState(false)

  useEffect(() => {
    fetchMarketData()
    fetchNews()
    const interval = setInterval(() => {
      fetchMarketData()
      if (selectedSymbol) {
        fetchChartData()
      }
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [activeTab])

  useEffect(() => {
    if (selectedSymbol) {
      fetchChartData()
    }
  }, [selectedSymbol, timeframe])

  const fetchMarketData = async () => {
    try {
      let endpoint = ''
      if (activeTab === 'forex') {
        endpoint = '/api/market-data/forex'
      } else if (activeTab === 'crypto') {
        endpoint = '/api/market-data/crypto'
      } else if (activeTab === 'stocks') {
        endpoint = '/api/market-data/stocks'
      }

      if (endpoint) {
        const response = await fetch(endpoint, { cache: 'no-store' })
        const data = await response.json()
        if (data.success && data.data) {
          setMarketData(data.data)
          if (data.data.length > 0 && !selectedSymbol) {
            setSelectedSymbol(data.data[0].symbol)
          }
        }
      }
      setLastUpdate(new Date())
    } catch (error) {
      console.error('Error fetching market data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchChartData = async () => {
    if (!selectedSymbol) return
    
    setChartLoading(true)
    try {
      const response = await fetch(`/api/market-data/chart?symbol=${selectedSymbol}&timeframe=${timeframe}&limit=100`, {
        cache: 'no-store'
      })
      const data = await response.json()
      if (data.success && data.data) {
        setChartData(data.data)
      }
    } catch (error) {
      console.error('Error fetching chart data:', error)
    } finally {
      setChartLoading(false)
    }
  }

  const fetchNews = async () => {
    try {
      const response = await fetch('/api/market-data/news', { cache: 'no-store' })
      const data = await response.json()
      if (data.success && data.news) {
        setNews(data.news)
      }
    } catch (error) {
      console.error('Error fetching news:', error)
    }
  }

  const formatPrice = (price: string | number) => {
    const num = typeof price === 'string' ? parseFloat(price) : price
    if (num >= 1000) {
      return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }
    return num.toFixed(5)
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    if (timeframe === '1d' || timeframe === '1w') {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  const selectedMarket = marketData.find(m => m.symbol === selectedSymbol)
  const bullishCount = marketData.filter(m => m.changePercent >= 0).length
  const bearishCount = marketData.filter(m => m.changePercent < 0).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Market Analysis</h1>
          <p className="text-gray-600 mt-1">Real-time market insights and advanced charting</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Last update: {lastUpdate.toLocaleTimeString()}
          </div>
          <button
            onClick={() => {
              fetchMarketData()
              fetchChartData()
            }}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            title="Refresh Data"
          >
            <FiRefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Market Tabs */}
      <div className="flex space-x-2 border-b border-gray-200">
        {[
          { id: 'forex', label: 'Forex', icon: FiGlobe },
          { id: 'crypto', label: 'Crypto', icon: FiZap },
          { id: 'stocks', label: 'Stocks', icon: FiBarChart2 },
          { id: 'commodities', label: 'Commodities', icon: FiDollarSign },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id as any)
              setSelectedSymbol('')
            }}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center space-x-2 ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Chart */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedMarket?.symbol || selectedSymbol}
                </h2>
                {selectedMarket && (
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-2xl font-bold text-gray-900">
                      {formatPrice(selectedMarket.price)}
                    </span>
                    <span className={`text-lg font-semibold flex items-center ${
                      selectedMarket.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedMarket.changePercent >= 0 ? (
                        <FiTrendingUp className="mr-1" size={18} />
                      ) : (
                        <FiTrendingDown className="mr-1" size={18} />
                      )}
                      {selectedMarket.changePercent >= 0 ? '+' : ''}{selectedMarket.changePercent.toFixed(2)}%
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {['15m', '30m', '1h', '4h', '1d', '1w'].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                      timeframe === tf
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {chartLoading ? (
              <div className="h-96 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              </div>
            ) : chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={400}>
                {chartType === 'area' ? (
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="timestamp" 
                      tickFormatter={formatTime}
                      stroke="#6b7280"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      fontSize={12}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                      labelFormatter={(value) => new Date(value).toLocaleString()}
                      formatter={(value: number | undefined) => formatPrice(value || 0)}
                    />
                    <Area
                      type="monotone"
                      dataKey="close"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorPrice)"
                      name="Price"
                    />
                    {showIndicators && (
                      <>
                        <Line
                          type="monotone"
                          dataKey="high"
                          stroke="#10b981"
                          strokeWidth={1}
                          strokeDasharray="5 5"
                          dot={false}
                          name="High"
                        />
                        <Line
                          type="monotone"
                          dataKey="low"
                          stroke="#ef4444"
                          strokeWidth={1}
                          strokeDasharray="5 5"
                          dot={false}
                          name="Low"
                        />
                      </>
                    )}
                  </AreaChart>
                ) : (
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="timestamp" 
                      tickFormatter={formatTime}
                      stroke="#6b7280"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      fontSize={12}
                      domain={['auto', 'auto']}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                      labelFormatter={(value) => new Date(value).toLocaleString()}
                      formatter={(value: number | undefined) => formatPrice(value || 0)}
                    />
                    <Line
                      type="monotone"
                      dataKey="close"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={false}
                      name="Price"
                    />
                    {showIndicators && (
                      <>
                        <Line
                          type="monotone"
                          dataKey="high"
                          stroke="#10b981"
                          strokeWidth={1}
                          strokeDasharray="5 5"
                          dot={false}
                          name="High"
                        />
                        <Line
                          type="monotone"
                          dataKey="low"
                          stroke="#ef4444"
                          strokeWidth={1}
                          strokeDasharray="5 5"
                          dot={false}
                          name="Low"
                        />
                      </>
                    )}
                  </LineChart>
                )}
              </ResponsiveContainer>
            ) : (
              <div className="h-96 flex items-center justify-center text-gray-500">
                <p>No chart data available</p>
              </div>
            )}

            {/* Chart Controls */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                {['area', 'line'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setChartType(type as any)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                      chartType === type
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
                <button
                  onClick={() => setShowIndicators(!showIndicators)}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                    showIndicators
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {showIndicators ? 'Hide' : 'Show'} Indicators
                </button>
              </div>
              <div className="text-xs text-gray-500">
                {chartData.length} data points • {timeframe} timeframe
              </div>
            </div>

            {/* Chart Stats */}
            {selectedMarket && (
              <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
                <div>
                  <p className="text-xs text-gray-600 mb-1">High</p>
                  <p className="text-sm font-semibold text-gray-900">{formatPrice(selectedMarket.high)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Low</p>
                  <p className="text-sm font-semibold text-gray-900">{formatPrice(selectedMarket.low)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Change</p>
                  <p className={`text-sm font-semibold ${
                    parseFloat(selectedMarket.change) >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {parseFloat(selectedMarket.change) >= 0 ? '+' : ''}{selectedMarket.change}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Volume</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {selectedMarket.volume ? (selectedMarket.volume / 1000000).toFixed(2) + 'M' : 'N/A'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Market Instruments List */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900">Market Instruments</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {marketData.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  No market data available
                </div>
              ) : (
                marketData.map((market) => (
                  <button
                    key={market.symbol}
                    onClick={() => setSelectedSymbol(market.symbol)}
                    className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                      selectedSymbol === market.symbol ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          market.changePercent >= 0 ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {market.changePercent >= 0 ? (
                            <FiTrendingUp className="text-green-600" size={20} />
                          ) : (
                            <FiTrendingDown className="text-red-600" size={20} />
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{market.symbol}</h4>
                          {market.name && (
                            <p className="text-xs text-gray-500">{market.name}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{formatPrice(market.price)}</p>
                        <p className={`text-sm font-semibold ${
                          market.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {market.changePercent >= 0 ? '+' : ''}{market.changePercent.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Market Overview */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <FiActivity className="mr-2" size={20} />
              Market Overview
            </h3>
            <div className="space-y-3">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-semibold text-green-800 mb-1">Bullish Markets</p>
                <p className="text-3xl font-bold text-green-600">{bullishCount}</p>
                <p className="text-xs text-green-600 mt-1">
                  {marketData.length > 0 ? ((bullishCount / marketData.length) * 100).toFixed(1) : 0}% of total
                </p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm font-semibold text-red-800 mb-1">Bearish Markets</p>
                <p className="text-3xl font-bold text-red-600">{bearishCount}</p>
                <p className="text-xs text-red-600 mt-1">
                  {marketData.length > 0 ? ((bearishCount / marketData.length) * 100).toFixed(1) : 0}% of total
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm font-semibold text-blue-800 mb-1">Total Instruments</p>
                <p className="text-3xl font-bold text-blue-600">{marketData.length}</p>
                <p className="text-xs text-blue-600 mt-1">Active markets</p>
              </div>
            </div>
          </div>

          {/* Market News */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <FiFileText className="mr-2" size={20} />
              Market News
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {news.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No news available</p>
              ) : (
                news.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        item.sentiment === 'bullish' ? 'bg-green-100 text-green-800' :
                        item.sentiment === 'bearish' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(item.publishedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-600 line-clamp-2">{item.summary}</p>
                    <p className="text-xs text-gray-500 mt-1">{item.source}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Top Gainer</span>
                <span className="text-sm font-semibold text-green-600">
                  {marketData.length > 0 
                    ? marketData.reduce((max, m) => m.changePercent > max.changePercent ? m : max).symbol
                    : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Top Loser</span>
                <span className="text-sm font-semibold text-red-600">
                  {marketData.length > 0
                    ? marketData.reduce((min, m) => m.changePercent < min.changePercent ? m : min).symbol
                    : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Avg Change</span>
                <span className="text-sm font-semibold text-gray-900">
                  {marketData.length > 0
                    ? (marketData.reduce((sum, m) => sum + m.changePercent, 0) / marketData.length).toFixed(2) + '%'
                    : '0%'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
