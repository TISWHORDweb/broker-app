'use client'

import { FiMessageCircle } from 'react-icons/fi'

export default function WhatsAppButton() {
  const whatsappNumber = '1234567890' // Replace with your actual WhatsApp number
  const message = encodeURIComponent('Hello, I would like to know more about FXTraders.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 transform hover:scale-110 group"
      aria-label="Contact us on WhatsApp"
    >
      <FiMessageCircle size={28} className="group-hover:rotate-12 transition-transform duration-300" />
      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
        1
      </div>
    </a>
  )
}






