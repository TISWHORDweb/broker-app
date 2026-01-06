import Link from 'next/link'
import { FiUsers, FiDollarSign, FiTrendingUp, FiCheckCircle } from 'react-icons/fi'

export default function Partnerships() {
  const programs = [
    {
      title: 'Introducing Broker (IB)',
      commission: 'Up to $15 per lot',
      description: 'Earn commissions by referring clients to CMTraders. Perfect for individuals and companies.',
      benefits: [
        'Competitive commission structure',
        'Real-time reporting dashboard',
        'Marketing materials provided',
        'Dedicated support team',
        'Flexible payment options'
      ]
    },
    {
      title: 'White Label',
      commission: 'Custom pricing',
      description: 'Launch your own branded trading platform with our white label solution.',
      benefits: [
        'Fully branded platform',
        'Complete back-office support',
        'Risk management tools',
        'Liquidity provision',
        'Technical support'
      ]
    },
    {
      title: 'Affiliate Program',
      commission: 'Up to $500 per client',
      description: 'Earn one-time payments for each referred client who opens and funds an account.',
      benefits: [
        'High conversion rates',
        'Easy tracking system',
        'Multiple payment methods',
        'Marketing support',
        'Regular payouts'
      ]
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Partnerships</h1>
            <p className="text-xl text-blue-100">
              Join our partnership program and earn competitive commissions by referring clients to FXTraders.
            </p>
        </div>
      </section>

      {/* Partnership Programs */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Partnership Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-blue-500 p-6 text-white">
                  <h3 className="text-2xl font-semibold mb-2">{program.title}</h3>
                  <p className="text-blue-100 text-lg font-semibold">{program.commission}</p>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-6">{program.description}</p>
                  <h4 className="font-semibold mb-3 text-gray-900">Benefits:</h4>
                  <ul className="space-y-2 mb-6">
                    {program.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-700">
                        <FiCheckCircle className="text-blue-500 mr-2 mt-0.5 flex-shrink-0" size={16} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="btn-primary block text-center">
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Partner with CMTraders?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiDollarSign className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Competitive Commissions</h3>
              <p className="text-gray-600">
                Earn some of the highest commissions in the industry with our competitive partnership programs.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingUp className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Growing Platform</h3>
              <p className="text-gray-600">
                Partner with FXTraders, a trusted broker with over 2 million members and a strong reputation in the industry.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Dedicated Support</h3>
              <p className="text-gray-600">
                Get dedicated support from our partnership team to help you succeed and grow your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Become a Partner</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join our partnership program and start earning competitive commissions today.
          </p>
          <Link href="/contact" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}

