import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bal Mitra Mandal Bhilad 2026',
  description: 'Ganesh Utsav Management System',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif' }}>{children}</body>
    </html>
  )
}
