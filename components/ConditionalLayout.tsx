'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import RiskWarning from './RiskWarning'
import WhatsAppButton from './WhatsAppButton'

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAuthPage = pathname === '/login' || pathname === '/signup'
  const isDashboardPage = pathname?.startsWith('/dashboard')

  if (isAuthPage || isDashboardPage) {
    return <>{children}</>
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <RiskWarning />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

