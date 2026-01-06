import Link from 'next/link'
import { FiGrid, FiDollarSign, FiPercent, FiTrendingUp, FiBarChart2 } from 'react-icons/fi'

export default function Calculators() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Trading Calculators</h1>
          <p className="text-xl text-blue-100">
            Use our professional trading calculators to plan your trades and manage risk effectively.
          </p>
        </div>
      </section>

      {/* Calculators Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Available Calculators</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Pip Calculator */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiGrid className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Pip Calculator</h3>
              <p className="text-gray-600 mb-4">
                Calculate the value of a pip for different currency pairs and lot sizes.
              </p>
              <Link href="/trading-tools/calculators/pip" className="text-blue-500 hover:underline font-semibold">
                Use Calculator →
              </Link>
            </div>

            {/* Margin Calculator */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiDollarSign className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Margin Calculator</h3>
              <p className="text-gray-600 mb-4">
                Calculate the required margin for your trading positions based on leverage.
              </p>
              <Link href="/trading-tools/calculators/margin" className="text-blue-500 hover:underline font-semibold">
                Use Calculator →
              </Link>
            </div>

            {/* Profit Calculator */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiTrendingUp className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Profit Calculator</h3>
              <p className="text-gray-600 mb-4">
                Calculate potential profit or loss for your trading positions.
              </p>
              <Link href="/trading-tools/calculators/profit" className="text-blue-500 hover:underline font-semibold">
                Use Calculator →
              </Link>
            </div>

            {/* Position Size Calculator */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiPercent className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Position Size Calculator</h3>
              <p className="text-gray-600 mb-4">
                Determine the optimal position size based on your risk tolerance.
              </p>
              <Link href="/trading-tools/calculators/position-size" className="text-blue-500 hover:underline font-semibold">
                Use Calculator →
              </Link>
            </div>

            {/* Currency Converter */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiDollarSign className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Currency Converter</h3>
              <p className="text-gray-600 mb-4">
                Convert between different currencies with real-time exchange rates.
              </p>
              <Link href="/trading-tools/calculators/currency-converter" className="text-blue-500 hover:underline font-semibold">
                Use Calculator →
              </Link>
            </div>

            {/* Fibonacci Calculator */}
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiTrendingUp className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Fibonacci Calculator</h3>
              <p className="text-gray-600 mb-4">
                Calculate Fibonacci retracement and extension levels for technical analysis.
              </p>
              <Link href="/trading-tools/calculators/fibonacci" className="text-blue-500 hover:underline font-semibold">
                Use Calculator →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Why Use Our Calculators?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Accurate Calculations</h3>
              <p className="text-gray-600">
                Get precise calculations for pips, margins, profits, and position sizes to make informed trading decisions.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Risk Management</h3>
              <p className="text-gray-600">
                Plan your trades effectively by calculating risk-reward ratios and position sizes before entering the market.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Time Saving</h3>
              <p className="text-gray-600">
                Save time with instant calculations instead of manual computations for complex trading scenarios.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Free to Use</h3>
              <p className="text-gray-600">
                All our trading calculators are completely free to use for all traders, whether you have an account or not.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Trading with Confidence</h2>
          <p className="text-xl mb-8 text-blue-100">
            Use our calculators to plan your trades and open your account today.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account
          </Link>
        </div>
      </section>
    </div>
  )
}

