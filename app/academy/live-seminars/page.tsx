import Link from 'next/link'
import { FiCalendar, FiVideo, FiUsers, FiClock } from 'react-icons/fi'

export default function LiveSeminars() {
  const upcomingSeminars = [
    {
      title: 'Introduction to Forex Trading',
      date: '2024-01-15',
      time: '10:00 AM GMT',
      duration: '2 hours',
      instructor: 'John Smith',
      attendees: '150',
      description: 'Perfect for beginners. Learn the fundamentals of forex trading and how to get started.'
    },
    {
      title: 'Advanced Technical Analysis',
      date: '2024-01-22',
      time: '2:00 PM GMT',
      duration: '2.5 hours',
      instructor: 'Sarah Johnson',
      attendees: '200',
      description: 'Deep dive into technical analysis techniques used by professional traders.'
    },
    {
      title: 'Risk Management Masterclass',
      date: '2024-01-29',
      time: '11:00 AM GMT',
      duration: '2 hours',
      instructor: 'Mike Davis',
      attendees: '180',
      description: 'Learn how to protect your capital and manage risk effectively in all market conditions.'
    }
  ]

  const pastSeminars = [
    {
      title: 'Trading Psychology Workshop',
      date: '2024-01-08',
      instructor: 'John Smith',
      recording: true
    },
    {
      title: 'Cryptocurrency Trading Basics',
      date: '2024-01-01',
      instructor: 'Sarah Johnson',
      recording: true
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Live Seminars</h1>
          <p className="text-xl text-blue-100">
            Join our live webinars and seminars conducted by expert traders. Learn, ask questions, and interact with instructors in real-time.
          </p>
        </div>
      </section>

      {/* Upcoming Seminars */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Upcoming Seminars</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingSeminars.map((seminar, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-blue-500 p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <FiCalendar className="text-white" size={24} />
                    <span className="bg-white text-blue-500 px-3 py-1 rounded-full text-sm font-semibold">
                      {new Date(seminar.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{seminar.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{seminar.description}</p>
                  <div className="space-y-2 text-sm text-gray-700 mb-4">
                    <div className="flex items-center">
                      <FiClock className="mr-2 text-blue-500" size={16} />
                      {seminar.time} ({seminar.duration})
                    </div>
                    <div className="flex items-center">
                      <FiUsers className="mr-2 text-blue-500" size={16} />
                      Instructor: {seminar.instructor}
                    </div>
                    <div className="flex items-center">
                      <FiUsers className="mr-2 text-blue-500" size={16} />
                      {seminar.attendees} registered
                    </div>
                  </div>
                  <Link href="#" className="btn-primary block text-center">
                    Register Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Seminars */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Past Seminars</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {pastSeminars.map((seminar, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold mb-1 text-blue-500">{seminar.title}</h3>
                    <p className="text-gray-600">
                      {new Date(seminar.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })} • {seminar.instructor}
                    </p>
                  </div>
                  {seminar.recording && (
                    <Link href="#" className="btn-primary flex items-center">
                      <FiVideo className="mr-2" />
                      Watch Recording
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Why Attend Live Seminars?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiVideo className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Interactive Learning</h3>
              <p className="text-gray-600">
                Ask questions in real-time and get immediate answers from expert instructors.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Learn from Experts</h3>
              <p className="text-gray-600">
                Get insights and strategies from experienced traders with proven track records.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCalendar className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Regular Sessions</h3>
              <p className="text-gray-600">
                Attend weekly seminars covering different trading topics and strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Join Our Next Seminar</h2>
          <p className="text-xl mb-8 text-blue-100">
            Register for upcoming seminars and enhance your trading knowledge.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}






