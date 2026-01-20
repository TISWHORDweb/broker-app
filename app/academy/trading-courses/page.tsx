import Link from 'next/link'
import { FiBook, FiCheckCircle, FiClock, FiUsers } from 'react-icons/fi'

export default function TradingCourses() {
  const courses = [
    {
      title: 'Forex Trading Fundamentals',
      level: 'Beginner',
      duration: '8 weeks',
      students: '12,500',
      description: 'Learn the basics of forex trading, including market structure, currency pairs, and fundamental concepts.',
      modules: ['Introduction to Forex', 'Market Structure', 'Currency Pairs', 'Basic Analysis', 'Your First Trade']
    },
    {
      title: 'Technical Analysis Mastery',
      level: 'Intermediate',
      duration: '10 weeks',
      students: '8,900',
      description: 'Master technical analysis with in-depth coverage of chart patterns, indicators, and trading strategies.',
      modules: ['Chart Patterns', 'Technical Indicators', 'Support & Resistance', 'Trend Analysis', 'Advanced Strategies']
    },
    {
      title: 'Risk Management & Psychology',
      level: 'All Levels',
      duration: '6 weeks',
      students: '15,200',
      description: 'Develop proper risk management skills and master the psychological aspects of trading.',
      modules: ['Position Sizing', 'Risk-Reward Ratios', 'Trading Psychology', 'Emotional Control', 'Building Discipline']
    },
    {
      title: 'Advanced Trading Strategies',
      level: 'Advanced',
      duration: '12 weeks',
      students: '5,400',
      description: 'Learn advanced trading strategies used by professional traders including scalping, swing trading, and more.',
      modules: ['Scalping Strategies', 'Swing Trading', 'Position Trading', 'Algorithmic Trading', 'Portfolio Management']
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Trading Courses</h1>
          <p className="text-xl text-blue-100">
            Comprehensive trading courses designed to take you from beginner to expert trader.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Available Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                      course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      course.level === 'Advanced' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {course.level}
                    </span>
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                      <FiBook className="text-blue-500" size={24} />
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2 text-blue-500">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center">
                      <FiClock className="mr-1" size={16} />
                      {course.duration}
                    </span>
                    <span className="flex items-center">
                      <FiUsers className="mr-1" size={16} />
                      {course.students} students
                    </span>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Course Modules:</p>
                    <ul className="space-y-1">
                      {course.modules.map((module, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-600">
                          <FiCheckCircle className="text-blue-500 mr-2" size={16} />
                          {module}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="#" className="btn-primary block text-center">
                    Enroll Now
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
          <h2 className="text-4xl font-bold mb-8 text-center">Why Take Our Courses?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiBook className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Comprehensive Content</h3>
              <p className="text-gray-600">
                Well-structured courses covering all aspects of trading from basics to advanced strategies.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Expert Instructors</h3>
              <p className="text-gray-600">
                Learn from experienced traders with years of market experience and proven track records.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Certificates</h3>
              <p className="text-gray-600">
                Receive certificates upon course completion to showcase your trading knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Your Trading Education</h2>
          <p className="text-xl mb-8 text-blue-100">
            Enroll in our courses and take your trading skills to the next level.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}






