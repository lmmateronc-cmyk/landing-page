import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Lina Marcela Materón Chacón | Comunicadora Estratégica',
  description: 'Construyo narrativas que conectan, inspiran y transforman. Consultoría de marca personal y comunicación estratégica.',
  openGraph: {
    title: 'Lina Marcela Materón Chacón',
    description: 'Comunicadora Estratégica & Consultora de Marca Personal',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
