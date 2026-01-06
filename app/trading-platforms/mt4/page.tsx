import Link from 'next/link'
import { FiDownload, FiSmartphone, FiMonitor, FiCheckCircle } from 'react-icons/fi'

export default function MT4() {
  const features = [
    'Advanced charting with 30+ technical indicators',
    'Expert Advisors (EAs) for automated trading',
    'Multiple order types and execution modes',
    'Real-time market quotes and news',
    'Customizable interface and layouts',
    'Mobile trading apps for iOS and Android',
    'One-click trading functionality',
    'Multi-language support'
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">MetaTrader 4 (MT4)</h1>
            <p className="text-xl text-blue-100 mb-8">
              The world's most popular trading platform. Trade forex, indices, commodities, and more with advanced tools and features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 text-center">
                <FiDownload className="inline mr-2" />
                Download MT4
              </Link>
              <Link href="/signup" className="btn-secondary-white text-center">
                Open Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">MT4 Features</h2>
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
          <h2 className="text-4xl font-bold mb-12 text-center">Choose Your Platform</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMonitor className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Desktop Platform</h3>
              <p className="text-gray-600 mb-4">
                Download MT4 for Windows or Mac. Full-featured platform with all advanced tools.
              </p>
              <Link href="#" className="btn-primary">
                Download Desktop
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiSmartphone className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Mobile App</h3>
              <p className="text-gray-600 mb-4">
                Trade on the go with MT4 mobile apps for iOS and Android devices.
              </p>
              <div className="flex flex-col gap-2">
                <Link href="#" className="btn-primary text-sm">
                  Download for iOS
                </Link>
                <Link href="#" className="btn-primary text-sm">
                  Download for Android
                </Link>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMonitor className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">WebTrader</h3>
              <p className="text-gray-600 mb-4">
                Trade directly from your browser. No download required, works on any device.
              </p>
              <Link href="/trading-platforms/webtrader" className="btn-primary">
                Launch WebTrader
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Technical Specifications</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-blue-500">System Requirements</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Windows 7/8/10/11 or macOS 10.12+</li>
                  <li>• 512 MB RAM minimum</li>
                  <li>• 50 MB free disk space</li>
                  <li>• Internet connection</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4 text-blue-500">Trading Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• 9 timeframes (M1 to MN1)</li>
                  <li>• 30+ built-in indicators</li>
                  <li>• 24 analytical objects</li>
                  <li>• Unlimited charts</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Trading with MT4</h2>
          <p className="text-xl mb-8 text-blue-100">
            Download MT4 and open your trading account to start trading today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#" className="btn-primary bg-white text-blue-500 hover:bg-gray-100">
              Download MT4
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

