'use client'

import { FiMessageCircle, FiMail, FiPhone, FiHelpCircle, FiFileText } from 'react-icons/fi'

export default function SupportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Support Center</h1>
        <p className="text-gray-600 mt-1">Get help and contact our support team</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <FiMessageCircle size={32} className="mb-4" />
          <h3 className="text-xl font-bold mb-2">Live Chat</h3>
          <p className="text-blue-100 mb-4">Chat with our support team 24/7</p>
          <button className="bg-white text-blue-500 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Start Chat
          </button>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <FiMail size={32} className="mb-4" />
          <h3 className="text-xl font-bold mb-2">Email Support</h3>
          <p className="text-green-100 mb-4">Send us an email and we'll respond within 24 hours</p>
          <button className="bg-white text-green-500 px-4 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors">
            Send Email
          </button>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <FiPhone size={32} className="mb-4" />
          <h3 className="text-xl font-bold mb-2">Phone Support</h3>
          <p className="text-purple-100 mb-4">Call us for immediate assistance</p>
          <button className="bg-white text-purple-500 px-4 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
            Call Now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <FiHelpCircle className="text-blue-500" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {['How do I deposit funds?', 'What is leverage?', 'How do I withdraw money?', 'What are trading hours?'].map((faq, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                <p className="font-semibold text-gray-900">{faq}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <FiFileText className="text-blue-500" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Documentation</h2>
          </div>
          <div className="space-y-3">
            {['Getting Started Guide', 'Trading Tutorial', 'Platform Manual', 'Risk Management'].map((doc, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                <p className="font-semibold text-gray-900">{doc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

