import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/hooks/use-theme"
import { ColorSettingsProvider } from "@/hooks/use-color-settings"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Stock Manager",
  description: "Mini Stock Manager Application",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      <body>
        <ThemeProvider defaultTheme="system" storageKey="stock-manager-theme">
          <ColorSettingsProvider>{children}</ColorSettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
