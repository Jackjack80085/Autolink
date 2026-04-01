import { Space_Grotesk, Outfit } from 'next/font/google'
import { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Autolink Infotech | ELV & IT Infrastructure Solutions in Bangalore',
  description: 'Autolink Infotech delivers comprehensive ELV and IT infrastructure solutions in Bangalore — CCTV surveillance, structured cabling, fire alarms, access control, networking, and more.',
  keywords: [
    'ELV solutions Bangalore',
    'IT infrastructure Bangalore',
    'CCTV installation Bangalore',
    'structured cabling Bangalore',
    'fire alarm systems Bangalore',
    'access control Bangalore',
    'networking solutions',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Autolink Infotech',
              description: 'ELV and IT Infrastructure Solutions in Bangalore',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Bangalore',
                addressRegion: 'Karnataka',
                addressCountry: 'IN',
              },
              telephone: '+91-80-XXXX-XXXX',
              email: 'info@autolinkinfotech.com',
              sameAs: ['https://linkedin.com', 'https://twitter.com'],
            }),
          }}
        />
      </head>
      <body className="font-body">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
