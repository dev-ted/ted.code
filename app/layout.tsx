import type React from "react"
import type { Metadata } from "next"

import { ClerkProvider } from "@clerk/nextjs"
import { shadcn } from "@clerk/ui/themes"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Toaster } from "@/components/ui/toaster"
import { PortfolioSplashCursor } from "@/components/portfolio-splash-cursor"
import { ConvexClientProvider } from "./ConvexClientProvider"
import "./globals.css"

import { Bebas_Neue, Instrument_Sans, JetBrains_Mono } from "next/font/google"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

export const metadata: Metadata = {
  title: "TED.CODE — Software Developer",
  description:
    "A Software developer who crafts beautiful, responsive, and engaging digital experiences.",

  icons: {
    icon: [
      {
        url: "/favicon-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const themeInitScript = `(function(){try{var k="theme";var t=localStorage.getItem(k);var d=document.documentElement;var m=window.matchMedia("(prefers-color-scheme: dark)");var r=t==="light"||t==="dark"?t:m.matches?"dark":"light";d.classList.remove("light","dark");d.classList.add(r);}catch(e){}})();`

  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        <script
          // Apply stored or system theme before first paint (avoids light → dark flash)
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body
        className={`${instrumentSans.variable} ${bebasNeue.variable} ${jetbrainsMono.variable} font-sans antialiased overflow-x-hidden`}
      >
        <ClerkProvider appearance={{ theme: shadcn }}>
          <ThemeProvider>
            <ConvexClientProvider>
              <div className="noise-overlay" aria-hidden="true" />
              <PortfolioSplashCursor />
              <SmoothScroll>{children}</SmoothScroll>
              <Toaster />
              <Analytics />
            </ConvexClientProvider>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
