'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FiMail, FiLock, FiUser, FiPhone, FiGlobe, FiLoader } from 'react-icons/fi'

interface Country {
  name: string
  code: string
}

export default function SignUp() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    password: '',
    confirmPassword: '',
    notUSCitizen: false,
    agreeToTerms: false
  })

  const [countries, setCountries] = useState<Country[]>([])

  useEffect(() => {
    // Fetch countries from REST Countries API
    fetch('https://restcountries.com/v3.1/all?fields=name,cca2')
      .then(res => res.json())
      .then(data => {
        const countryList = data.map((country: any) => ({
          name: country.name.common,
          code: country.cca2
        })).sort((a: Country, b: Country) => a.name.localeCompare(b.name))
        setCountries(countryList)
      })
      .catch(err => {
        console.error('Error fetching countries:', err)
        // Fallback countries
        setCountries([
          { name: 'United States', code: 'US' },
          { name: 'United Kingdom', code: 'GB' },
          { name: 'Canada', code: 'CA' },
          { name: 'Australia', code: 'AU' },
          { name: 'Germany', code: 'DE' },
          { name: 'France', code: 'FR' },
          { name: 'Spain', code: 'ES' },
        ])
      })
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    })
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }
    if (!formData.notUSCitizen) {
      setError('You must confirm that you are not a US citizen')
      setLoading(false)
      return
    }
    if (!formData.agreeToTerms) {
      setError('You must agree to the Terms and Conditions')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'An error occurred')
        setLoading(false)
        return
      }

      // Redirect to dashboard
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message || 'An error occurred during signup')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form (Scrollable) */}
      <div className="w-full lg:w-1/2 flex flex-col overflow-y-auto">
        <div className="flex-1 flex items-start justify-center p-8 py-12">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="mb-8 text-center">
              <div className="relative w-32 h-20 mx-auto mb-4">
                <Image
                  src="/assets/logo/blue-logo.png"
                  alt="FXTraders Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h2>
              <p className="text-gray-600">Start your trading journey today</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-gray-700 font-semibold mb-2 text-sm">
                    First Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-gray-700 font-semibold mb-2 text-sm">
                    Last Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2 text-sm">
                  Email Address
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2 text-sm">
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="country" className="block text-gray-700 font-semibold mb-2 text-sm">
                  Country
                </label>
                <div className="relative">
                  <FiGlobe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10 pointer-events-none" size={18} />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white cursor-pointer"
                    required
                  >
                    <option value="">Select your country</option>
                    {countries.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-gray-700 font-semibold mb-2 text-sm">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-2 text-sm">
                  Confirm Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="notUSCitizen"
                    name="notUSCitizen"
                    checked={formData.notUSCitizen}
                    onChange={handleChange}
                    className="mt-1 mr-3 flex-shrink-0"
                    required
                  />
                  <label htmlFor="notUSCitizen" className="text-sm text-gray-700">
                    I am not a citizen of the US
                  </label>
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="agreeToTerms"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="mt-1 mr-3 flex-shrink-0"
                    required
                  />
                  <label htmlFor="agreeToTerms" className="text-sm text-gray-700">
                    By clicking this box, I agree to the{' '}
                    <Link href="/legal/terms" className="text-blue-500 hover:underline">
                      Terms and Conditions
                    </Link>{' '}
                    and consent to the processing of my personal information as per the{' '}
                    <Link href="/legal/privacy" className="text-blue-500 hover:underline">
                      Privacy Policy
                    </Link>.
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-primary w-full mt-6 flex items-center justify-center"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin mr-2" size={20} />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            {/* Risk Disclaimer */}
            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="text-sm font-bold text-yellow-800 mb-2">Risk Disclaimer:</h4>
              <p className="text-xs text-yellow-700 leading-relaxed">
                <strong>General Risk Warning:</strong> CFDs are leveraged products. Trading in CFDs carries a high level of risk 
                thus may not be appropriate for all investors. The investment value can both increase and decrease, and the 
                investors may lose all their invested capital. Under no circumstances shall the Company have any liability to 
                any person or entity for any loss or damage in whole or part caused by, resulting from, or relating to any 
                transactions related to CFDs.
              </p>
            </div>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link href="/login" className="text-blue-500 hover:underline font-semibold">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Image (Static) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="sticky top-0 h-screen">
          <Image
            src="/assets/images/auth.jpg"
            alt="Trading"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-blue-500/80"></div>
          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="text-white text-center">
              <h3 className="text-4xl font-bold mb-4">Join FXTraders Today</h3>
              <p className="text-xl text-blue-100 mb-6">
                Start your trading journey with a trusted broker
              </p>
              <ul className="text-left space-y-3 text-blue-100">
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Access to global markets</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Advanced trading platforms</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>24/7 customer support</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Competitive spreads</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
