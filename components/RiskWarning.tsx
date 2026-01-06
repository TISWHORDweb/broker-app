'use client'

import { FiAlertTriangle } from 'react-icons/fi'

export default function RiskWarning() {
  return (
    <div className="bg-yellow-50 border-t border-yellow-200 py-6 px-4 md:px-8 lg:px-16">
      <div className="container-custom">
        <div className="flex items-start space-x-3">
          <FiAlertTriangle className="text-yellow-600 mt-1 flex-shrink-0" size={20} />
          <div className="flex-1">
            <p className="text-sm text-yellow-800 font-semibold mb-2">Risk Warning</p>
            <p className="text-xs text-yellow-700 leading-relaxed">
              Trading in financial instruments involves substantial risk of loss. The value of investments can go down as well as up, 
              and you may lose your entire investment. Only trade with money you can afford to lose. Past performance is not 
              indicative of future results. Please ensure you fully understand the risks involved and seek independent advice if necessary.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
