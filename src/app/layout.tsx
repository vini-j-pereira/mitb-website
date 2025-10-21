import Header from '@/_components/header'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MTB',
  description: 'Seu site MTB',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <body className="min-h-screen">
        {/* Header fixo */}
        <Header/>
        {/* Conteúdo principal */}
        <main className="relative">
          {children}
        </main>
      </body>
    </html>
  )
}
