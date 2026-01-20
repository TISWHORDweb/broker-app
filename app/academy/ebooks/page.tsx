import Link from 'next/link'
import { FiDownload, FiFileText, FiBook } from 'react-icons/fi'

export default function EBooks() {
  const ebooks = [
    {
      title: 'Complete Guide to Forex Trading',
      description: 'A comprehensive guide covering everything from basics to advanced trading strategies.',
      pages: '250',
      format: 'PDF'
    },
    {
      title: 'Technical Analysis Handbook',
      description: 'Master technical analysis with this detailed handbook covering all major indicators and patterns.',
      pages: '180',
      format: 'PDF'
    },
    {
      title: 'Risk Management Essentials',
      description: 'Learn how to protect your capital and manage risk effectively in your trading journey.',
      pages: '120',
      format: 'PDF'
    },
    {
      title: 'Trading Psychology Guide',
      description: 'Understand the psychological aspects of trading and develop the right mindset for success.',
      pages: '150',
      format: 'PDF'
    },
    {
      title: 'Cryptocurrency Trading Guide',
      description: 'Everything you need to know about trading cryptocurrencies and digital assets.',
      pages: '200',
      format: 'PDF'
    },
    {
      title: 'Advanced Trading Strategies',
      description: 'Explore advanced trading strategies used by professional traders to maximize profits.',
      pages: '220',
      format: 'PDF'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">E-Books</h1>
          <p className="text-xl text-blue-100">
            Download free e-books covering various aspects of trading and market analysis.
          </p>
        </div>
      </section>

      {/* E-Books Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Free E-Books</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ebooks.map((ebook, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-blue-500 h-48 flex items-center justify-center">
                  <FiBook className="text-white" size={64} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-blue-500">{ebook.title}</h3>
                  <p className="text-gray-600 mb-4">{ebook.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span>{ebook.pages} pages</span>
                    <span>{ebook.format}</span>
                  </div>
                  <Link href="#" className="btn-primary block text-center">
                    <FiDownload className="inline mr-2" />
                    Download Free
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Why Download Our E-Books?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiFileText className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Comprehensive Content</h3>
              <p className="text-gray-600">
                In-depth coverage of trading topics written by experienced traders and market analysts.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiDownload className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Free Downloads</h3>
              <p className="text-gray-600">
                All our e-books are completely free to download. No registration required for most books.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiBook className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Learn at Your Pace</h3>
              <p className="text-gray-600">
                Study at your own convenience. Download and read whenever you have time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Learning Today</h2>
          <p className="text-xl mb-8 text-blue-100">
            Download our free e-books and enhance your trading knowledge.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}






