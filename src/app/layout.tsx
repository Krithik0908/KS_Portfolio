import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import SiteEffects from "@/components/SiteEffects";
import { PortfolioLoaderProvider } from "@/components/PortfolioLoader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Krithik S — Software Engineer & AI Builder",
  description:
    "Portfolio of Krithik S — IT student at LICET Chennai, software engineer and AI builder shipping polished products with Next.js, TypeScript, Groq AI, and MongoDB Atlas.",
  keywords: [
    "Krithik Saravanan",
    "Software Engineer",
    "AI Developer",
    "Next.js",
    "TypeScript",
    "Portfolio",
    "ProcureIQ",
    "SupplySync",
    "LICET Chennai",
    "Groq AI",
    "MERN Stack",
  ],
  authors: [{ name: "Krithik S" }],
  creator: "Krithik S",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Krithik S — Software Engineer & AI Builder",
    description:
      "IT student at LICET Chennai, building polished AI products with Next.js, TypeScript, and Groq AI.",
    siteName: "Krithik S",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krithik S — Software Engineer & AI Builder",
    description:
      "Software engineer and AI builder — ProcureIQ, SupplySync, and more. LICET Chennai.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-bg text-text-primary font-sans">
        <PortfolioLoaderProvider>
          <SiteEffects />
          {children}
        </PortfolioLoaderProvider>
      </body>
    </html>
  );
}
