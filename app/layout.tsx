import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Adiron Cipta Kreasi - Interior Design Studio",
  description: "Kami menghadirkan solusi desain interior yang elegan dan fungsional untuk rumah dan kantor Anda.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/logo-adiron.jpg",
        media: "(prefers-color-scheme: light)",
        type: "image/jpeg",
      },
      {
        url: "/logo-adiron.jpg",
        media: "(prefers-color-scheme: dark)",
        type: "image/jpeg",
      },
      {
        url: "/logo-adiron.jpg",
        type: "image/jpeg",
      },
    ],
    apple: "/logo-adiron.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={`font-sans antialiased`}>
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
