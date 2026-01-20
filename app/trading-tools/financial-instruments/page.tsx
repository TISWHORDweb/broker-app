import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

export default function FinancialInstruments() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Financial Instruments</h1>
          <p className="text-xl text-blue-100">
            Trade a wide range of financial instruments with competitive spreads and fast execution.
          </p>
        </div>
      </section>

      {/* Forex Section */}
      <section className="section-padding bg-white" id="forex">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-6">Forex Trading</h2>
          <p className="text-lg text-gray-600 mb-8">
            Trade the world's largest financial market with over 50 currency pairs including majors, minors, and exotics.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">Major Pairs</h3>
              <ul className="space-y-2 text-gray-700">
                <li>EUR/USD - Spread from 0.1 pips</li>
                <li>GBP/USD - Spread from 0.2 pips</li>
                <li>USD/JPY - Spread from 0.1 pips</li>
                <li>USD/CHF - Spread from 0.2 pips</li>
                <li>AUD/USD - Spread from 0.2 pips</li>
                <li>USD/CAD - Spread from 0.2 pips</li>
                <li>NZD/USD - Spread from 0.3 pips</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">Minor Pairs</h3>
              <ul className="space-y-2 text-gray-700">
                <li>EUR/GBP - Spread from 0.3 pips</li>
                <li>EUR/JPY - Spread from 0.3 pips</li>
                <li>GBP/JPY - Spread from 0.4 pips</li>
                <li>AUD/JPY - Spread from 0.4 pips</li>
                <li>EUR/AUD - Spread from 0.4 pips</li>
                <li>GBP/AUD - Spread from 0.5 pips</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4 text-blue-500">Exotic Pairs</h3>
            <p className="text-gray-700 mb-4">
              Trade exotic currency pairs including USD/ZAR, USD/TRY, EUR/TRY, and more with competitive spreads.
            </p>
          </div>
        </div>
      </section>

      {/* Indices Section */}
      <section className="section-padding bg-gray-50" id="indices">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-6">Stock Indices</h2>
          <p className="text-lg text-gray-600 mb-8">
            Trade the world's leading stock indices with leverage and competitive spreads.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">US Indices</h3>
              <ul className="space-y-2 text-gray-700">
                <li>S&P 500 (SPX500)</li>
                <li>NASDAQ 100 (NAS100)</li>
                <li>Dow Jones (US30)</li>
                <li>Russell 2000 (RUT)</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">European Indices</h3>
              <ul className="space-y-2 text-gray-700">
                <li>FTSE 100 (UK100)</li>
                <li>DAX 40 (GER40)</li>
                <li>CAC 40 (FRA40)</li>
                <li>Euro Stoxx 50 (EUSTX50)</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">Asian Indices</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Nikkei 225 (JPN225)</li>
                <li>Hang Seng (HK50)</li>
                <li>ASX 200 (AUS200)</li>
                <li>Shanghai Composite</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Commodities Section */}
      <section className="section-padding bg-white" id="commodities">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-6">Commodities</h2>
          <p className="text-lg text-gray-600 mb-8">
            Trade precious metals, energy products, and agricultural commodities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">Precious Metals</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Gold (XAU/USD) - Spread from $0.20</li>
                <li>Silver (XAG/USD) - Spread from $0.03</li>
                <li>Platinum (XPT/USD)</li>
                <li>Palladium (XPD/USD)</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">Energy</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Crude Oil (WTI) - Spread from $0.03</li>
                <li>Brent Crude Oil - Spread from $0.03</li>
                <li>Natural Gas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cryptocurrencies Section */}
      <section className="section-padding bg-gray-50" id="crypto">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-6">Cryptocurrencies</h2>
          <p className="text-lg text-gray-600 mb-8">
            Trade popular cryptocurrencies with leverage and 24/7 availability.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Bitcoin</h3>
              <p className="text-gray-600">BTC/USD</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Ethereum</h3>
              <p className="text-gray-600">ETH/USD</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Litecoin</h3>
              <p className="text-gray-600">LTC/USD</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Ripple</h3>
              <p className="text-gray-600">XRP/USD</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Trading Today</h2>
          <p className="text-xl mb-8 text-blue-100">
            Open your account and access all these financial instruments with competitive spreads.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account <FiArrowRight className="inline ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}






