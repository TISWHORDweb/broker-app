import Link from 'next/link'
import { FiGlobe, FiCheckCircle, FiArrowRight } from 'react-icons/fi'

export default function Webtrader() {
  const features = [
    'No download required - trade from any browser',
    'Full MT4 functionality in your web browser',
    'Access from any device - Windows, Mac, Linux',
    'Real-time quotes and advanced charting',
    'One-click trading and order management',
    'Secure and encrypted connection',
    'Automatic updates - always latest version',
    'Works on tablets and mobile browsers'
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">WebTrader</h1>
            <p className="text-xl text-blue-100 mb-8">
              Trade directly from your web browser. No installation required - access your trading account from anywhere.
            </p>
            <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
              <FiGlobe className="inline mr-2" />
              Launch WebTrader
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">WebTrader Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start">
                <FiCheckCircle className="text-blue-500 mr-3 mt-1 flex-shrink-0" size={24} />
                <p className="text-gray-700 text-lg">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose WebTrader?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiGlobe className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Universal Access</h3>
              <p className="text-gray-600">
                Access your trading account from any computer or device with an internet connection and web browser.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">No Installation</h3>
              <p className="text-gray-600">
                Start trading immediately without downloading or installing any software. Perfect for shared computers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiArrowRight className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Always Updated</h3>
              <p className="text-gray-600">
                Always use the latest version with automatic updates. No need to manually update the platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">How to Use WebTrader</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Open Your Account</h3>
                  <p className="text-gray-600">
                    Sign up for a trading account with FXTraders if you haven't already.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Login to WebTrader</h3>
                  <p className="text-gray-600">
                    Click "Launch WebTrader" and enter your account credentials to access the platform.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Start Trading</h3>
                  <p className="text-gray-600">
                    View charts, analyze markets, and place trades directly from your browser.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Trade?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Launch WebTrader and start trading from your browser today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100">
              Launch WebTrader
            </Link>
            <Link href="/signup" className="btn-secondary-white">
              Open Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

