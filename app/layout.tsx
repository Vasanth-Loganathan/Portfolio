import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import CustomCursor from '@/components/custom-cursor'
import ScrollProgress from '@/components/scroll-progress'
import ScrollRestorer from '@/components/scroll-restorer'
import DoodleBackground from '@/components/doodle-background'
import { ThemeProvider } from '@/components/theme-provider'
import { site } from '@/lib/site'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

// Browser UI colour (mobile address bar) — matches the page background
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
}

// Structured data: tells search engines this site is about a person, so they
// can connect it with the GitHub / LinkedIn / X profiles and either name.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.legalName,
  url: site.url,
  image: `${site.url}${site.photo}`,
  jobTitle: site.jobTitle,
  description: site.description,
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'PSG College of Technology',
  },
  knowsAbout: ['Full Stack Development', 'Machine Learning', 'Cloud Computing', 'AWS'],
  sameAs: site.socials,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  keywords: [...site.keywords],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  // Link previews (LinkedIn, WhatsApp, Slack, Discord, X…)
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: `${site.name} — Portfolio`,
    title: site.title,
    description: site.description,
    locale: 'en_US',
    firstName: 'Vasanth',
    lastName: 'Loganathan',
    images: [
      {
        ...site.previewImage,
        alt: `${site.name} — portfolio home page`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: site.twitterHandle,
    title: site.title,
    description: site.description,
    images: [site.previewImage.url],
  },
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
        <script
          type="application/ld+json"
          // Escape '<' so the JSON can never close the script tag early
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
          }}
        />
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