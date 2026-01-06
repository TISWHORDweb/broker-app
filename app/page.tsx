'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiTrendingUp, FiShield, FiDollarSign, FiGlobe, FiBarChart2, FiUsers, FiZap, FiAward, FiClock, FiCheckCircle, FiArrowRight } from 'react-icons/fi'
import MarketTicker from '@/components/MarketTicker'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  return (
    <div className="overflow-hidden">
      {/* Hero Banner Section with Image */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/a-hand-trading.jpg"
            alt="Trading"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Blue Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-blue-500/85 to-blue-600/90"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            {/* Content */}
            <div className="text-white">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
                <span className="text-sm font-semibold">{t('hero.trustedBy')}</span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                {t('hero.title')}
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed max-w-3xl mx-auto">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
                <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 text-center text-lg px-8 py-4 pulse-glow">
                  {t('hero.openAccount')}
                </Link>
                <Link href="/trading-platforms" className="btn-secondary-white text-center text-lg px-8 py-4">
                  {t('hero.startTrading')}
                </Link>
              </div>
              <div className="flex flex-wrap gap-6 text-sm justify-center">
                <div className="flex items-center space-x-2">
                  <FiCheckCircle className="text-green-300" size={20} />
                  <span>{t('hero.noDepositFees')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FiCheckCircle className="text-green-300" size={20} />
                  <span>{t('hero.support24')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FiCheckCircle className="text-green-300" size={20} />
                  <span>{t('hero.regulated')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Ticker Slider */}
      <MarketTicker />

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">2M+</div>
              <p className="text-gray-600 font-medium">{t('stats.activeTraders')}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">150+</div>
              <p className="text-gray-600 font-medium">{t('stats.countries')}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">$50B+</div>
              <p className="text-gray-600 font-medium">{t('stats.monthlyVolume')}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">24/7</div>
              <p className="text-gray-600 font-medium">{t('stats.support')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Futuristic Design */}
      <section className="section-padding bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-full mb-6 text-sm font-semibold uppercase tracking-wider">
              {t('features.whyChooseUs')}
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-gray-900 bg-clip-text text-transparent">
              {t('features.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t('features.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <FiShield className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('features.regulated')}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t('features.regulatedDesc')}
                </p>
                <div className="flex items-center text-blue-500 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm">{t('features.learnMore')}</span>
                  <FiArrowRight className="ml-2" size={16} />
                </div>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <FiTrendingUp className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('features.spreads')}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t('features.spreadsDesc')}
                </p>
                <div className="flex items-center text-blue-500 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm">{t('features.learnMore')}</span>
                  <FiArrowRight className="ml-2" size={16} />
                </div>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <FiGlobe className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('features.global')}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t('features.globalDesc')}
                </p>
                <div className="flex items-center text-blue-500 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm">{t('features.learnMore')}</span>
                  <FiArrowRight className="ml-2" size={16} />
                </div>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <FiBarChart2 className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('features.platforms')}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t('features.platformsDesc')}
                </p>
                <div className="flex items-center text-blue-500 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm">{t('features.learnMore')}</span>
                  <FiArrowRight className="ml-2" size={16} />
                </div>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <FiZap className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('features.execution')}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t('features.executionDesc')}
                </p>
                <div className="flex items-center text-blue-500 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm">{t('features.learnMore')}</span>
                  <FiArrowRight className="ml-2" size={16} />
                </div>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full"></div>
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  <FiUsers className="text-white" size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('features.support')}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t('features.supportDesc')}
                </p>
                <div className="flex items-center text-blue-500 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span className="text-sm">{t('features.learnMore')}</span>
                  <FiArrowRight className="ml-2" size={16} />
                </div>
              </div>
            </div>
          </div>
          
          {/* Image Section - Woman Trading - Futuristic Design */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mt-24">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent z-10"></div>
              <Image
                src="/assets/images/woman-trading.jpg"
                alt="Professional woman trading on advanced platform"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 border-2 border-white/20 rounded-3xl"></div>
            </div>
            <div className="space-y-6">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              {t('professional.title')}
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
              {t('professional.heading')}
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t('professional.desc1')}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t('professional.desc2')}
            </p>
            <Link href="/trading-platforms" className="inline-flex items-center btn-primary group/btn mt-6">
              {t('professional.explore')}
              <FiArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={18} />
            </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trading Instruments Section - Futuristic Design */}
      <section className="section-padding bg-gradient-to-b from-white via-gray-50/30 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-40 right-20 w-80 h-80 bg-blue-400 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-full mb-6 text-sm font-semibold uppercase tracking-wider">
              {t('markets.title')}
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-600 to-gray-900 bg-clip-text text-transparent">
              {t('markets.heading')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t('markets.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group relative bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-200/50 hover:border-blue-300 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <FiDollarSign className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('markets.forex')}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t('markets.forexDesc')}
              </p>
              <Link href="/trading-tools/financial-instruments#forex" className="inline-flex items-center text-blue-500 hover:text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                {t('features.learnMore')} <FiArrowRight className="ml-2" size={16} />
              </Link>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-200/50 hover:border-blue-300 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <FiBarChart2 className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('markets.indices')}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t('markets.indicesDesc')}
              </p>
              <Link href="/trading-tools/financial-instruments#indices" className="inline-flex items-center text-blue-500 hover:text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                {t('features.learnMore')} <FiArrowRight className="ml-2" size={16} />
              </Link>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-200/50 hover:border-blue-300 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <FiAward className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('markets.commodities')}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t('markets.commoditiesDesc')}
              </p>
              <Link href="/trading-tools/financial-instruments#commodities" className="inline-flex items-center text-blue-500 hover:text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                {t('features.learnMore')} <FiArrowRight className="ml-2" size={16} />
              </Link>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-200/50 hover:border-blue-300 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <FiZap className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{t('markets.crypto')}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t('markets.cryptoDesc')}
              </p>
              <Link href="/trading-tools/financial-instruments#crypto" className="inline-flex items-center text-blue-500 hover:text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                {t('features.learnMore')} <FiArrowRight className="ml-2" size={16} />
              </Link>
            </div>
          </div>
          
          {/* Image Section - Bitcoin Trading - Futuristic Design */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mt-24">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                {t('crypto.title')}
              </div>
              <h3 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
                {t('crypto.heading')}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t('crypto.desc1')}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t('crypto.desc2')}
              </p>
              <Link href="/trading-tools/financial-instruments#crypto" className="inline-flex items-center btn-primary group/btn mt-6">
                {t('crypto.start')}
                <FiArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={18} />
              </Link>
            </div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group order-1 lg:order-2">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent z-10"></div>
              <Image
                src="/assets/images/bitcoin.jpg"
                alt="Bitcoin and cryptocurrency trading"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 border-2 border-white/20 rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Trade With Us Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Trade With FXTraders?</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Join millions of traders who trust FXTraders for their trading needs. We provide the tools, 
                education, and support you need to succeed in the financial markets.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 rounded-lg p-3">
                    <FiCheckCircle className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Award-Winning Platform</h3>
                    <p className="text-gray-600">Recognized as the best trading platform by leading financial publications.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 rounded-lg p-3">
                    <FiCheckCircle className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Comprehensive Education</h3>
                    <p className="text-gray-600">Access free trading courses, webinars, e-books, and daily market analysis.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 rounded-lg p-3">
                    <FiCheckCircle className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Flexible Account Types</h3>
                    <p className="text-gray-600">Choose from Basic, Standard, Premium, or VIP accounts to match your trading style.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-8 text-white">
                <div className="space-y-6">
                  <div>
                    <div className="text-5xl font-bold mb-2">12+</div>
                    <p className="text-blue-100">Years of Excellence</p>
                  </div>
                  <div>
                    <div className="text-5xl font-bold mb-2">99.9%</div>
                    <p className="text-blue-100">Uptime Guarantee</p>
                  </div>
                  <div>
                    <div className="text-5xl font-bold mb-2">&lt;30ms</div>
                    <p className="text-blue-100">Average Execution Speed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/images/building.jpg')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('cta.title')}</h2>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            {t('cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="btn-primary bg-white text-blue-500 hover:bg-gray-100 text-lg px-10 py-4">
              {t('cta.openAccount')}
            </Link>
            <Link href="/company/account-types" className="btn-secondary-white text-lg px-10 py-4">
              {t('cta.viewAccounts')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
