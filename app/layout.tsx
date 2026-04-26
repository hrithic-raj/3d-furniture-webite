import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Al Masader Woodwork | Interior Fit-Out & Custom Woodwork UAE',
  description:
    'Premier interior fit-out and custom woodwork company in the UAE. Serving residential, commercial & retail projects since 1996. Custom furniture, office fitouts, renovation works, polishing and finishing.',
  keywords:
    'custom furniture UAE, office fitout Dubai, interior fit-out Sharjah, woodwork UAE, carpentry Dubai, exhibition stands UAE, kiosks UAE, renovation works Dubai',
  openGraph: {
    title: 'Al Masader Woodwork | UAE',
    description: 'Interior Fit-Out & Custom Woodwork since 1996',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
