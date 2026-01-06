import Link from 'next/link'
import { FiAward, FiGlobe, FiUsers, FiShield } from 'react-icons/fi'

export default function AboutUs() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">About FXTraders</h1>
          <p className="text-xl text-blue-100">
            A trusted online broker serving traders worldwide since 2012.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-center">Who We Are</h2>
            <p className="text-lg text-gray-700 mb-6">
              FXTraders is a leading online broker providing access to global financial markets. Since our establishment 
              in 2012, we have been committed to providing traders with the best trading conditions, advanced technology, 
              and exceptional customer service.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              With over 2 million registered members worldwide, we offer trading in forex, indices, commodities, 
              cryptocurrencies, and more. Our mission is to make online trading accessible to everyone, regardless 
              of their experience level.
            </p>
            <p className="text-lg text-gray-700">
              We are dedicated to transparency, security, and innovation. Your funds are protected, and we operate 
              with the highest standards of regulatory compliance to ensure a safe and secure trading environment.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-blue-500" size={40} />
              </div>
              <h3 className="text-4xl font-bold text-blue-500 mb-2">2M+</h3>
              <p className="text-gray-600">Registered Members</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiGlobe className="text-blue-500" size={40} />
              </div>
              <h3 className="text-4xl font-bold text-blue-500 mb-2">150+</h3>
              <p className="text-gray-600">Countries Served</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="text-blue-500" size={40} />
              </div>
              <h3 className="text-4xl font-bold text-blue-500 mb-2">12+</h3>
              <p className="text-gray-600">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiShield className="text-blue-500" size={40} />
              </div>
              <h3 className="text-4xl font-bold text-blue-500 mb-2">24/7</h3>
              <p className="text-gray-600">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Transparency</h3>
              <p className="text-gray-600">
                We believe in complete transparency in all our operations, from pricing to execution, ensuring you always know what you're getting.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Security</h3>
              <p className="text-gray-600">
                Your funds and personal information are protected with industry-leading security measures and regulatory compliance.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Innovation</h3>
              <p className="text-gray-600">
                We continuously invest in technology and innovation to provide you with the best trading experience possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Join FXTraders Today</h2>
          <p className="text-xl mb-8 text-blue-100">
            Become part of our growing community of traders and start your trading journey with us.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account
          </Link>
        </div>
      </section>
    </div>
  )
}

