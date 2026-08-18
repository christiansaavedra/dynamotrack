import { Geist_Mono, Manrope, Oxanium } from "next/font/google"

export const oxaniumHeading = Oxanium({
  subsets: ["latin"],
  variable: "--font-heading",
})

export const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans" })

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})
