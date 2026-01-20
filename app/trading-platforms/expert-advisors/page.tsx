import Link from 'next/link'
import { FiCpu, FiSettings, FiTrendingUp, FiCheckCircle } from 'react-icons/fi'

export default function ExpertAdvisors() {
  const benefits = [
    'Trade 24/7 without manual intervention',
    'Eliminate emotional trading decisions',
    'Execute trades at optimal entry points',
    'Backtest strategies on historical data',
    'Monitor multiple markets simultaneously',
    'Consistent trading discipline',
    'Faster order execution',
    'Customizable trading parameters'
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">Expert Advisors (EAs)</h1>
            <p className="text-xl text-blue-100 mb-8">
              Automate your trading with Expert Advisors. Let algorithms execute your trading strategy 24/7.
            </p>
            <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* What are EAs */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-6 text-center">What are Expert Advisors?</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-6">
              Expert Advisors (EAs) are automated trading programs that run on the MetaTrader 4 platform. 
              They analyze market conditions and execute trades based on predefined rules and algorithms, 
              allowing you to trade even when you're not at your computer.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 text-blue-500">How EAs Work</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>EAs are programmed using MQL4 language</li>
                <li>They monitor market prices and indicators in real-time</li>
                <li>When predefined conditions are met, EAs automatically execute trades</li>
                <li>They can manage open positions, set stop-loss and take-profit levels</li>
                <li>EAs run continuously on your MT4 platform</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Benefits of Using Expert Advisors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start bg-white p-6 rounded-lg">
                <FiCheckCircle className="text-blue-500 mr-3 mt-1 flex-shrink-0" size={24} />
                <p className="text-gray-700 text-lg">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of EAs */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-12 text-center">Types of Expert Advisors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiTrendingUp className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Trend Following EAs</h3>
              <p className="text-gray-600">
                Identify and follow market trends, entering trades when trends are established and exiting when they reverse.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiSettings className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Scalping EAs</h3>
              <p className="text-gray-600">
                Execute multiple quick trades to profit from small price movements throughout the day.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FiCpu className="text-blue-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-500">Grid Trading EAs</h3>
              <p className="text-gray-600">
                Place buy and sell orders at regular intervals to profit from market volatility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold mb-8 text-center">How to Use Expert Advisors</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-start bg-white p-6 rounded-lg">
                <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Choose an EA</h3>
                  <p className="text-gray-600">
                    Select an Expert Advisor that matches your trading style and risk tolerance. You can purchase EAs from the MQL5 marketplace or use free EAs.
                  </p>
                </div>
              </div>
              <div className="flex items-start bg-white p-6 rounded-lg">
                <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Install on MT4</h3>
                  <p className="text-gray-600">
                    Install the EA file in your MT4 platform's Experts folder and restart MT4 to load it.
                  </p>
                </div>
              </div>
              <div className="flex items-start bg-white p-6 rounded-lg">
                <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Configure Settings</h3>
                  <p className="text-gray-600">
                    Adjust the EA parameters including risk level, lot size, stop-loss, and take-profit settings according to your preferences.
                  </p>
                </div>
              </div>
              <div className="flex items-start bg-white p-6 rounded-lg">
                <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Enable AutoTrading</h3>
                  <p className="text-gray-600">
                    Enable AutoTrading in MT4 and attach the EA to a chart. The EA will start monitoring the market and executing trades automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Warning */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto bg-yellow-50 border-l-4 border-yellow-400 p-6">
            <h3 className="text-xl font-semibold mb-2 text-yellow-800">Important Risk Warning</h3>
            <p className="text-yellow-700">
              While Expert Advisors can automate trading, they do not guarantee profits. Past performance is not indicative 
              of future results. Always test EAs on a demo account first and monitor their performance. Use proper risk 
              management and never risk more than you can afford to lose.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Start Automated Trading</h2>
          <p className="text-xl mb-8 text-blue-100">
            Open your account and start using Expert Advisors to automate your trading strategy.
          </p>
          <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 inline-block">
            Open Account
          </Link>
        </div>
      </section>
    </div>
  )
}






