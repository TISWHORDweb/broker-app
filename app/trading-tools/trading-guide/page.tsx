import Link from 'next/link'
import { FiBook, FiCheckCircle, FiArrowRight } from 'react-icons/fi'

export default function TradingGuide() {
  const guides = [
    {
      title: 'Getting Started with Forex Trading',
      description: 'Learn the basics of forex trading, including how currency pairs work and how to place your first trade.',
      topics: ['What is Forex?', 'Currency Pairs Explained', 'How to Read Quotes', 'Placing Your First Trade']
    },
    {
      title: 'Risk Management Strategies',
      description: 'Master the art of risk management to protect your capital and improve your trading performance.',
      topics: ['Position Sizing', 'Stop Loss Orders', 'Risk-Reward Ratios', 'Money Management Rules']
    },
    {
      title: 'Technical Analysis Basics',
      description: 'Understand chart patterns, indicators, and technical analysis tools used by professional traders.',
      topics: ['Chart Types', 'Support & Resistance', 'Trend Lines', 'Technical Indicators']
    },
    {
      title: 'Fundamental Analysis Guide',
      description: 'Learn how economic data, news events, and central bank policies affect currency prices.',
      topics: ['Economic Indicators', 'Interest Rates', 'Inflation & GDP', 'Market Sentiment']
    },
    {
      title: 'Trading Psychology',
      description: 'Develop the right mindset and emotional control needed for successful trading.',
      topics: ['Emotional Control', 'Trading Discipline', 'Dealing with Losses', 'Building Confidence']
    },
    {
      title: 'Advanced Trading Strategies',
      description: 'Explore advanced trading strategies including scalping, swing trading, and position trading.',
      topics: ['Scalping Strategies', 'Swing Trading', 'Position Trading', 'Algorithmic Trading']
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Trading Guide</h1>
          <p className="text-xl text-blue-100">
            Comprehensive guides to help you become a successful trader, from beginner to advanced level.
          </p>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Trading Guides</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <FiBook className="text-blue-500" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-blue-500">{guide.title}</h3>
                <p className="text-gray-600 mb-4">{guide.description}</p>
                <ul className="space-y-2 mb-4">
                  {guide.topics.map((topic, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-700">
                      <FiCheckCircle className="text-blue-500 mr-2" size={16} />
                      {topic}
                    </li>
                  ))}
                </ul>
                <Link href="#" className="text-blue-500 hover:underline font-semibold">
                  Read Guide →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beginner Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">New to Trading?</h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-4 text-blue-500">Start Your Trading Journey</h3>
              <p className="text-gray-700 mb-6">
                If you're new to trading, we recommend starting with our beginner guides. Learn the fundamentals 
                of trading, understand the markets, and develop your trading skills step by step.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Learn the Basics</h4>
                    <p className="text-gray-600">
                      Start with understanding what forex trading is, how markets work, and basic trading concepts.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Practice with Demo Account</h4>
                    <p className="text-gray-600">
                      Open a demo account and practice trading with virtual money to gain experience without risk.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Develop Your Strategy</h4>
                    <p className="text-gray-600">
                      Learn different trading strategies and develop one that suits your personality and risk tolerance.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Start Trading Live</h4>
                    <p className="text-gray-600">
                      Once you're comfortable, open a live account and start trading with real money, starting small.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Additional Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/academy/training-videos" className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow block">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Training Videos</h3>
              <p className="text-gray-600">
                Watch video tutorials covering various trading topics from beginner to advanced level.
              </p>
            </Link>
            <Link href="/academy/trading-courses" className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow block">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Trading Courses</h3>
              <p className="text-gray-600">
                Enroll in comprehensive trading courses designed to take you from beginner to expert.
              </p>
            </Link>
            <Link href="/academy/ebooks" className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow block">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">E-Books</h3>
              <p className="text-gray-600">
                Download free e-books covering various aspects of trading and market analysis.
              </p>
            </Link>
            <Link href="/academy/live-seminars" className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow block">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Live Seminars</h3>
              <p className="text-gray-600">
                Attend live webinars and seminars conducted by our expert traders.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Trading?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Apply what you've learned and open your trading account today.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account <FiArrowRight className="inline ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}






