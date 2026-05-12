import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: 'Venkat Thota | AI & ML Engineer | Java Full Stack Developer',
  description: 'Portfolio of Venkat Thota - AI & ML Engineer, Java Full Stack Developer, and SAP BTP Enthusiast. Building AI-powered and scalable full-stack applications.',
  keywords: ['AI', 'Machine Learning', 'Java', 'Full Stack Developer', 'SAP BTP', 'SAP Fiori', 'Spring Boot', 'React'],
  authors: [{ name: 'Venkat Thota' }],
  creator: 'Venkat Thota',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Venkat Thota | AI & ML Engineer',
    description: 'Building AI-powered and scalable full-stack applications with Java, SAP, and Machine Learning.',
    siteName: 'Venkat Thota Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venkat Thota | AI & ML Engineer',
    description: 'Building AI-powered and scalable full-stack applications with Java, SAP, and Machine Learning.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
