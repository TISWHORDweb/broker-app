import Link from 'next/link'
import { FiCheckCircle, FiDollarSign } from 'react-icons/fi'

export default function AccountTypes() {
  const accountTypes = [
    {
      name: 'Basic Account',
      minDeposit: '$100',
      spread: 'From 1.5 pips',
      leverage: '1:100',
      features: [
        'Basic trading tools',
        'Email support',
        'Educational resources',
        'Mobile trading',
        'MT4 platform access'
      ]
    },
    {
      name: 'Standard Account',
      minDeposit: '$500',
      spread: 'From 1.2 pips',
      leverage: '1:200',
      features: [
        'All Basic features',
        'Priority support',
        'Daily market analysis',
        'Trading signals',
        'Webinars access',
        'Account manager'
      ]
    },
    {
      name: 'Premium Account',
      minDeposit: '$2,500',
      spread: 'From 0.8 pips',
      leverage: '1:300',
      features: [
        'All Standard features',
        '24/7 dedicated support',
        'Personal account manager',
        'Advanced trading tools',
        'VIP webinars',
        'Custom trading solutions'
      ]
    },
    {
      name: 'VIP Account',
      minDeposit: '$10,000',
      spread: 'From 0.1 pips',
      leverage: '1:500',
      features: [
        'All Premium features',
        'Exclusive VIP support',
        'Dedicated account manager',
        'Lower spreads',
        'Higher leverage',
        'Priority execution',
        'Exclusive events'
      ]
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-4">Account Types</h1>
          <p className="text-xl text-blue-100">
            Choose the account type that best suits your trading needs and experience level.
          </p>
        </div>
      </section>

      {/* Account Types Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Choose Your Account</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {accountTypes.map((account, index) => (
              <div key={index} className={`rounded-lg overflow-hidden ${
                index === accountTypes.length - 1 ? 'border-2 border-blue-500' : 'bg-gray-50'
              }`}>
                {index === accountTypes.length - 1 && (
                  <div className="bg-blue-500 text-white text-center py-2 font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-6">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2 text-blue-500">{account.name}</h3>
                    <div className="flex items-center justify-center mb-4">
                      <FiDollarSign className="text-blue-500" size={24} />
                      <span className="text-3xl font-bold text-gray-900">{account.minDeposit}</span>
                    </div>
                    <p className="text-sm text-gray-600">Minimum Deposit</p>
                  </div>
                  
                  <div className="mb-6 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Spread:</span>
                      <span className="font-semibold">{account.spread}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Leverage:</span>
                      <span className="font-semibold">{account.leverage}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-gray-900">Features:</h4>
                    <ul className="space-y-2">
                      {account.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-700">
                          <FiCheckCircle className="text-blue-500 mr-2 mt-0.5 flex-shrink-0" size={16} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/signup" className="btn-primary block text-center">
                    Open Account
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">Account Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-md">
              <thead>
                <tr className="bg-blue-500 text-white">
                  <th className="px-4 py-3 text-left">Feature</th>
                  <th className="px-4 py-3 text-center">Basic</th>
                  <th className="px-4 py-3 text-center">Standard</th>
                  <th className="px-4 py-3 text-center">Premium</th>
                  <th className="px-4 py-3 text-center">VIP</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-4 py-3">Minimum Deposit</td>
                  <td className="px-4 py-3 text-center">$100</td>
                  <td className="px-4 py-3 text-center">$500</td>
                  <td className="px-4 py-3 text-center">$2,500</td>
                  <td className="px-4 py-3 text-center">$10,000</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3">Spread (EUR/USD)</td>
                  <td className="px-4 py-3 text-center">From 1.5 pips</td>
                  <td className="px-4 py-3 text-center">From 1.2 pips</td>
                  <td className="px-4 py-3 text-center">From 0.8 pips</td>
                  <td className="px-4 py-3 text-center">From 0.1 pips</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3">Maximum Leverage</td>
                  <td className="px-4 py-3 text-center">1:100</td>
                  <td className="px-4 py-3 text-center">1:200</td>
                  <td className="px-4 py-3 text-center">1:300</td>
                  <td className="px-4 py-3 text-center">1:500</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3">Account Manager</td>
                  <td className="px-4 py-3 text-center">-</td>
                  <td className="px-4 py-3 text-center">✓</td>
                  <td className="px-4 py-3 text-center">✓</td>
                  <td className="px-4 py-3 text-center">✓</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3">Trading Signals</td>
                  <td className="px-4 py-3 text-center">-</td>
                  <td className="px-4 py-3 text-center">✓</td>
                  <td className="px-4 py-3 text-center">✓</td>
                  <td className="px-4 py-3 text-center">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Open Your Account?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Choose your account type and start trading today.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account
          </Link>
        </div>
      </section>
    </div>
  )
}






