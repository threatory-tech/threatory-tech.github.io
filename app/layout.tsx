import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google'
import { SmoothScroll } from '@/components/smooth-scroll'
import { site } from '@/lib/content'
import './globals.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' })
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://threatory-tech.github.io'),
  title: { default: `${site.name}: security products and offensive security`, template: `%s | ${site.short}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: '/', siteName: site.name, type: 'website' },
}

export const viewport: Viewport = { themeColor: '#070b14', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that JS is running, so scroll reveals may hide content until it scrolls in. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
