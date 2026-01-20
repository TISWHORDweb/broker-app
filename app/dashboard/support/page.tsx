'use client'

import { useState } from 'react'
import { FiMessageCircle, FiMail, FiPhone, FiHelpCircle, FiFileText, FiChevronDown, FiChevronUp } from 'react-icons/fi'

interface FAQItem {
  question: string
  answer: string
}

interface DocItem {
  title: string
  content: string
}

export default function SupportPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const [openDoc, setOpenDoc] = useState<number | null>(null)

  const faqs: FAQItem[] = [
    {
      question: 'How do I deposit funds?',
      answer: 'To deposit funds, go to the "Deposit & Withdraw" page in your dashboard. Select your trading account, enter the amount, and follow the instructions to complete the payment. Deposits are processed within 1-3 business days after admin confirmation.'
    },
    {
      question: 'What is leverage?',
      answer: 'Leverage allows you to trade with more money than you have in your account. For example, with 1:200 leverage, you can control $20,000 worth of positions with just $100. However, leverage amplifies both profits and losses, so use it carefully.'
    },
    {
      question: 'How do I withdraw money?',
      answer: 'Navigate to the "Withdraw" page in your dashboard. Select your trading account, enter the withdrawal amount, choose your withdrawal method (bank transfer, crypto, etc.), and submit your request. Withdrawals are processed within 1-3 business days after admin approval.'
    },
    {
      question: 'What are trading hours?',
      answer: 'Forex markets are open 24 hours a day, 5 days a week (Monday to Friday). Trading starts Sunday at 22:00 GMT and closes Friday at 22:00 GMT. However, liquidity varies throughout the day, with the highest activity during London and New York trading sessions.'
    },
    {
      question: 'What is the minimum deposit?',
      answer: 'The minimum deposit amount varies by account type. Basic accounts typically require a minimum of $100, while Premium and VIP accounts may have higher minimum deposit requirements. Check your account type details in the dashboard.'
    },
    {
      question: 'How do I create a trading account?',
      answer: 'Go to the "Trading Account" page in your dashboard. Click "NEW LIVE ACCOUNT" or "NEW DEMO ACCOUNT", select your preferred currency and leverage, and submit. Your account will be created instantly with a unique account login number.'
    }
  ]

  const documentation: DocItem[] = [
    {
      title: 'Getting Started Guide',
      content: 'Welcome to FXTraders! Start by creating a trading account in your dashboard. Choose between a live account for real trading or a demo account to practice. Once your account is created, you can deposit funds and start trading. Make sure to complete your profile verification for faster withdrawals.'
    },
    {
      title: 'Trading Tutorial',
      content: 'Learn the basics of forex trading: 1) Understand currency pairs (e.g., EUR/USD), 2) Learn to read charts and identify trends, 3) Use technical indicators for entry and exit points, 4) Practice risk management by setting stop-loss orders, 5) Start with small positions and gradually increase as you gain experience. Always trade with money you can afford to lose.'
    },
    {
      title: 'Platform Manual',
      content: 'Our trading platform offers: Real-time market data, Interactive charts with multiple timeframes, One-click trading, Order management (Market, Limit, Stop orders), Account balance and equity monitoring, Transaction history, and Market analysis tools. Access all features from your dashboard sidebar. Use the market analysis page for real-time insights and technical analysis.'
    },
    {
      title: 'Risk Management',
      content: 'Effective risk management is crucial: 1) Never risk more than 1-2% of your account balance per trade, 2) Always use stop-loss orders to limit potential losses, 3) Don\'t trade with money you need for essential expenses, 4) Diversify your trades across different currency pairs, 5) Keep emotions out of trading decisions, 6) Regularly review and adjust your risk parameters based on market conditions.'
    },
    {
      title: 'Account Types',
      content: 'We offer four account types: Basic - Minimum deposit $100, Standard - Minimum deposit $500 with better spreads, Premium - Minimum deposit $2,500 with priority support, and VIP - Minimum deposit $10,000 with exclusive benefits. Each account type offers different leverage options, spreads, and support levels. Upgrade your account anytime from the dashboard.'
    },
    {
      title: 'Security Best Practices',
      content: 'Protect your account: 1) Use a strong, unique password and change it regularly, 2) Never share your login credentials with anyone, 3) Enable two-factor authentication if available, 4) Log out after each session, especially on shared devices, 5) Monitor your account regularly for any suspicious activity, 6) Contact support immediately if you notice unauthorized access.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  const toggleDoc = (index: number) => {
    setOpenDoc(openDoc === index ? null : index)
  }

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
        {/* FAQ Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <FiHelpCircle className="text-blue-500" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                >
                  <p className="font-semibold text-gray-900 pr-4">{faq.question}</p>
                  {openFAQ === index ? (
                    <FiChevronUp className="text-gray-500 flex-shrink-0" size={20} />
                  ) : (
                    <FiChevronDown className="text-gray-500 flex-shrink-0" size={20} />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="p-4 bg-white border-t border-gray-200">
                    <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Documentation Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <FiFileText className="text-blue-500" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Documentation</h2>
          </div>
          <div className="space-y-3">
            {documentation.map((doc, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleDoc(index)}
                  className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                >
                  <p className="font-semibold text-gray-900 pr-4">{doc.title}</p>
                  {openDoc === index ? (
                    <FiChevronUp className="text-gray-500 flex-shrink-0" size={20} />
                  ) : (
                    <FiChevronDown className="text-gray-500 flex-shrink-0" size={20} />
                  )}
                </button>
                {openDoc === index && (
                  <div className="p-4 bg-white border-t border-gray-200">
                    <p className="text-sm text-gray-700 leading-relaxed">{doc.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
