import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "APISpark - Enterprise SaaS Development Platform",
  description:
    "APISpark is a cutting-edge SaaS development platform that empowers businesses to build, scale, and innovate faster. Trusted by enterprises worldwide.",
  generator: "APISpark.dev",
  keywords: "SaaS, API development, enterprise software, business automation, scalable solutions",
  authors: [{ name: "APISpark Team" }],
  openGraph: {
    title: "APISpark - Enterprise SaaS Development Platform",
    description:
      "Empowering businesses to build, scale, and innovate faster with our cutting-edge SaaS development platform.",
    url: "https://apispark.dev",
    siteName: "APISpark",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
