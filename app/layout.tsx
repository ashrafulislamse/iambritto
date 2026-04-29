import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "BRITTO — The voice you didn't know you needed.",
  description:
    "Official website of BRITTO — Bangladeshi singer, songwriter & performer. Listen to Echoes & Embers, watch live performances, and join the Inner Circle.",
  keywords: ["Britto", "Bangladeshi singer", "songwriter", "musician", "Echoes and Embers", "Bangladesh music", "iambritto"],
  authors: [{ name: "Md Ashraful Islam" }],
  creator: "Md Ashraful Islam",
  openGraph: {
    title: "BRITTO — The voice you didn't know you needed.",
    description: "Official website of BRITTO — Bangladeshi singer, songwriter & performer.",
    url: "https://iambritto.me",
    siteName: "BRITTO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BRITTO — The voice you didn't know you needed.",
    description: "Official website of BRITTO — Bangladeshi singer, songwriter & performer.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#09080A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground overflow-x-hidden">
        <div className="film-grain" aria-hidden="true" />
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
