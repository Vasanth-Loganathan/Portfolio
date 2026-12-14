import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import CustomCursor from '@/components/custom-cursor'
import ScrollProgress from '@/components/scroll-progress'
import ScrollRestorer from '@/components/scroll-restorer'
import DoodleBackground from '@/components/doodle-background'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: "Vasanth's Portfolio",
  description: 'Your Next Door Software Developer and Data Analyst',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🧑‍💻</text></svg>',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class on <html>
    // before React hydrates, so the server and client class lists differ.
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-foreground">
        {/* Saved choice ('theme' in localStorage) wins, else the OS setting */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* Subtle background doodles — z:0 */}
          <DoodleBackground />

          {/* Crosshair cursor — z:9999 */}
          <CustomCursor />

          {/* All page content */}
          <div className="relative" style={{ zIndex: 3 }}>
            <ScrollRestorer />
            <ScrollProgress />
            {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}