'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { FiMenu, FiX, FiChevronDown, FiGlobe } from 'react-icons/fi'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const { language, setLanguage, t } = useLanguage()

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu)
  }

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="w-full">
        <nav className="flex items-center justify-between h-20 md:h-24 pl-4 md:pl-6 lg:pl-8 xl:pl-16 pr-4 md:pr-6 lg:pr-8 xl:pr-16">
          {/* Logo */}
          <Link href="/" className="flex items-center group flex-shrink-0">
            <div className="relative w-24 h-14 md:w-32 md:h-18 lg:w-40 lg:h-24">
              <Image
                src="/assets/logo/blue-logo.png"
                alt="FXTraders Logo"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-0.5 flex-1 justify-center">
            {/* Trading Tools Dropdown */}
            <div className="relative group">
              <button
                className="text-gray-700 hover:text-blue-500 transition-all duration-300 px-3 py-2.5 rounded-lg hover:bg-blue-50 font-semibold uppercase text-xs tracking-wide flex items-center space-x-1"
                onMouseEnter={() => setActiveDropdown('tools')}
              >
                <span>{t('nav.tradingTools')}</span>
                <FiChevronDown className="text-xs transition-transform duration-300" />
              </button>
              {activeDropdown === 'tools' && (
                <div
                  className="absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-md shadow-2xl rounded-xl py-3 border border-gray-100 z-50"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href="/trading-tools/financial-instruments" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Financial Instruments
                  </Link>
                  <Link href="/trading-tools/daily-trading-signals" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Daily Trading Signals
                  </Link>
                  <Link href="/trading-tools/calculators" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Calculators
                  </Link>
                  <Link href="/trading-tools/economic-calendar" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Economic Calendar
                  </Link>
                  <Link href="/trading-tools/market-analysis" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Market Analysis
                  </Link>
                  <Link href="/trading-tools/trading-guide" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Trading Guide
                  </Link>
                </div>
              )}
            </div>

            {/* Trading Platforms Dropdown */}
            <div className="relative group">
              <button
                className="text-gray-700 hover:text-blue-500 transition-all duration-300 px-3 py-2.5 rounded-lg hover:bg-blue-50 font-semibold uppercase text-xs tracking-wide flex items-center space-x-1"
                onMouseEnter={() => setActiveDropdown('platforms')}
              >
                <span>{t('nav.tradingPlatforms')}</span>
                <FiChevronDown className="text-xs transition-transform duration-300" />
              </button>
              {activeDropdown === 'platforms' && (
                <div
                  className="absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-md shadow-2xl rounded-xl py-3 border border-gray-100 z-50"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href="/trading-platforms/mt4" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    MT4
                  </Link>
                  <Link href="/trading-platforms/webtrader" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Webtrader
                  </Link>
                  <Link href="/trading-platforms/expert-advisors" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Expert Advisors
                  </Link>
                  <Link href="/trading-platforms/trading-apps" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Trading Apps
                  </Link>
                </div>
              )}
            </div>

            {/* Academy Dropdown */}
            <div className="relative group">
              <button
                className="text-gray-700 hover:text-blue-500 transition-all duration-300 px-3 py-2.5 rounded-lg hover:bg-blue-50 font-semibold uppercase text-xs tracking-wide flex items-center space-x-1"
                onMouseEnter={() => setActiveDropdown('academy')}
              >
                <span>{t('nav.academy')}</span>
                <FiChevronDown className="text-xs transition-transform duration-300" />
              </button>
              {activeDropdown === 'academy' && (
                <div
                  className="absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-md shadow-2xl rounded-xl py-3 border border-gray-100 z-50"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href="/academy/training-videos" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Training Videos
                  </Link>
                  <Link href="/academy/trading-courses" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Trading Courses
                  </Link>
                  <Link href="/academy/ebooks" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    E Books
                  </Link>
                  <Link href="/academy/live-seminars" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Live Seminars
                  </Link>
                </div>
              )}
            </div>

            {/* Our Company Dropdown */}
            <div className="relative group">
              <button
                className="text-gray-700 hover:text-blue-500 transition-all duration-300 px-3 py-2.5 rounded-lg hover:bg-blue-50 font-semibold uppercase text-xs tracking-wide flex items-center space-x-1"
                onMouseEnter={() => setActiveDropdown('company')}
              >
                <span>{t('nav.ourCompany')}</span>
                <FiChevronDown className="text-xs transition-transform duration-300" />
              </button>
              {activeDropdown === 'company' && (
                <div
                  className="absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-md shadow-2xl rounded-xl py-3 border border-gray-100 z-50"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link href="/company/about-us" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    About Us
                  </Link>
                  <Link href="/company/account-types" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Account Types
                  </Link>
                  <Link href="/company/partnerships" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Partnerships
                  </Link>
                  <Link href="/company/news" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    News
                  </Link>
                  <Link href="/company/blog" className="block px-5 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 transition-colors rounded-lg mx-2">
                    Blog
                  </Link>
                </div>
              )}
            </div>

            <Link href="/contact" className="text-gray-700 hover:text-blue-500 transition-all duration-300 px-3 py-2.5 rounded-lg hover:bg-blue-50 font-semibold uppercase text-xs tracking-wide">
              {t('nav.contact')}
            </Link>
          </div>

          {/* Right Side - Language Selector & Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-2 flex-shrink-0">
            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center space-x-1.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                <FiGlobe className="text-gray-600" size={16} />
                <span className="text-xs font-semibold text-gray-700 uppercase">{language}</span>
                <FiChevronDown className="text-gray-600" size={12} />
              </button>
              <div className="absolute top-full right-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2 border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <button
                  onClick={() => setLanguage('EN')}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${language === 'EN' ? 'text-blue-500 font-semibold' : 'text-gray-700'}`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('ES')}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${language === 'ES' ? 'text-blue-500 font-semibold' : 'text-gray-700'}`}
                >
                  Español
                </button>
                <button
                  onClick={() => setLanguage('FR')}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${language === 'FR' ? 'text-blue-500 font-semibold' : 'text-gray-700'}`}
                >
                  Français
                </button>
                <button
                  onClick={() => setLanguage('DE')}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${language === 'DE' ? 'text-blue-500 font-semibold' : 'text-gray-700'}`}
                >
                  Deutsch
                </button>
              </div>
            </div>

            {/* Auth Buttons */}
            <Link href="/login" className="px-4 py-2.5 text-gray-700 hover:text-blue-500 transition-colors font-semibold text-xs uppercase">
              {t('nav.login')}
            </Link>
            <Link href="/signup" className="bg-blue-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-xs uppercase">
              {t('nav.signUp')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-6 border-t border-gray-100 px-4">
            <div className="flex flex-col space-y-1 mt-4">
              <Link href="/trading-tools" className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 rounded-lg transition-colors uppercase font-semibold text-sm">
                {t('nav.tradingTools')}
              </Link>
              <Link href="/trading-platforms" className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 rounded-lg transition-colors uppercase font-semibold text-sm">
                {t('nav.tradingPlatforms')}
              </Link>
              <Link href="/academy" className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 rounded-lg transition-colors uppercase font-semibold text-sm">
                {t('nav.academy')}
              </Link>
              <Link href="/company" className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 rounded-lg transition-colors uppercase font-semibold text-sm">
                {t('nav.ourCompany')}
              </Link>
              <Link href="/contact" className="px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-500 rounded-lg transition-colors uppercase font-semibold text-sm">
                {t('nav.contact')}
              </Link>
              <div className="px-4 py-3 space-y-2 border-t border-gray-100 mt-2 pt-4">
                <Link href="/login" className="block text-gray-700 hover:text-blue-500 font-semibold uppercase text-sm">
                  {t('nav.login')}
                </Link>
                <Link href="/signup" className="block btn-primary text-center">
                  {t('nav.signUp')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
