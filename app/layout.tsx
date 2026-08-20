import type React from "react";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-config";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import BackgroundEffect from "@/components/background-effect";
import { Analytics } from "@vercel/analytics/next";
import CustomCursor from "@/components/custom-cursor";
import { CursorProvider } from "@/context/cursor-context";
import Chatbot from "@/components/chatbot";
import LenisProvider from "@/components/lenis-provider";

// Preload fonts to ensure they're available
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: true,
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  preload: true,
  display: "swap",
});

const siteUrl = getSiteUrl();
const seoTitle = "Ameer Hamza | AI, Web, and Cloud Engineer";
const seoDescription =
  "Ameer Hamza portfolio showcasing AI engineering, full-stack web development, backend APIs, cloud deployment, and production-ready projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: "%s | Ameer Hamza",
  },
  description: seoDescription,
  applicationName: "Ameer Hamza Portfolio",
  creator: "Ameer Hamza",
  publisher: "Ameer Hamza",
  authors: [{ name: "Ameer Hamza", url: siteUrl }],
  keywords: [
    "Ameer",
    "Ameer Hamza",
    "Hamza",
    "Hamza Ameer",
    "Ameer developer",
    "Ameer Hamza portfolio",
    "AI engineer",
    "full stack developer",
    "cloud engineer",
    "Ameer Hamza projects",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: siteUrl,
    siteName: "Ameer Hamza Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/ameerHamzaPhoto.png",
        width: 1200,
        height: 630,
        alt: "Ameer Hamza Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ameer Hamza | AI, Web, and Cloud Engineer",
    description: seoDescription,
    images: ["/ameerHamzaPhoto.png"],
  },
  generator: "v0.dev",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ameer Hamza Portfolio",
    url: siteUrl,
    inLanguage: "en-US",
    description: seoDescription,
    publisher: {
      "@type": "Person",
      name: "Ameer Hamza",
      url: siteUrl,
    },
  };

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ameer Hamza",
    alternateName: ["Hamza Ameer"],
    description: seoDescription,
    url: siteUrl,
    image: `${siteUrl}/ameerHamzaPhoto.png`,
    jobTitle: "AI, Web, and Cloud Engineer",
    email: "mailto:ameerhmza547@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    mainEntityOfPage: siteUrl,
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Engineering & Technology, Taxila",
      },
    ],
    knowsAbout: [
      "AI Engineering",
      "LLM Applications",
      "Full-Stack Web Development",
      "Backend APIs",
      "Cloud Deployment",
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "AWS",
    ],
    sameAs: [
      "https://github.com/ameerhamza",
      "https://www.linkedin.com/in/ameer-hamza/",
      "https://leetcode.com/u/ameer-hamza/",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to improve font loading performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}
        suppressHydrationWarning
      >
        <LenisProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <CursorProvider>
              <BackgroundEffect />
              <Analytics />
              {children}
              <CustomCursor />
              <Chatbot />
              <Toaster />
            </CursorProvider>
          </ThemeProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
