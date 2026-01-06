import Link from 'next/link'
import { FiCalendar, FiArrowRight } from 'react-icons/fi'

export default function News() {
  const newsItems = [
    {
      title: 'FXTraders Launches New Mobile Trading App',
      date: '2024-01-10',
      excerpt: 'We are excited to announce the launch of our new mobile trading app with enhanced features and improved user experience.',
      category: 'Company News'
    },
    {
      title: 'New Trading Instruments Added to Platform',
      date: '2024-01-05',
      excerpt: 'FXTraders has added 50 new trading instruments including cryptocurrencies and exotic currency pairs.',
      category: 'Trading Updates'
    },
    {
      title: 'Partnership with Leading Technology Provider',
      date: '2024-01-01',
      excerpt: 'We have partnered with a leading technology provider to enhance our trading platform infrastructure.',
      category: 'Company News'
    },
    {
      title: 'Holiday Trading Schedule Announcement',
      date: '2023-12-20',
      excerpt: 'Please be informed about our trading schedule during the holiday season. Some markets will have adjusted hours.',
      category: 'Trading Updates'
    },
    {
      title: 'New Educational Resources Available',
      date: '2023-12-15',
      excerpt: 'We have added new educational resources including video tutorials and trading guides to help you improve your trading skills.',
      category: 'Education'
    },
    {
      title: 'System Maintenance Scheduled',
      date: '2023-12-10',
      excerpt: 'Scheduled maintenance will be performed to improve platform performance and add new features.',
      category: 'System Updates'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">News & Updates</h1>
          <p className="text-xl text-blue-100">
            Stay informed about the latest news, updates, and announcements from FXTraders.
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map((item, index) => (
              <article key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {item.category}
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      <FiCalendar className="mr-1" size={14} />
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold mb-3 text-gray-900">{item.title}</h2>
                  <p className="text-gray-600 mb-4">{item.excerpt}</p>
                  <Link href="#" className="text-blue-500 hover:underline font-semibold flex items-center">
                    Read More <FiArrowRight className="ml-1" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md text-center">
            <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-gray-600 mb-6">
              Get the latest news and updates delivered directly to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

