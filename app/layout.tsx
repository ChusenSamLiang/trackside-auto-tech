import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import JsonLd from "../components/json-ld"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Trackside Auto Tech | Auto Repair & Collision in Jamaica, NY",
  description:
    "Certified mechanics in Jamaica, NY. Affordable, reliable, family-owned auto repair, collision services, and tire sales. Call 718-322-1212 for a free estimate.",
  keywords:
    "Auto Repair Jamaica NY, Collision Shop Queens, Tire Replacement 11417, mechanic Jamaica NY, car repair near me, 11417 auto repair",
  openGraph: {
    title: "Trackside Auto Tech | Auto Repair & Collision in Jamaica, NY",
    description:
      "Certified mechanics in Jamaica, NY. Affordable, reliable, family-owned auto repair, collision services, and tire sales.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#f97316",
  width: "device-width",
  initialScale: 1,
}

import { Phone } from "lucide-react"
import Link from "next/link"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        <nav
          className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100"
          style={{ position: 'fixed', top: 0, width: '100%', zIndex: 9999 }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center gap-3 whitespace-nowrap">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold text-xl">T</div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">Trackside Auto Tech</span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                <Link href="#services" className="text-sm font-medium text-gray-600 hover:text-orange-600 transition">Services</Link>
                <Link href="#request" className="text-sm font-medium text-gray-600 hover:text-orange-600 transition">Contact</Link>
                <a href="tel:7183221212" className="flex items-center gap-2 bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-200">
                  <Phone size={16} />
                  718-322-1212
                </a>
              </div>
            </div>
          </div>
        </nav>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
