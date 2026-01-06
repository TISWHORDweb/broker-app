import Link from 'next/link'
import { FiTrendingUp, FiTrendingDown, FiArrowRight } from 'react-icons/fi'

export default function DailyTradingSignals() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Daily Trading Signals</h1>
          <p className="text-xl text-blue-100">
            Get professional trading signals delivered daily to help you make informed trading decisions.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-6 text-center">Why Use Our Trading Signals?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingUp className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Analysis</h3>
              <p className="text-gray-600">
                Signals based on comprehensive technical and fundamental analysis by our expert traders.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingDown className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Risk Management</h3>
              <p className="text-gray-600">
                Each signal includes entry, stop-loss, and take-profit levels for proper risk management.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiArrowRight className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Daily Updates</h3>
              <p className="text-gray-600">
                Receive fresh trading signals every day covering major currency pairs and indices.
              </p>
            </div>
          </div>

          {/* Sample Signals */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6">Today's Trading Signals</h3>
            
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-blue-500">EUR/USD</h4>
                    <p className="text-gray-600">Buy Signal</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    BUY
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Entry Price</p>
                    <p className="font-semibold">1.0850</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Stop Loss</p>
                    <p className="font-semibold">1.0800</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Take Profit</p>
                    <p className="font-semibold">1.0950</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Risk/Reward</p>
                    <p className="font-semibold">1:2</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-blue-500">GBP/USD</h4>
                    <p className="text-gray-600">Sell Signal</p>
                  </div>
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                    SELL
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Entry Price</p>
                    <p className="font-semibold">1.2650</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Stop Loss</p>
                    <p className="font-semibold">1.2700</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Take Profit</p>
                    <p className="font-semibold">1.2550</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Risk/Reward</p>
                    <p className="font-semibold">1:2</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-blue-500">Gold (XAU/USD)</h4>
                    <p className="text-gray-600">Buy Signal</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    BUY
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Entry Price</p>
                    <p className="font-semibold">$2,050</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Stop Loss</p>
                    <p className="font-semibold">$2,030</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Take Profit</p>
                    <p className="font-semibold">$2,090</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Risk/Reward</p>
                    <p className="font-semibold">1:2</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-blue-500">How to Access Trading Signals</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Open a trading account with FXTraders</li>
              <li>Verify your account and complete the registration process</li>
              <li>Access the trading signals section in your account dashboard</li>
              <li>Receive daily signals via email or directly in your account</li>
            </ol>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Get Started with Trading Signals</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of traders who use our daily signals to improve their trading performance.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account <FiArrowRight className="inline ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}

