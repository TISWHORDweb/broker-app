import Link from 'next/link'
import { FiBarChart2, FiTrendingUp, FiFileText } from 'react-icons/fi'

export default function MarketAnalysis() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Market Analysis</h1>
          <p className="text-xl text-blue-100">
            Get expert market analysis and insights to make informed trading decisions.
          </p>
        </div>
      </section>

      {/* Analysis Types */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Types of Market Analysis</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiBarChart2 className="text-blue-500" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-500">Technical Analysis</h3>
              <p className="text-gray-600 mb-4">
                Our technical analysts use chart patterns, indicators, and price action to identify trading opportunities.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Support and resistance levels</li>
                <li>Trend analysis</li>
                <li>Chart patterns</li>
                <li>Technical indicators</li>
                <li>Fibonacci retracements</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiFileText className="text-blue-500" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-500">Fundamental Analysis</h3>
              <p className="text-gray-600 mb-4">
                Our fundamental analysts examine economic data, news events, and market sentiment to predict price movements.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Economic indicators</li>
                <li>Central bank policies</li>
                <li>Geopolitical events</li>
                <li>Market sentiment</li>
                <li>Corporate earnings</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Analysis */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Daily Market Analysis</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-blue-500">EUR/USD Analysis</h3>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span>
              </div>
              <p className="text-gray-700 mb-4">
                The EUR/USD pair is currently trading near the 1.0850 level. Technical indicators suggest a potential 
                bullish breakout if price breaks above the 1.0900 resistance level. Key support is found at 1.0800.
              </p>
              <div className="flex items-center space-x-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Bullish
                </span>
                <span className="text-gray-600">Target: 1.0950 | Stop Loss: 1.0800</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-blue-500">Gold (XAU/USD) Analysis</h3>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span>
              </div>
              <p className="text-gray-700 mb-4">
                Gold prices are consolidating around $2,050. The precious metal is showing strength amid geopolitical 
                tensions. A break above $2,060 could trigger further gains toward $2,080.
              </p>
              <div className="flex items-center space-x-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Bullish
                </span>
                <span className="text-gray-600">Target: $2,080 | Stop Loss: $2,030</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-blue-500">S&P 500 Analysis</h3>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span>
              </div>
              <p className="text-gray-700 mb-4">
                The S&P 500 index is showing signs of a potential correction after reaching new highs. 
                Traders should watch for a break below 4,500 for confirmation of a bearish trend.
              </p>
              <div className="flex items-center space-x-4">
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Neutral
                </span>
                <span className="text-gray-600">Watch for break below 4,500</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Reports */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Weekly Market Reports</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <FiTrendingUp className="text-blue-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Weekly Outlook</h3>
              <p className="text-gray-600 mb-4">
                Get a comprehensive overview of the week ahead with key events and market expectations.
              </p>
              <Link href="#" className="text-blue-500 hover:underline font-semibold">
                Read Report →
              </Link>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <FiBarChart2 className="text-blue-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Technical Review</h3>
              <p className="text-gray-600 mb-4">
                Detailed technical analysis of major currency pairs and indices with chart analysis.
              </p>
              <Link href="#" className="text-blue-500 hover:underline font-semibold">
                Read Report →
              </Link>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <FiFileText className="text-blue-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Fundamental Review</h3>
              <p className="text-gray-600 mb-4">
                Analysis of economic data, central bank decisions, and their impact on markets.
              </p>
              <Link href="#" className="text-blue-500 hover:underline font-semibold">
                Read Report →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Access Expert Market Analysis</h2>
          <p className="text-xl mb-8 text-blue-100">
            Open your account and get daily market analysis from our team of expert traders.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account
          </Link>
        </div>
      </section>
    </div>
  )
}






