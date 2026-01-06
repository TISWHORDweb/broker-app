import Link from 'next/link'
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram, FiYoutube } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-500">FXTraders</h3>
            <p className="text-gray-400 mb-4">
              Trade stocks, indices, commodities, currencies and cryptos with FXTraders. 
              Serving more than 2 million members since 2012.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <FiLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <FiYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Trading Tools */}
          <div>
            <h4 className="font-semibold mb-4">Trading Tools</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/trading-tools/financial-instruments" className="hover:text-blue-500 transition-colors">
                  Financial Instruments
                </Link>
              </li>
              <li>
                <Link href="/trading-tools/daily-trading-signals" className="hover:text-blue-500 transition-colors">
                  Daily Trading Signals
                </Link>
              </li>
              <li>
                <Link href="/trading-tools/calculators" className="hover:text-blue-500 transition-colors">
                  Calculators
                </Link>
              </li>
              <li>
                <Link href="/trading-tools/economic-calendar" className="hover:text-blue-500 transition-colors">
                  Economic Calendar
                </Link>
              </li>
              <li>
                <Link href="/trading-tools/market-analysis" className="hover:text-blue-500 transition-colors">
                  Market Analysis
                </Link>
              </li>
            </ul>
          </div>

          {/* Trading Platforms */}
          <div>
            <h4 className="font-semibold mb-4">Trading Platforms</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/trading-platforms/mt4" className="hover:text-blue-500 transition-colors">
                  MT4
                </Link>
              </li>
              <li>
                <Link href="/trading-platforms/webtrader" className="hover:text-blue-500 transition-colors">
                  Webtrader
                </Link>
              </li>
              <li>
                <Link href="/trading-platforms/expert-advisors" className="hover:text-blue-500 transition-colors">
                  Expert Advisors
                </Link>
              </li>
              <li>
                <Link href="/trading-platforms/trading-apps" className="hover:text-blue-500 transition-colors">
                  Trading Apps
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Our Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/company/about-us" className="hover:text-blue-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/company/account-types" className="hover:text-blue-500 transition-colors">
                  Account Types
                </Link>
              </li>
              <li>
                <Link href="/company/partnerships" className="hover:text-blue-500 transition-colors">
                  Partnerships
                </Link>
              </li>
              <li>
                <Link href="/company/news" className="hover:text-blue-500 transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/company/blog" className="hover:text-blue-500 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-500 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} CMTraders. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/legal/terms" className="hover:text-blue-500 transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/legal/privacy" className="hover:text-blue-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/legal/risk-disclosure" className="hover:text-blue-500 transition-colors">
                Risk Disclosure
              </Link>
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-4 text-center">
            Risk Warning: Trading involves substantial risk of loss. Only trade with money you can afford to lose.
          </p>
        </div>
      </div>
    </footer>
  )
}

