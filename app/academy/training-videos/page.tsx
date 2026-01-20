import Link from 'next/link'
import { FiPlay, FiClock, FiUser } from 'react-icons/fi'

export default function TrainingVideos() {
  const videoCategories = [
    {
      title: 'Beginner Trading',
      videos: [
        { title: 'Introduction to Forex Trading', duration: '15:30', instructor: 'John Smith' },
        { title: 'Understanding Currency Pairs', duration: '12:45', instructor: 'Sarah Johnson' },
        { title: 'How to Read Price Charts', duration: '18:20', instructor: 'Mike Davis' },
        { title: 'Placing Your First Trade', duration: '14:10', instructor: 'John Smith' }
      ]
    },
    {
      title: 'Technical Analysis',
      videos: [
        { title: 'Support and Resistance Levels', duration: '20:15', instructor: 'Sarah Johnson' },
        { title: 'Chart Patterns Explained', duration: '25:30', instructor: 'Mike Davis' },
        { title: 'Using Technical Indicators', duration: '22:45', instructor: 'John Smith' },
        { title: 'Fibonacci Retracements', duration: '19:20', instructor: 'Sarah Johnson' }
      ]
    },
    {
      title: 'Risk Management',
      videos: [
        { title: 'Position Sizing Strategies', duration: '16:30', instructor: 'Mike Davis' },
        { title: 'Setting Stop Loss and Take Profit', duration: '13:45', instructor: 'John Smith' },
        { title: 'Risk-Reward Ratios', duration: '17:20', instructor: 'Sarah Johnson' }
      ]
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Training Videos</h1>
          <p className="text-xl text-blue-100">
            Learn trading from expert instructors through comprehensive video tutorials covering all aspects of trading.
          </p>
        </div>
      </section>

      {/* Video Categories */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {videoCategories.map((category, catIndex) => (
            <div key={catIndex} className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-blue-500">{category.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.videos.map((video, vidIndex) => (
                  <div key={vidIndex} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="bg-blue-500 h-48 flex items-center justify-center">
                      <FiPlay className="text-white" size={48} />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-2 text-gray-900">{video.title}</h3>
                      <div className="flex items-center text-sm text-gray-600 space-x-4">
                        <span className="flex items-center">
                          <FiClock className="mr-1" size={14} />
                          {video.duration}
                        </span>
                        <span className="flex items-center">
                          <FiUser className="mr-1" size={14} />
                          {video.instructor}
                        </span>
                      </div>
                      <Link href="#" className="text-blue-500 hover:underline font-semibold text-sm mt-2 inline-block">
                        Watch Video →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Videos */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Featured Videos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-500 h-64 flex items-center justify-center mb-4 rounded-lg">
                <FiPlay className="text-white" size={64} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Complete Trading Course for Beginners</h3>
              <p className="text-gray-600 mb-4">
                A comprehensive 10-part series covering everything you need to know to start trading successfully.
              </p>
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <span className="flex items-center mr-4">
                  <FiClock className="mr-1" size={14} />
                  2h 30m
                </span>
                <span className="flex items-center">
                  <FiUser className="mr-1" size={14} />
                  Expert Team
                </span>
              </div>
              <Link href="#" className="btn-primary">
                Watch Series
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-500 h-64 flex items-center justify-center mb-4 rounded-lg">
                <FiPlay className="text-white" size={64} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Advanced Trading Strategies</h3>
              <p className="text-gray-600 mb-4">
                Learn advanced trading techniques used by professional traders to maximize profits and minimize risk.
              </p>
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <span className="flex items-center mr-4">
                  <FiClock className="mr-1" size={14} />
                  3h 15m
                </span>
                <span className="flex items-center">
                  <FiUser className="mr-1" size={14} />
                  Expert Team
                </span>
              </div>
              <Link href="#" className="btn-primary">
                Watch Series
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Learning Today</h2>
          <p className="text-xl mb-8 text-blue-100">
            Access all training videos and start your trading education journey.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}






