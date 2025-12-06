import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// SEO Metadata
export const metadata: Metadata = {
  title: "Discover Abu Dhabi — Exclusive Offers & Top Attractions",
  description:
    "Explore Abu Dhabi's iconic attractions including Sheikh Zayed Grand Mosque, Louvre Abu Dhabi, Ferrari World, and more. Get exclusive offers on theme parks and cultural experiences.",
  keywords: [
    "Abu Dhabi",
    "UAE tourism",
    "Sheikh Zayed Grand Mosque",
    "Louvre Abu Dhabi",
    "Ferrari World",
    "Yas Island",
    "travel deals",
  ],
  authors: [{ name: "Discover Abu Dhabi" }],
  openGraph: {
    title: "Discover Abu Dhabi — Your Extraordinary Journey",
    description: "From iconic mosques to world-class theme parks, experience the magic of the UAE capital.",
    url: "https://discover-abudhabi.com",
    siteName: "Discover Abu Dhabi",
    images: [
      {
        url: "/abu-dhabi-skyline-sheikh-zayed-grand-mosque-panora.jpg",
        width: 1200,
        height: 630,
        alt: "Abu Dhabi skyline featuring Sheikh Zayed Grand Mosque",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover Abu Dhabi — Exclusive Offers & Top Attractions",
    description: "Explore Abu Dhabi's iconic attractions and get exclusive travel deals.",
    images: ["/abu-dhabi-tourism-promotional-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

// Viewport configuration
export const viewport: Viewport = {
  themeColor: "#0ea5a4",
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
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
