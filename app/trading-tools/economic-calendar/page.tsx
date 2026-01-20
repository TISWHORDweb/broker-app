import Link from 'next/link'
import { FiCalendar, FiTrendingUp, FiAlertCircle } from 'react-icons/fi'

export default function EconomicCalendar() {
  const events = [
    { time: '08:00', country: 'EUR', event: 'German CPI (MoM)', impact: 'High', previous: '0.1%', forecast: '0.2%' },
    { time: '10:00', country: 'GBP', event: 'UK GDP (QoQ)', impact: 'High', previous: '0.5%', forecast: '0.6%' },
    { time: '13:30', country: 'USD', event: 'US Non-Farm Payrolls', impact: 'High', previous: '200K', forecast: '180K' },
    { time: '13:30', country: 'USD', event: 'US Unemployment Rate', impact: 'High', previous: '3.7%', forecast: '3.8%' },
    { time: '15:00', country: 'USD', event: 'ISM Manufacturing PMI', impact: 'Medium', previous: '52.0', forecast: '52.5' },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Economic Calendar</h1>
          <p className="text-xl text-blue-100">
            Stay informed about important economic events and announcements that can impact the markets.
          </p>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-4xl font-bold">Today's Economic Events</h2>
            <div className="flex items-center space-x-2">
              <FiCalendar className="text-blue-500" size={24} />
              <span className="text-gray-600">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

          {/* Impact Legend */}
          <div className="mb-6 flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-600">High Impact</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-sm text-gray-600">Medium Impact</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm text-gray-600">Low Impact</span>
            </div>
          </div>

          {/* Events Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-3 text-left">Time</th>
                  <th className="border border-gray-300 px-4 py-3 text-left">Country</th>
                  <th className="border border-gray-300 px-4 py-3 text-left">Event</th>
                  <th className="border border-gray-300 px-4 py-3 text-left">Impact</th>
                  <th className="border border-gray-300 px-4 py-3 text-left">Previous</th>
                  <th className="border border-gray-300 px-4 py-3 text-left">Forecast</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event, index) => (
                  <tr key={index} className="hover:bg-blue-50 transition-colors">
                    <td className="border border-gray-300 px-4 py-3 font-semibold">{event.time}</td>
                    <td className="border border-gray-300 px-4 py-3">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-semibold">
                        {event.country}
                      </span>
                    </td>
                    <td className="border border-gray-300 px-4 py-3">{event.event}</td>
                    <td className="border border-gray-300 px-4 py-3">
                      <span className={`px-2 py-1 rounded text-sm font-semibold ${
                        event.impact === 'High' ? 'bg-red-100 text-red-700' :
                        event.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {event.impact}
                      </span>
                    </td>
                    <td className="border border-gray-300 px-4 py-3">{event.previous}</td>
                    <td className="border border-gray-300 px-4 py-3 font-semibold text-blue-500">{event.forecast}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Why Monitor Economic Events?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiTrendingUp className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Market Volatility</h3>
              <p className="text-gray-600">
                Economic announcements often cause significant market movements. Stay ahead by knowing when they occur.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiAlertCircle className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Risk Management</h3>
              <p className="text-gray-600">
                Plan your trades around high-impact events to avoid unexpected volatility and manage risk better.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiCalendar className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Trading Opportunities</h3>
              <p className="text-gray-600">
                Economic events create trading opportunities. Use our calendar to identify potential market movements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Trading with Market Insights</h2>
          <p className="text-xl mb-8 text-blue-100">
            Open your account and access our full economic calendar with real-time updates.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account
          </Link>
        </div>
      </section>
    </div>
  )
}






