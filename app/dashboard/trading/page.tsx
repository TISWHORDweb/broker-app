'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

// TradingView widget types
declare global {
  interface Window {
    TradingView: any
  }
}
import { useRouter } from 'next/navigation'
import {
  FiTrendingUp,
  FiTrendingDown,
  FiX,
  FiRefreshCw,
  FiDollarSign,
  FiChevronDown,
  FiChevronUp,
  FiEdit,
  FiTrash2,
  FiMinus,
  FiSquare,
  FiArrowRight,
  FiType,
  FiGrid,
  FiCircle,
  FiLayers,
  FiSearch,
} from 'react-icons/fi'
import { calculateMargin, formatPrice } from '@/lib/trading-utils'
import Toast, { toast } from '@/components/Toast'

interface Account {
  _id: string
  accountLogin: string
  accountType: 'live' | 'demo'
  currency: string
  balance: number
  equity: number
  leverage: string
  server: string
  status: 'active' | 'read-only' | 'suspended'
}

interface Order {
  _id: string
  accountLogin: string
  symbol: string
  type: 'BUY' | 'SELL'
  volume: number
  openPrice: number
  currentPrice: number
  profit: number
  stopLoss?: number
  takeProfit?: number
  commission?: number
  swap?: number
  status: 'OPEN' | 'CLOSED'
  openTime: string
  closePrice?: number
  closeTime?: string
}

interface PendingOrder {
  _id: string
  accountLogin: string
  symbol: string
  type: 'BUY' | 'SELL'
  orderType: 'LIMIT' | 'STOP'
  volume: number
  price: number
  status: 'PENDING' | 'EXECUTED' | 'CANCELLED' | 'EXPIRED'
  createdAt: string
}

interface MarketInstrument {
  symbol: string
  name?: string
  bid: number
  ask: number
  price: number
  change: number
  changePercent: number
  high?: number
  low?: number
  volume?: number
  timestamp?: string
}

// Currency flag mapping
const getCurrencyFlag = (currency: string): string => {
  const flags: { [key: string]: string } = {
    EUR: '🇪🇺', USD: '🇺🇸', GBP: '🇬🇧', JPY: '🇯🇵',
    AUD: '🇦🇺', CAD: '🇨🇦', CHF: '🇨🇭', NZD: '🇳🇿',
    CNY: '🇨🇳', HKD: '🇭🇰', SGD: '🇸🇬', SEK: '🇸🇪',
    NOK: '🇳🇴', DKK: '🇩🇰', ZAR: '🇿🇦', MXN: '🇲🇽',
  }
  return flags[currency] || '💰'
}

// Convert symbol format (EURUSD -> EUR/USD, XAUUSD -> XAU/USD)
const formatSymbol = (symbol: string): string => {
  if (symbol === 'XAUUSD') {
    return 'XAU/USD'
  }
  if (symbol.length === 6 && !symbol.includes('/')) {
    return `${symbol.substring(0, 3)}/${symbol.substring(3, 6)}`
  }
  return symbol
}

// Convert back (EUR/USD -> EURUSD)
const unformatSymbol = (symbol: string): string => {
  return symbol.replace('/', '')
}

