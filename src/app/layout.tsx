import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Engohub - Engineering Hub',
  description: 'A comprehensive platform for engineering resources, project management, and professional development.',
  keywords: ['engineering', 'project management', 'resources', 'training', 'consulting'],
  authors: [{ name: 'MadiyarMoldabayev' }],
  openGraph: {
    title: 'Engohub - Engineering Hub',
    description: 'A comprehensive platform for engineering resources and management',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
