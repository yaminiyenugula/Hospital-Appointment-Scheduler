import type { Metadata } from 'next'
import 'bootstrap/dist/css/bootstrap.min.css'

export const metadata: Metadata = {
  title: 'Hospital Appointment Scheduler',
  description: 'Internal hospital scheduling system',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-light">{children}</body>
    </html>
  )
}