export default function TradingPage() {
  const router = useRouter()
  const [selectedAccount, setSelectedAccount] = useState<string>('')
  const [accounts, setAccounts] = useState<Account[]>([])
  const [accountSummary, setAccountSummary] = useState({
    balance: 0,
    equity: 0,
    margin: 0,
    freeMargin: 0,
    marginLevel: 0,
    floatingPL: 0,
  })
  const [selectedSymbol, setSelectedSymbol] = useState<string>('EURUSD')
  const [timeframe, setTimeframe] = useState<string>('15m')
  const [activeTab, setActiveTab] = useState<'positions' | 'history' | 'pending'>('positions')
  const [marketInstruments, setMarketInstruments] = useState<MarketInstrument[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [closedOrders, setClosedOrders] = useState<Order[]>([])
  const [pendingOrders, setPendingOrders] = useState<PendingOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [marketWatchOpen, setMarketWatchOpen] = useState(true)
  const [lastMarketUpdate, setLastMarketUpdate] = useState<Date | null>(null)
  const [updateCounter, setUpdateCounter] = useState(0) // Force re-render counter
  const [marketSearchQuery, setMarketSearchQuery] = useState('')
  const [priceUpdateTimer, setPriceUpdateTimer] = useState<NodeJS.Timeout | null>(null)

  // Trading widget state
  const [tradeType, setTradeType] = useState<'BUY' | 'SELL'>('BUY')
  const [tradeVolume, setTradeVolume] = useState(0.01)
  const [stopLoss, setStopLoss] = useState<number | undefined>(undefined)
  const [takeProfit, setTakeProfit] = useState<number | undefined>(undefined)
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [closingOrderId, setClosingOrderId] = useState<string | null>(null)

  // Chart refs
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const widgetRef = useRef<any>(null)
  const [chartLoaded, setChartLoaded] = useState(false)
  const ordersRef = useRef<Order[]>([]) // Ref to always have latest orders

  useEffect(() => {
    fetchAccounts()
    fetchMarketData()
  }, [])

  useEffect(() => {
    if (selectedAccount) {
      fetchAccountSummary()
      fetchOrders()
      fetchPendingOrders()
      
      // Set up polling for real-time updates
      // Update prices more frequently for real-time feel
      const priceUpdateInterval = setInterval(() => {
        // Use ordersRef to get latest orders without causing dependency issues
        const currentOrders = ordersRef.current.length > 0 ? ordersRef.current : orders
        const openOrdersCount = currentOrders.filter((o: Order) => o.status === 'OPEN').length
        if (openOrdersCount > 0) {
          updateOrderPrices() // Update order prices in real-time (updates local state immediately)
        }
      }, 1000) // Update every 1 second
      
      // Update other data less frequently
      const dataUpdateInterval = setInterval(() => {
        fetchAccountSummary()
        fetchMarketData()
        // Don't call fetchOrders here - it overwrites real-time updates
        // Only fetch orders on initial load or when explicitly needed
      }, 5000) // Update every 5 seconds

      return () => {
        clearInterval(priceUpdateInterval)
        clearInterval(dataUpdateInterval)
      }
    }
  }, [selectedAccount])


  useEffect(() => {
    fetchMarketData()
    // Update every 2-3 seconds for near real-time feel
    const interval = setInterval(() => {
      fetchMarketData()
    }, 2500) // 2.5 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await fetch('/api/accounts', { cache: 'no-store' })
      const data = await response.json()
      if (response.ok && data.accounts) {
        // Show both live and demo accounts
        setAccounts(data.accounts)
        if (data.accounts.length > 0 && !selectedAccount) {
          // Prefer live account, but use demo if no live account exists
          const liveAccount = data.accounts.find((acc: Account) => acc.accountType === 'live')
          setSelectedAccount(liveAccount ? liveAccount.accountLogin : data.accounts[0].accountLogin)
        }
      }
    } catch (error) {
      console.error('Error fetching accounts:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAccountSummary = async () => {
    if (!selectedAccount) return
    try {
      const response = await fetch(`/api/trading/account-summary?accountLogin=${selectedAccount}`, {
        cache: 'no-store',
      })
      const data = await response.json()
      if (response.ok && data.summary) {
        setAccountSummary(data.summary)
      }
    } catch (error) {
      console.error('Error fetching account summary:', error)
    }
  }

  const fetchOrders = async () => {
    if (!selectedAccount) return
    try {
      // Fetch open orders
      const openResponse = await fetch(`/api/trading/orders?accountLogin=${selectedAccount}&status=OPEN`, {
        cache: 'no-store',
      })
      const openData = await openResponse.json()
        if (openResponse.ok && openData.success && openData.orders) {
          // Only update if we don't have existing orders with real-time updates
          setOrders(prevOrders => {
            if (prevOrders.length === 0) {
              ordersRef.current = openData.orders
              return openData.orders
            }
            
            // Merge with existing orders to preserve real-time price updates
            const existingOrdersMap = new Map(prevOrders.map(o => [o._id, o]))
            const newOrders = openData.orders.map((newOrder: Order) => {
              const existingOrder = existingOrdersMap.get(newOrder._id)
              // If order exists and is OPEN, preserve the real-time updated values
              if (existingOrder && existingOrder.status === 'OPEN' && existingOrder.currentPrice) {
                // Keep the existing order with real-time updates (currentPrice and profit)
                // Only update non-price fields from server
                return {
                  ...existingOrder,
                  // Keep server fields that might have changed (like status)
                  status: newOrder.status,
                }
              }
              return newOrder
            })
            ordersRef.current = newOrders
            return newOrders
          })
        }

      // Fetch closed orders (recent 10)
      const closedResponse = await fetch(`/api/trading/orders?accountLogin=${selectedAccount}&status=CLOSED&limit=10`, {
        cache: 'no-store',
      })
      const closedData = await closedResponse.json()
      if (closedResponse.ok && closedData.success && closedData.orders) {
        setClosedOrders(closedData.orders)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
      // Set empty arrays on error to prevent stale data
      setOrders([])
      ordersRef.current = []
    }
  }

  const fetchPendingOrders = async () => {
    if (!selectedAccount) return
    try {
      const response = await fetch(`/api/trading/pending-orders?accountLogin=${selectedAccount}&status=PENDING`, {
        cache: 'no-store',
      })
      const data = await response.json()
      if (response.ok && data.pendingOrders) {
        setPendingOrders(data.pendingOrders)
      }
    } catch (error) {
      console.error('Error fetching pending orders:', error)
    }
  }

  const fetchMarketData = async () => {
    try {
      // Fetch forex data with timestamp to show freshness - expanded market list including gold
      const symbols = 'EURUSD,GBPUSD,USDJPY,USDCHF,AUDUSD,USDCAD,NZDUSD,EURGBP,EURJPY,GBPJPY,AUDJPY,CADJPY,CHFJPY,EURAUD,EURCAD,EURNZD,GBPAUD,GBPCAD,GBPNZD,AUDCAD,AUDNZD,CADCHF,NZDJPY,USDHKD,USDSGD,USDCNH,USDMXN,USDZAR,USDTRY,USDBRL,XAUUSD'
      const forexResponse = await fetch(`/api/market-data/forex?symbols=${symbols}`, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache',
        },
      })
      const forexData = await forexResponse.json()

      const instruments: MarketInstrument[] = []
      if (forexData.success && forexData.data) {
        forexData.data.forEach((item: any) => {
          instruments.push({
            symbol: item.symbol,
            name: item.name,
            bid: parseFloat(item.bid || item.price),
            ask: parseFloat(item.ask || item.price),
            price: parseFloat(item.price),
            change: parseFloat(item.change || 0),
            changePercent: parseFloat(item.changePercent || 0),
            high: parseFloat(item.high || item.price * 1.001),
            low: parseFloat(item.low || item.price * 0.999),
            volume: item.volume || 0,
            timestamp: item.timestamp || new Date().toISOString(),
          })
        })
      }

      setMarketInstruments(instruments)
      setLastMarketUpdate(new Date())
    } catch (error) {
      console.error('Error fetching market data:', error)
    }
  }

  // Calculate data freshness
  const getDataFreshness = () => {
    if (!lastMarketUpdate) return { isLive: false, age: 0 }
    const age = Date.now() - lastMarketUpdate.getTime()
    const isLive = age < 5000 // Consider "live" if less than 5 seconds old
    return { isLive, age }
  }

  // Map timeframe to TradingView interval
  const getTradingViewInterval = (tf: string): string => {
    const intervalMap: { [key: string]: string } = {
      '1m': '1',
      '5m': '5',
      '15m': '15',
      '30m': '30',
      '1h': '60',
      '4h': '240',
      '1d': 'D',
      '1w': 'W',
    }
    return intervalMap[tf] || '15'
  }

  // Initialize TradingView chart
  useEffect(() => {
    let loadingTimeout: NodeJS.Timeout | null = null
    let script: HTMLScriptElement | null = null
    let container: HTMLDivElement | null = null

    // Wait for container to be available
    const initChart = () => {
      if (!chartContainerRef.current) {
        setTimeout(initChart, 100)
        return
      }

        container = chartContainerRef.current
        // Use stable container ID (without timeframe) to prevent full reload
        const containerId = `tradingview_${selectedSymbol.replace('/', '').replace(/\//g, '_')}`
      
      // Destroy existing widget if it exists
      if (widgetRef.current) {
        try {
          if (typeof widgetRef.current.remove === 'function') {
            widgetRef.current.remove()
          }
        } catch (e) {
          console.log('Error removing old widget:', e)
        }
        widgetRef.current = null
      }
      
      // Clear any existing content first
      if (container) {
        container.innerHTML = ''
      }
      
      // Set container ID
      if (container) {
        container.id = containerId
      }
      
      setChartLoaded(false) // Reset loading state

      // Fallback timeout to hide loading after 10 seconds
      loadingTimeout = setTimeout(() => {
        // Timeout reached, hide loading indicator
        setChartLoaded(true)
      }, 10000)

        const createWidget = () => {
          if (!container || container.id !== containerId) {
            return false
          }

          if (!window.TradingView) {
            return false
          }

          try {
            // Use FX: prefix for forex pairs, OANDA: for gold
            let symbol = selectedSymbol.includes('/') ? selectedSymbol : formatSymbol(selectedSymbol)
            // TradingView uses FX: prefix for forex, OANDA: for gold
            if (selectedSymbol === 'XAUUSD') {
              symbol = 'OANDA:XAUUSD'
            } else if (symbol.length === 7 && symbol.includes('/')) {
              symbol = `FX:${symbol.replace('/', '')}`
            }
            
            const interval = getTradingViewInterval(timeframe)
          
          widgetRef.current = new window.TradingView.widget({
            autosize: true,
            symbol: symbol,
            interval: interval,
            timezone: 'Etc/UTC',
            theme: 'light',
            style: '1',
            locale: 'en',
            toolbar_bg: '#FFFFFF',
            enable_publishing: false,
            allow_symbol_change: false,
            container_id: containerId,
            height: 600,
            width: '100%',
            hide_side_toolbar: false,
            studies: [], // No indicators - just candles
            show_popup_button: true,
            popup_width: '1000',
            popup_height: '650',
            backgroundColor: '#FFFFFF',
            overrides: {
              'paneProperties.background': '#FFFFFF',
              'paneProperties.backgroundType': 'solid',
            },
            loading_screen: { backgroundColor: '#FFFFFF' },
            // Enable real-time updates
            refresh_interval: 1, // Refresh every second
          })
          if (loadingTimeout) clearTimeout(loadingTimeout)
          setChartLoaded(true)
          return true
        } catch (error) {
          if (loadingTimeout) clearTimeout(loadingTimeout)
          setChartLoaded(true)
          return false
        }
      }

      // Check if TradingView is already available
        if (window.TradingView) {
          // Small delay to ensure container is ready
          setTimeout(() => {
            createWidget()
          }, 100)
        }

        // Create TradingView widget script
        script = document.createElement('script')
        script.src = 'https://s3.tradingview.com/tv.js'
        script.async = true
        script.onload = () => {
          // Wait a bit for TradingView to initialize
          setTimeout(() => {
            if (!createWidget()) {
              // Try again after a longer delay
              setTimeout(() => {
                createWidget()
              }, 500)
            }
          }, 200)
        }
        script.onerror = () => {
          if (loadingTimeout) clearTimeout(loadingTimeout)
          setChartLoaded(true) // Hide loading on error
        }

        // Only append script if it doesn't exist
        const existingScript = document.querySelector('script[src="https://s3.tradingview.com/tv.js"]')
        if (!existingScript) {
          document.body.appendChild(script)
        } else {
          if (window.TradingView) {
            // Script exists and TradingView is loaded, try creating widget
            setTimeout(() => {
              createWidget()
            }, 200)
          }
        }
    }

    // Start initialization
    initChart()

    return () => {
      // Cleanup
      if (loadingTimeout) clearTimeout(loadingTimeout)
      if (widgetRef.current) {
        try {
          if (typeof widgetRef.current.remove === 'function') {
            widgetRef.current.remove()
          }
        } catch (e) {
          // Silently handle errors
        }
        widgetRef.current = null
      }
      if (container) {
        container.innerHTML = ''
      }
    }
  }, [selectedSymbol, timeframe])

  // Update order prices in real-time and update local state immediately
  const updateOrderPrices = useCallback(async () => {
    if (!selectedAccount) return

    try {
      // Use functional state update to get latest orders (avoids stale closure)
      setOrders(prevOrders => {
        const openOrders = prevOrders.filter(o => o.status === 'OPEN')
        if (openOrders.length === 0) {
          return prevOrders
        }
        
        // Get unique symbols from open orders
        const symbolsSet = new Set(openOrders.map(o => o.symbol))
        const symbols = Array.from(symbolsSet).join(',')
        
        // Fetch prices asynchronously
        fetch(`/api/market-data/forex?symbols=${symbols}&t=${Date.now()}`, {
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
          },
        })
        .then(forexResponse => {
          if (!forexResponse.ok) return null
          return forexResponse.json()
        })
        .then(forexData => {
          if (!forexData) return
          
          let prices: { [key: string]: { bid: number; ask: number } } = {}
          
          if (forexData.success && forexData.data) {
            forexData.data.forEach((item: any) => {
              const bid = parseFloat(item.bid || item.price || 0)
              const ask = parseFloat(item.ask || item.price || 0)
              if (bid > 0 && ask > 0) {
                prices[item.symbol] = { bid, ask }
              }
            })
          }
          
          // Fallback to marketInstruments if API fails
          if (Object.keys(prices).length === 0) {
            marketInstruments.forEach((inst) => {
              if (inst.bid > 0 && inst.ask > 0) {
                prices[inst.symbol] = { bid: inst.bid, ask: inst.ask }
              }
            })
          }
          
          if (Object.keys(prices).length === 0) return

          // Update state with new prices using functional update
          setOrders(prevOrders => {
            if (prevOrders.length === 0) return prevOrders
            
            const updatedOrders = prevOrders.map(order => {
              if (order.status !== 'OPEN') return order
              
              const priceData = prices[order.symbol]
              if (!priceData || !priceData.bid || !priceData.ask) {
                return order
              }

              const currentPrice = order.type === 'BUY' ? priceData.bid : priceData.ask
              const contractSize = 100000
              const priceDiff = currentPrice - order.openPrice
              let profit = order.type === 'BUY' 
                ? priceDiff * order.volume * contractSize
                : -priceDiff * order.volume * contractSize
              profit = profit - (order.commission || 0) - (order.swap || 0)

              const roundedCurrentPrice = Number(currentPrice.toFixed(5))
              const roundedProfit = Number(profit.toFixed(2))

              return {
                ...order,
                currentPrice: roundedCurrentPrice,
                profit: roundedProfit,
              }
            })
            
            ordersRef.current = updatedOrders
            setUpdateCounter(prev => prev + 1)
            return updatedOrders
          })
        })
        .catch(() => {
          // Silently handle errors
        })

        return prevOrders // Return unchanged for now, will update when prices arrive
      })
    } catch (error) {
      // Silently handle errors
    }
  }, [selectedAccount, marketInstruments])

  // Check and execute Stop Loss / Take Profit
  const checkStopLossTakeProfit = async () => {
    if (!selectedAccount) return

    // Fetch fresh orders to ensure we have latest data
    const openOrders = orders.filter((o) => o.status === 'OPEN')
    if (openOrders.length === 0) return

    for (const order of openOrders) {
      const instrument = marketInstruments.find((inst) => inst.symbol === order.symbol)
      if (!instrument) continue

      // Use bid for BUY (closing price), ask for SELL (closing price)
      const closePrice = order.type === 'BUY' ? instrument.bid : instrument.ask
      let shouldClose = false
      let closeReason = ''

      // Check Stop Loss
      if (order.stopLoss !== undefined && order.stopLoss > 0) {
        if (order.type === 'BUY' && closePrice <= order.stopLoss) {
          shouldClose = true
          closeReason = 'Stop Loss'
        } else if (order.type === 'SELL' && closePrice >= order.stopLoss) {
          shouldClose = true
          closeReason = 'Stop Loss'
        }
      }

      // Check Take Profit
      if (order.takeProfit !== undefined && order.takeProfit > 0) {
        if (order.type === 'BUY' && closePrice >= order.takeProfit) {
          shouldClose = true
          closeReason = 'Take Profit'
        } else if (order.type === 'SELL' && closePrice <= order.takeProfit) {
          shouldClose = true
          closeReason = 'Take Profit'
        }
      }

      if (shouldClose) {
        try {
          const response = await fetch(`/api/trading/orders/${order._id}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
              closePrice: closePrice,
              closeReason 
            }),
          })

          if (response.ok) {
            // Refresh data
            await fetchOrders()
            await fetchAccountSummary()
          }
        } catch (error) {
          console.error(`Error closing order ${order._id}:`, error)
        }
      }
    }
  }

  const handlePlaceOrder = async () => {
    if (!selectedAccount || !tradeVolume || tradeVolume <= 0) {
      toast.error('Please select an account and enter a valid volume')
      return
    }

    const account = accounts.find((acc) => acc.accountLogin === selectedAccount)
    if (!account) return

    const currentInstrument = marketInstruments.find((inst) => inst.symbol === selectedSymbol)
    if (!currentInstrument) {
      toast.error('Market data not available for selected symbol')
      return
    }

    const openPrice = tradeType === 'BUY' ? currentInstrument.ask : currentInstrument.bid
    const leverage = parseInt(account.leverage.split(':')[1]) || 200

    // Validate SL/TP if provided
    if (stopLoss !== undefined && stopLoss > 0) {
      const pipSize = selectedSymbol.includes('JPY') ? 0.01 : 0.0001
      const minDistance = pipSize * 10 // Minimum 10 pips distance
      
      if (tradeType === 'BUY' && stopLoss >= openPrice - minDistance) {
        toast.warning(`Stop Loss must be at least 10 pips below entry price for BUY orders`)
        return
      }
      if (tradeType === 'SELL' && stopLoss <= openPrice + minDistance) {
        toast.warning(`Stop Loss must be at least 10 pips above entry price for SELL orders`)
        return
      }
    }

    if (takeProfit !== undefined && takeProfit > 0) {
      const pipSize = selectedSymbol.includes('JPY') ? 0.01 : 0.0001
      const minDistance = pipSize * 10 // Minimum 10 pips distance
      
      if (tradeType === 'BUY' && takeProfit <= openPrice + minDistance) {
        toast.warning(`Take Profit must be at least 10 pips above entry price for BUY orders`)
        return
      }
      if (tradeType === 'SELL' && takeProfit >= openPrice - minDistance) {
        toast.warning(`Take Profit must be at least 10 pips below entry price for SELL orders`)
        return
      }
    }

    setPlacingOrder(true) // Show loading state
    try {
      const response = await fetch('/api/trading/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          accountLogin: selectedAccount,
          symbol: selectedSymbol,
          type: tradeType,
          volume: tradeVolume,
          openPrice: openPrice,
          stopLoss: stopLoss && stopLoss > 0 ? stopLoss : undefined,
          takeProfit: takeProfit && takeProfit > 0 ? takeProfit : undefined,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        toast.success('Order placed successfully!')
        setShowOrderModal(false)
        setStopLoss(undefined)
        setTakeProfit(undefined)
        setTradeVolume(0.01)
        setPlacingOrder(false)
        fetchOrders()
        fetchAccountSummary()
      } else {
        toast.error(data.error || 'Failed to place order')
        setPlacingOrder(false)
      }
    } catch (error) {
      console.error('Error placing order:', error)
      toast.error('Failed to place order')
      setPlacingOrder(false)
    }
  }

  const handleCloseOrder = async (orderId: string) => {
    const order = orders.find((o) => o._id === orderId)
    if (!order) return

    const currentInstrument = marketInstruments.find((inst) => inst.symbol === order.symbol)
    if (!currentInstrument) {
      toast.error('Market data not available')
      return
    }

    const closePrice = order.type === 'BUY' ? currentInstrument.bid : currentInstrument.ask

    setClosingOrderId(orderId) // Show loading state for this specific order
    try {
      const response = await fetch(`/api/trading/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ closePrice }),
      })

      const data = await response.json()
      if (response.ok) {
        toast.success('Position closed successfully!')
        setClosingOrderId(null)
        await fetchOrders()
        fetchAccountSummary()
      } else {
        toast.error(data.error || 'Failed to close position')
        setClosingOrderId(null)
      }
    } catch (error) {
      console.error('Error closing order:', error)
      toast.error('Failed to close position')
      setClosingOrderId(null)
    }
  }

  const handleCancelPendingOrder = async (orderId: string) => {
    try {
      const response = await fetch(`/api/trading/pending-orders/${orderId}`, {
        method: 'DELETE',
      })

      const data = await response.json()
      if (response.ok) {
        toast.success('Pending order cancelled successfully!')
        fetchPendingOrders()
      } else {
        toast.error(data.error || 'Failed to cancel pending order')
      }
    } catch (error) {
      console.error('Error cancelling pending order:', error)
      toast.error('Failed to cancel pending order')
    }
  }

  const selectedInstrument = marketInstruments.find((inst) => inst.symbol === selectedSymbol)
  const selectedAccountData = accounts.find((acc) => acc.accountLogin === selectedAccount)
  const leverage = selectedAccountData ? parseInt(selectedAccountData.leverage.split(':')[1]) || 200 : 200
  const isDemoAccount = selectedAccountData?.accountType === 'demo'

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (accounts.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trading Platform</h1>
          <p className="text-gray-600 mt-1">Execute trades and manage your positions</p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
          <p className="text-gray-600 mb-4">You need to create a live trading account first before you can trade.</p>
          <button
            onClick={() => router.push('/dashboard/accounts')}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            Create Live Account
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-gray-50" style={{ top: 0, left: 0, right: 0, bottom: 0 }}>
      {/* Header with Account Metrics */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <div>
              <label className="text-xs text-gray-600">Account</label>
              <select
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
                className={`ml-2 px-3 py-1 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 custom-select-arrow ${
                  isDemoAccount ? 'border-yellow-400 bg-yellow-50' : 'border-gray-300'
                }`}
              >
                {accounts.map((acc) => (
                  <option key={acc._id} value={acc.accountLogin}>
                    {acc.accountLogin} ({acc.currency}) - {acc.accountType === 'live' ? 'LIVE' : 'DEMO'}
                  </option>
                ))}
              </select>
              {isDemoAccount && (
                <p className="ml-2 mt-1 text-xs text-yellow-600 font-semibold">
                  ⚠️ Demo Account - Practice trading with virtual funds
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-6 text-sm">
            <div>
              <span className="text-gray-600">Balance:</span>
              <span className="ml-2 font-semibold text-gray-900">
                ${accountSummary.balance.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Equity:</span>
              <span className="ml-2 font-semibold text-gray-900">
                ${accountSummary.equity.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Margin:</span>
              <span className="ml-2 font-semibold text-gray-900">
                ${accountSummary.margin.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Free Margin:</span>
              <span className="ml-2 font-semibold text-green-600">
                ${accountSummary.freeMargin.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Margin Level:</span>
              <span className="ml-2 font-semibold text-gray-900">
                {accountSummary.marginLevel.toFixed(2)}%
              </span>
            </div>
            <div>
              <span className="text-gray-600">P/L:</span>
              <span className={`ml-2 font-semibold ${accountSummary.floatingPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${accountSummary.floatingPL.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Market Watch */}
        {marketWatchOpen && (
          <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900">Market</h3>
                <button
                  onClick={() => setMarketWatchOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FiX size={18} />
                </button>
              </div>
              {lastMarketUpdate && (
                <div className="flex items-center space-x-2 text-xs mb-3">
                  {getDataFreshness().isLive ? (
                    <>
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      <span className="text-gray-600">Live</span>
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                      <span className="text-gray-500">
                        Updated {Math.floor(getDataFreshness().age / 1000)}s ago
                      </span>
                    </>
                  )}
                </div>
              )}
              {/* Search Bar */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search markets..."
                  value={marketSearchQuery}
                  onChange={(e) => setMarketSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 pl-8 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <FiSearch className="absolute left-2.5 top-2.5 text-gray-400" size={16} />
                {marketSearchQuery && (
                  <button
                    onClick={() => setMarketSearchQuery('')}
                    className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    <FiX size={16} />
                  </button>
                )}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              <div className="p-2 space-y-1">
                {marketInstruments
                  .filter((instrument) => {
                    if (!marketSearchQuery) return true
                    const query = marketSearchQuery.toUpperCase()
                    const symbol = instrument.symbol.toUpperCase()
                    const formatted = formatSymbol(instrument.symbol).toUpperCase()
                    return symbol.includes(query) || formatted.includes(query)
                  })
                  .map((instrument) => {
                  const isSelected = instrument.symbol === selectedSymbol
                  return (
                    <div
                      key={instrument.symbol}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50 border-2 border-blue-500' : 'hover:bg-gray-50 border-2 border-transparent'
                      }`}
                      onClick={() => setSelectedSymbol(instrument.symbol)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {instrument.symbol.length === 6 && (
                            <>
                              <span className="text-base">{getCurrencyFlag(instrument.symbol.substring(0, 3))}</span>
                              <span className="text-base">{getCurrencyFlag(instrument.symbol.substring(3, 6))}</span>
                            </>
                          )}
                          <span className="font-semibold text-sm text-gray-900">
                            {formatSymbol(instrument.symbol)}
                          </span>
                        </div>
                        <span className={`text-xs font-semibold ${
                          instrument.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {instrument.changePercent >= 0 ? '+' : ''}{instrument.changePercent.toFixed(2)}%
                        </span>
                      </div>
                      {isSelected && (
                        <div className="mt-2 space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">BID:</span>
                            <span className="font-semibold text-gray-900">{formatPrice(instrument.symbol, instrument.bid)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">ASK:</span>
                            <span className="font-semibold text-gray-900">{formatPrice(instrument.symbol, instrument.ask)}</span>
                          </div>
                          <div className="flex space-x-2 mt-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                setTradeType('SELL')
                                setShowOrderModal(true)
                              }}
                              className="flex-1 px-3 py-1.5 bg-red-500 text-white text-xs font-semibold rounded hover:bg-red-600 transition-colors"
                            >
                              SELL
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                setTradeType('BUY')
                                setShowOrderModal(true)
                              }}
                              className="flex-1 px-3 py-1.5 bg-green-500 text-white text-xs font-semibold rounded hover:bg-green-600 transition-colors"
                            >
                              BUY
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
                {marketInstruments.filter((instrument) => {
                  if (!marketSearchQuery) return false
                  const query = marketSearchQuery.toUpperCase()
                  const symbol = instrument.symbol.toUpperCase()
                  const formatted = formatSymbol(instrument.symbol).toUpperCase()
                  return symbol.includes(query) || formatted.includes(query)
                }).length === 0 && marketSearchQuery && (
                  <div className="p-4 text-center text-gray-500 text-sm">
                    No markets found matching "{marketSearchQuery}"
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Main Chart Area */}
        <div className="flex-1 flex flex-col overflow-hidden min-h-0">
          {/* Chart Header */}
          <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {!marketWatchOpen && (
                <button
                  onClick={() => setMarketWatchOpen(true)}
                  className="px-2 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
                  title="Show Market Watch"
                >
                  <FiTrendingUp size={18} />
                </button>
              )}
              <h2 className="text-lg font-bold text-gray-900">
                {formatSymbol(selectedSymbol)}
              </h2>
              {selectedInstrument && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-900">
                    O: {formatPrice(selectedSymbol, parseFloat(selectedInstrument.price.toFixed(5)))}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    H: {formatPrice(selectedSymbol, parseFloat((selectedInstrument.price * 1.001).toFixed(5)))}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    L: {formatPrice(selectedSymbol, parseFloat((selectedInstrument.price * 0.999).toFixed(5)))}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    C: {formatPrice(selectedSymbol, parseFloat(selectedInstrument.price.toFixed(5)))}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-xs text-gray-600 font-semibold">Timeframe:</label>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="px-3 py-1 text-xs font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white custom-select-arrow"
              >
                <option value="1m">1 Minute</option>
                <option value="5m">5 Minutes</option>
                <option value="15m">15 Minutes</option>
                <option value="30m">30 Minutes</option>
                <option value="1h">1 Hour</option>
                <option value="4h">4 Hours</option>
                <option value="1d">1 Day</option>
                <option value="1w">1 Week</option>
              </select>
            </div>
          </div>

          {/* Chart */}
          <div className="flex-1 bg-white relative overflow-hidden" style={{ minHeight: '500px', maxHeight: 'calc(100vh - 400px)' }}>
            <div 
              ref={chartContainerRef}
              className="w-full h-full"
              style={{ minHeight: '500px' }}
            />
            {/* Order Lines Overlay - Shows buy/sell orders on chart */}
            {chartLoaded && selectedInstrument && (
              <div className="absolute inset-0 pointer-events-none z-20">
                {orders.filter(o => o.status === 'OPEN' && o.symbol === selectedSymbol).map((order) => {
                  // Calculate position on chart (simplified - would need actual chart coordinates)
                  const priceRange = selectedInstrument.high && selectedInstrument.low 
                    ? selectedInstrument.high - selectedInstrument.low 
                    : selectedInstrument.price * 0.01
                  const pricePosition = selectedInstrument.high && selectedInstrument.low
                    ? ((order.openPrice - selectedInstrument.low) / priceRange) * 100
                    : 50
                  
                  return (
                    <div
                      key={order._id}
                      className="absolute left-0 right-0"
                      style={{
                        top: `${Math.max(5, Math.min(95, 100 - pricePosition))}%`,
                      }}
                    >
                      <div className={`flex items-center ${order.type === 'BUY' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                        {/* Volume on left */}
                        <div className={`px-2 py-1 text-xs font-semibold ${order.type === 'BUY' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                          Vol: {order.volume}
                        </div>
                        {/* Line */}
                        <div className={`flex-1 h-0.5 ${order.type === 'BUY' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        {/* Price on right */}
                        <div className={`px-2 py-1 text-xs font-semibold ${order.type === 'BUY' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                          {formatPrice(order.symbol, order.openPrice)}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
            {!chartLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50/80 rounded-lg z-10">
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-gray-400">Loading chart...</p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Tabs - Always visible */}
          <div className="bg-white border-t border-gray-200 flex-shrink-0 flex flex-col" style={{ maxHeight: '300px' }}>
            <div className="flex border-b border-gray-200 flex-shrink-0">
              {[
                { id: 'positions', label: 'Positions' },
                { id: 'history', label: 'History' },
                { id: 'pending', label: 'Pending Orders' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pt-4" style={{ scrollbarWidth: 'thin', scrollbarColor: '#cbd5e0 #f7fafc', paddingBottom: '2rem' }}>
              {activeTab === 'positions' && (
                <div className="space-y-2 pb-8">
                  {orders.filter((o) => o.status === 'OPEN').length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">No open positions</p>
                  ) : (
                    orders.filter((o) => o.status === 'OPEN').map((order) => (
                      <div
                        key={order._id}
                        className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              order.type === 'BUY' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {order.type}
                            </span>
                            <span className="font-semibold text-sm text-gray-900">{formatSymbol(order.symbol)}</span>
                            <span className="text-xs text-gray-600">Vol: {order.volume}</span>
                          </div>
                          <div className="mt-1 flex items-center space-x-4 text-xs text-gray-600">
                            <span>Open: {formatPrice(order.symbol, order.openPrice)}</span>
                            <span key={`current-${order._id}-${updateCounter}-${Math.round(order.currentPrice * 100000)}`} className="font-semibold text-blue-600">
                              Current: {formatPrice(order.symbol, order.currentPrice)}
                            </span>
                            {order.stopLoss && (
                              <span className="text-xs text-red-600">
                                SL: {formatPrice(order.symbol, order.stopLoss)}
                              </span>
                            )}
                            {order.takeProfit && (
                              <span className="text-xs text-green-600">
                                TP: {formatPrice(order.symbol, order.takeProfit)}
                              </span>
                            )}
                            <span key={`pl-${order._id}-${updateCounter}-${Math.round(order.profit * 100)}`} className={`font-semibold ${order.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              P/L: ${order.profit.toFixed(2)}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleCloseOrder(order._id)}
                          disabled={closingOrderId === order._id}
                          className="px-3 py-1.5 bg-red-500 text-white text-xs font-semibold rounded hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1 min-w-[80px] justify-center"
                        >
                          {closingOrderId === order._id ? (
                            <>
                              <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              <span>Closing...</span>
                            </>
                          ) : (
                            <span>Close</span>
                          )}
                        </button>
                      </div>
                    ))
                  )}
                  {/* Extra spacing at bottom to ensure last card is fully visible */}
                  <div className="h-8"></div>
                </div>
              )}

            {activeTab === 'history' && (
                <div className="space-y-2 pb-4">
                  {closedOrders.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">No closed trades. View complete history on Trading History page.</p>
                  ) : (
                    <>
                      {closedOrders.map((order) => (
                        <div
                          key={order._id}
                          className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                order.type === 'BUY' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {order.type}
                              </span>
                              <span className="font-semibold text-sm text-gray-900">{formatSymbol(order.symbol)}</span>
                              <span className="text-xs text-gray-600">Vol: {order.volume}</span>
                            </div>
                            <span className={`text-xs font-semibold ${order.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              P/L: ${order.profit.toFixed(2)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                            <div>
                              <span className="text-gray-500">Open:</span> {formatPrice(order.symbol, order.openPrice)}
                            </div>
                            <div>
                              <span className="text-gray-500">Close:</span> {order.closePrice ? formatPrice(order.symbol, order.closePrice) : 'N/A'}
                            </div>
                            <div>
                              <span className="text-gray-500">Open Time:</span> {new Date(order.openTime).toLocaleString()}
                            </div>
                            <div>
                              <span className="text-gray-500">Close Time:</span> {order.closeTime ? new Date(order.closeTime).toLocaleString() : 'N/A'}
                            </div>
                          </div>
                        </div>
                      ))}
                      <div className="text-sm text-blue-600 text-center py-4 border-t border-gray-200 pt-4 mt-4 mb-6 px-2">
                        <a href="/dashboard/trading-history" className="hover:underline font-semibold">
                          View complete trading history →
                        </a>
                      </div>
                      {/* Spacer to ensure last card is fully visible */}
                      <div className="h-6"></div>
                    </>
                  )}
                </div>
              )}

              {activeTab === 'pending' && (
                <div className="space-y-2 pb-2">
                  {pendingOrders.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">No pending orders</p>
                  ) : (
                    pendingOrders.map((order) => (
                      <div
                        key={order._id}
                        className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              order.type === 'BUY' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {order.type} {order.orderType}
                            </span>
                            <span className="font-semibold text-sm text-gray-900">{formatSymbol(order.symbol)}</span>
                            <span className="text-xs text-gray-600">Vol: {order.volume}</span>
                          </div>
                          <div className="mt-1 text-xs text-gray-600">
                            Price: {formatPrice(order.symbol, order.price)}
                          </div>
                        </div>
                        <button
                          onClick={() => handleCancelPendingOrder(order._id)}
                          className="px-3 py-1.5 bg-gray-500 text-white text-xs font-semibold rounded hover:bg-gray-600 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Asset Panel */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          <div className={`p-4 border-b ${isDemoAccount ? 'bg-yellow-50 border-yellow-200' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900">← Asset</h3>
              {isDemoAccount && (
                <span className="px-2 py-1 bg-yellow-500 text-white text-xs font-semibold rounded">
                  DEMO
                </span>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Trading Widget */}
            {selectedInstrument && (
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setTradeType('SELL')
                      setShowOrderModal(true)
                    }}
                    className="flex-1 py-3 rounded-lg font-bold text-sm transition-colors bg-red-500 text-white hover:bg-red-600"
                  >
                    SELL {formatPrice(selectedSymbol, selectedInstrument.bid)}
                  </button>
                  <button
                    onClick={() => {
                      setTradeType('BUY')
                      setShowOrderModal(true)
                    }}
                    className="flex-1 py-3 rounded-lg font-bold text-sm transition-colors bg-green-500 text-white hover:bg-green-600"
                  >
                    BUY {formatPrice(selectedSymbol, selectedInstrument.ask)}
                  </button>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    value={tradeVolume}
                    onChange={(e) => setTradeVolume(parseFloat(e.target.value) || 0.01)}
                    min="0.01"
                    step="0.01"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            {/* Asset Details */}
            {selectedInstrument && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Price Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bid:</span>
                      <span className="font-semibold text-gray-900">{formatPrice(selectedSymbol, selectedInstrument.bid)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ask:</span>
                      <span className="font-semibold text-gray-900">{formatPrice(selectedSymbol, selectedInstrument.ask)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Spread:</span>
                      <span className="font-semibold text-gray-900">
                        {formatPrice(selectedSymbol, selectedInstrument.ask - selectedInstrument.bid)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">High:</span>
                      <span className="font-semibold text-green-600">{formatPrice(selectedSymbol, selectedInstrument.high || selectedInstrument.price)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Low:</span>
                      <span className="font-semibold text-red-600">{formatPrice(selectedSymbol, selectedInstrument.low || selectedInstrument.price)}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Performance</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">1D Change:</span>
                      <span className={`font-semibold ${selectedInstrument.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {selectedInstrument.changePercent >= 0 ? '+' : ''}{selectedInstrument.changePercent.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">1D Value:</span>
                      <span className={`font-semibold ${selectedInstrument.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {selectedInstrument.change >= 0 ? '+' : ''}{formatPrice(selectedSymbol, selectedInstrument.change)}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedAccountData && (
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Trading Info</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Leverage:</span>
                        <span className="font-semibold text-gray-900">{selectedAccountData.leverage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Margin Required:</span>
                        <span className="font-semibold text-gray-900">
                          ${calculateMargin(tradeVolume, tradeType === 'BUY' ? selectedInstrument.ask : selectedInstrument.bid, leverage).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Free Margin:</span>
                        <span className="font-semibold text-green-600">
                          ${accountSummary.freeMargin.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Modal */}
      {showOrderModal && selectedInstrument && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {tradeType} {formatSymbol(selectedSymbol)}
              </h3>
              <button
                onClick={() => {
                  setShowOrderModal(false)
                  setStopLoss(undefined)
                  setTakeProfit(undefined)
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <FiX size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Volume (Lots)</label>
                <input
                  type="number"
                  value={tradeVolume}
                  onChange={(e) => setTradeVolume(parseFloat(e.target.value) || 0.01)}
                  min="0.01"
                  step="0.01"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-semibold text-gray-900">
                    {formatPrice(selectedSymbol, tradeType === 'BUY' ? selectedInstrument.ask : selectedInstrument.bid)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Margin Required:</span>
                  <span className="font-semibold text-gray-900">
                    ${calculateMargin(tradeVolume, tradeType === 'BUY' ? selectedInstrument.ask : selectedInstrument.bid, leverage).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Free Margin:</span>
                  <span className="font-semibold text-green-600">
                    ${accountSummary.freeMargin.toFixed(2)}
                  </span>
                </div>
              </div>
              
              {/* Stop Loss */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Stop Loss (Optional)
                </label>
                <input
                  type="number"
                  value={stopLoss || ''}
                  onChange={(e) => setStopLoss(e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="Enter stop loss price"
                  step={selectedSymbol.includes('JPY') ? 0.01 : 0.0001}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {stopLoss && (
                  <p className="text-xs text-gray-500 mt-1">
                    {tradeType === 'BUY' ? 'Will close if price falls to or below' : 'Will close if price rises to or above'} {formatPrice(selectedSymbol, stopLoss)}
                  </p>
                )}
              </div>

              {/* Take Profit */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Take Profit (Optional)
                </label>
                <input
                  type="number"
                  value={takeProfit || ''}
                  onChange={(e) => setTakeProfit(e.target.value ? parseFloat(e.target.value) : undefined)}
                  placeholder="Enter take profit price"
                  step={selectedSymbol.includes('JPY') ? 0.01 : 0.0001}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {takeProfit && (
                  <p className="text-xs text-gray-500 mt-1">
                    {tradeType === 'BUY' ? 'Will close if price rises to or above' : 'Will close if price falls to or below'} {formatPrice(selectedSymbol, takeProfit)}
                  </p>
                )}
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={placingOrder}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 ${
                    tradeType === 'BUY' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'
                  }`}
                >
                  {placingOrder ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Placing Order...</span>
                    </>
                  ) : (
                    <span>{tradeType} {formatSymbol(selectedSymbol)}</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Toast />
    </div>
  )
}
