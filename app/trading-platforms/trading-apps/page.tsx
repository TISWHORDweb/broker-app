import Link from 'next/link'
import { FiSmartphone, FiTablet, FiCheckCircle, FiDownload } from 'react-icons/fi'

export default function TradingApps() {
  const features = [
    'Trade on the go from anywhere',
    'Real-time quotes and charts',
    'Full account management',
    'One-tap trading',
    'Push notifications for price alerts',
    'Secure login with biometric authentication',
    'View trading history and statements',
    'Deposit and withdraw funds'
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">Trading Apps</h1>
            <p className="text-xl text-blue-100 mb-8">
              Trade forex, indices, commodities, and cryptos from your mobile device. Available for iOS and Android.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 text-center">
                <FiDownload className="inline mr-2" />
                Download for iOS
              </Link>
              <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 text-center">
                <FiDownload className="inline mr-2" />
                Download for Android
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Mobile Trading Features</h2>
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

      {/* Platform Options */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Available Platforms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiSmartphone className="text-blue-500" size={40} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-blue-500">MT4 Mobile App</h3>
              <p className="text-gray-600 mb-6 text-center">
                Full-featured MT4 platform optimized for mobile devices. Trade with all the tools you need on your smartphone or tablet.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold">iOS</span>
                  <Link href="#" className="text-blue-500 hover:underline">
                    Download from App Store →
                  </Link>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-semibold">Android</span>
                  <Link href="#" className="text-blue-500 hover:underline">
                    Download from Google Play →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiTablet className="text-blue-500" size={40} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center text-blue-500">WebTrader Mobile</h3>
              <p className="text-gray-600 mb-6 text-center">
                Access WebTrader from your mobile browser. No app installation required - trade directly from your phone's browser.
              </p>
              <div className="text-center">
                <Link href="/trading-platforms/webtrader" className="btn-primary">
                  Launch WebTrader
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Screenshots/Features */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Why Trade on Mobile?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiSmartphone className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Trade Anywhere</h3>
              <p className="text-gray-600">
                Monitor markets and execute trades from anywhere in the world, whether you're at home, in the office, or traveling.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Never Miss Opportunities</h3>
              <p className="text-gray-600">
                Receive instant price alerts and notifications so you never miss important market movements or trading opportunities.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiDownload className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Easy to Use</h3>
              <p className="text-gray-600">
                Intuitive mobile interface designed for touch screens. Place trades with just a few taps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">System Requirements</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-blue-500">iOS Requirements</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• iOS 12.0 or later</li>
                  <li>• iPhone, iPad, or iPod touch</li>
                  <li>• Internet connection</li>
                  <li>• Available on App Store</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-blue-500">Android Requirements</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Android 5.0 or later</li>
                  <li>• Smartphone or tablet</li>
                  <li>• Internet connection</li>
                  <li>• Available on Google Play</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Trading on Mobile</h2>
          <p className="text-xl mb-8 text-blue-100">
            Download our mobile app and trade on the go. Available for iOS and Android.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100">
              Download for iOS
            </Link>
            <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100">
              Download for Android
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

