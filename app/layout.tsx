import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import ScrollRestorer from '@/components/scroll-restorer'
import { ThemeProvider } from '@/components/theme-provider'
import { site } from '@/lib/site'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

// Browser UI colour (mobile address bar) — matches the page background
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0d10' },
  ],
}

// Structured data: tells search engines this site is about a person, so they
// can connect it with the GitHub / LinkedIn / X profiles and either name.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.alternateName,
  url: site.url,
  jobTitle: site.jobTitle,
  description: site.description,
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'PSG College of Technology',
  },
  knowsAbout: ['Full Stack Development', 'Machine Learning', 'Cloud Computing', 'Observability', 'Java', 'Spring Boot', 'AWS'],
  sameAs: site.socials,
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [...site.keywords],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  // Google Search Console ownership check — keep it, or Search Console access is lost
  verification: { google: 'SWRXczcnNwE4HMFkr97ZjzyvcyK5ghy0NwMjs_kUyKI' },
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
  // Tab icon: app/icon.svg (VL monogram), picked up by Next automatically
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
        {/* Dark console by default; a saved choice ('theme' in localStorage) wins */}
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <ScrollRestorer />
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}