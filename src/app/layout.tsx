import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TopContactBar from '@/components/TopContactBar'
import WhatsAppButton from '@/components/WhatsAppButton'
import { industryCount } from '@/data/company'
import './globals.css'
import './tokens.css'
import './base.css'
import './site.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { default: 'Paras Chem India - Leading Chemical Distributor', template: '%s | Paras Chem India' },
  description: 'One of the leading suppliers of a wide range of chemicals — pharmaceuticals, paints, oils, specialty chemicals, detergents, preservatives & cleaning chemicals. 27+ years of operational excellence.'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Radio+Canada+Big:wght@400;700&family=Radio+Canada:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <TopContactBar />
        <Header />
        <main id="main">{children}</main>
        <Footer industryCount={industryCount} />
        <WhatsAppButton />
      </body>
    </html>
  )
}
