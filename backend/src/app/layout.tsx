import type { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Meridian CMS',
  description: 'Content API and admin for the Meridian marketing site.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
