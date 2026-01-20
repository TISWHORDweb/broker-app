/**
 * Trading utility functions for order execution, P/L calculation, and margin management
 */

/**
 * Calculate margin required for an order
 */
export function calculateMargin(
  volume: number,
  price: number,
  leverage: number
): number {
  const contractSize = 100000 // Standard lot size
  return (volume * contractSize * price) / leverage
}

/**
 * Calculate profit/loss for an order
 * For JPY pairs: pip size is 0.01, for others: 0.0001
 */
export function calculateProfitLoss(
  orderType: 'BUY' | 'SELL',
  openPrice: number,
  currentPrice: number,
  volume: number,
  symbol: string,
  commission: number = 0,
  swap: number = 0
): number {
  const contractSize = 100000
  const priceDiff = currentPrice - openPrice
  let profit = 0

  if (orderType === 'BUY') {
    profit = priceDiff * volume * contractSize
  } else {
    profit = -priceDiff * volume * contractSize
  }

  // For JPY pairs, the calculation is the same but pip value differs
  // The formula (priceDiff * volume * contractSize) works for all pairs
  // because priceDiff already accounts for the actual price movement
  
  return profit - commission - swap
}

/**
 * Calculate pip value (for forex pairs)
 */
export function calculatePipValue(
  symbol: string,
  volume: number,
  price: number
): number {
  const contractSize = 100000
  const pipSize = symbol.includes('JPY') ? 0.01 : 0.0001
  return (contractSize * volume * pipSize) / price
}

/**
 * Check if pending order should be executed
 */
export function shouldExecutePendingOrder(
  orderType: 'LIMIT' | 'STOP',
  orderDirection: 'BUY' | 'SELL',
  orderPrice: number,
  currentBid: number,
  currentAsk: number
): boolean {
  if (orderType === 'LIMIT') {
    // Buy limit: execute when price falls to or below limit price
    // Sell limit: execute when price rises to or above limit price
    if (orderDirection === 'BUY') {
      return currentAsk <= orderPrice
    } else {
      return currentBid >= orderPrice
    }
  } else {
    // Stop order
    // Buy stop: execute when price rises to or above stop price
    // Sell stop: execute when price falls to or below stop price
    if (orderDirection === 'BUY') {
      return currentAsk >= orderPrice
    } else {
      return currentBid <= orderPrice
    }
  }
}

/**
 * Format price based on symbol type
 */
export function formatPrice(symbol: string, price: number): string {
  if (symbol === 'XAUUSD' || symbol === 'XAU/USD') {
    // Gold - 2 decimal places
    return price.toFixed(2)
  }
  if (symbol.includes('JPY') || symbol.length === 6) {
    // Forex pairs - 5 decimal places (or 3 for JPY pairs)
    return symbol.includes('JPY') 
      ? price.toFixed(3)
      : price.toFixed(5)
  } else {
    // Stocks, crypto, commodities - 2 decimal places
    return price.toFixed(2)
  }
}

/**
 * Validate order parameters
 */
export function validateOrder(
  volume: number,
  price: number,
  freeMargin: number,
  leverage: number
): { valid: boolean; error?: string } {
  if (volume < 0.01) {
    return { valid: false, error: 'Volume must be at least 0.01' }
  }

  if (price <= 0) {
    return { valid: false, error: 'Price must be greater than 0' }
  }

  const marginRequired = calculateMargin(volume, price, leverage)
  if (marginRequired > freeMargin) {
    return {
      valid: false,
      error: `Insufficient margin. Required: ${marginRequired.toFixed(2)}, Available: ${freeMargin.toFixed(2)}`,
    }
  }

  return { valid: true }
}


