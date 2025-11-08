import type React from "react"
import type { Metadata } from "next"
import Image from "next/image"
import { Inter, Roboto_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"

// ✅ Fonts
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-mono" })

// ✅ Metadata
export const metadata: Metadata = {
  title: "Trufe - Pre-Order Platform",
  description: "Premium pre-order platform with modern design",
  generator: "",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${robotoMono.variable} font-sans antialiased relative`}
      >
        {/* ✅ Background image */}
        <div className="fixed inset-0 -z-10">
          <Image
            src="/background.jpg"
            alt="Background"
            fill
            priority
            className="object-cover object-center opacity-60 dark:opacity-40 transition-opacity duration-300"
          />
        </div>

        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main className="min-h-screen relative z-10">{children}</main>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
