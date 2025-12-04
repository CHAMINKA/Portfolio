import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { PageLoader } from "@/components/PageLoader";
import { PageTransition } from "@/components/PageTransition";
import { MouseTrail } from "@/components/MouseTrail";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio | Chaminka Aththanayaka",
    template: "%s | Portfolio",
  },
  description: "Personal portfolio showcasing projects, skills, and experience",
  keywords: ["portfolio", "developer", "designer", "web development"],
  authors: [{ name: "Chaminka Aththanayaka" }],
  creator: "Chaminka Aththanayaka",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-portfolio.vercel.app",
    siteName: "Portfolio",
    title: "Portfolio | Chaminka Aththanayaka",
    description: "Personal portfolio showcasing projects, skills, and experience",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Chaminka Aththanayaka",
    description: "Personal portfolio showcasing projects, skills, and experience",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <PageLoader />
        <MouseTrail />
        <StructuredData type="website" />
        <div className="relative z-40">
          <Navigation />
        </div>
        <main className="min-h-screen" id="main-content">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}

