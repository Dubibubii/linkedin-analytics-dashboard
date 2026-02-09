import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'LinkedIn Analytics Dashboard',
  description: 'Track your LinkedIn post performance and find the best times to post',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
