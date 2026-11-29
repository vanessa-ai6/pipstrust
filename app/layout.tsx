import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import Preloader from '@/components/ui/Preloader'
import { LOGO_SRC, PRELOADER_BOOT_SCRIPT } from '@/config/preloader'
import './globals.css'
import { Providers } from '@/components/layout/Providers'
import Translator from '@/components/home/Translator'

export const metadata: Metadata = {
  title: { default: 'PipsTrust — Professional Investment Platform', template: '%s | PipsTrust' },
  description: 'Grow your wealth with PipsTrust — crypto, forex, stocks, and real estate investments with guaranteed returns.',
  keywords: ['investment', 'crypto', 'forex', 'trading', 'PipsTrust'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_BOOT_SCRIPT }} />
        <link rel="preload" as="image" href={LOGO_SRC} fetchPriority="high" />
        <noscript>
          <style>{`.pt-preloader{display:none!important}html[data-preloader]{overflow:auto!important}`}</style>
        </noscript>
      </head>
      <body>
        <Preloader />
        <div id="app-root">
          <Providers>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: '#171717',
                  color: '#f5f5f5',
                  border: '1px solid #2a2a2a',
                  borderRadius: '10px',
                  fontSize: '14px',
                },
                success: { iconTheme: { primary: '#10b981', secondary: '#0a0a0a' } },
                error: { iconTheme: { primary: '#ef4444', secondary: '#0a0a0a' } },
              }}
            />
            <Translator />
          </Providers>
        </div>
      </body>
    </html>
  )
}
