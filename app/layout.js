import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { GoogleTagManager } from "@next/third-parties/google";
import DeferredShellEffects from "./components/DeferredShellEffects";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata = {
  title: {
    default:
      "Shiraj Ahmed Laskar - Senior Frontend, Full-Stack, Shopify & AI Developer",
    template: "%s | Shiraj Ahmed Laskar",
  },
  description:
    "Shiraj Ahmed Laskar is a Senior Frontend & Full-Stack Web Developer (4+ years experience) specializing in React, Next.js, TypeScript, Shopify Liquid/Storefront APIs, RAG, MCP AI workflows, and scalable API & payment integrations.",
  keywords: [
    "Shiraj Ahmed Laskar",
    "Shiraj Ahmed",
    "Senior Frontend Developer",
    "Full Stack Web Developer",
    "Shopify Developer",
    "Shopify Liquid",
    "AI Workflow Specialist",
    "RAG Developer",
    "MCP Integration",
    "LLM API Integration",
    "Next.js Developer",
    "React.js Developer",
    "TypeScript Developer",
    "API Integration",
    "Razorpay Integration",
    "SaaS Developer",
    "Developer Tools",
  ].join(", "),
  authors: [{ name: "Shiraj Ahmed", url: "https://shirajahmed.com" }],
  creator: "Shiraj Ahmed",
  publisher: "Shiraj Ahmed",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://shirajahmed.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shirajahmed.com",
    title: "Shiraj Ahmed - Frontend Developer & Full Stack Engineer Portfolio",
    description:
      "Explore Shiraj Ahmed's portfolio featuring modern web applications, developer tools, and innovative projects built with React, Next.js, and cutting-edge technologies.",
    siteName: "Shiraj Ahmed Portfolio",
    images: [
      {
        url: "/shirajahmed.png",
        width: 1200,
        height: 630,
        alt: "Shiraj Ahmed - Frontend Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shiraj Ahmed - Frontend Developer & Full Stack Engineer",
    description:
      "Frontend Developer specializing in React, Next.js & modern web technologies. Check out my portfolio and free developer tools.",
    images: ["/shirajahmed.png"],
    creator: "@shirajahmed",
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
    yandex: "7beb7a6970791085",
  },
  category: "technology",
  classification: "Portfolio Website",
  referrer: "origin-when-cross-origin",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <GoogleTagManager gtmId="GTM-5PGCR2LN" />

        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/globe.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt"
          href="https://shirajahmed.com/llms.txt"
        />

        {/* Theme color */}
        <meta name="theme-color" content="#7c3aed" />
        <meta name="color-scheme" content="light dark" />

        {/* Additional SEO meta tags */}
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />

        {/* Structured Data - JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shiraj Ahmed Laskar",
              alternateName: "Shiraj Ahmed",
              jobTitle: "Senior Frontend & Full-Stack Web Developer | Shopify & AI Workflow Specialist",
              description:
                "Senior Frontend & Full-Stack Web Developer with 4 years of experience specializing in React.js, Next.js, TypeScript, Shopify Liquid & Storefront APIs, RAG, MCP, AI coding workflows, and RESTful API integrations.",
              url: "https://shirajahmed.com",
              image: "https://shirajahmed.com/shirajahmed.png",
              sameAs: [
                "https://github.com/shirajahmed",
                "https://www.linkedin.com/in/shirajahmed/",
                "https://twitter.com/shirajahmed",
              ],
              email: "mailto:shirajahmedlaskar@gmail.com",
              telephone: "+91-8254038057",
              address: {
                "@type": "PostalAddress",
                addressRegion: "Assam",
                addressCountry: "IN",
              },
              knowsAbout: [
                "React.js",
                "Next.js",
                "TypeScript",
                "JavaScript",
                "Shopify Liquid",
                "Shopify Online Store 2.0",
                "Retrieval-Augmented Generation (RAG)",
                "Model Context Protocol (MCP)",
                "LLM API Integration",
                "Gemini CLI",
                "Node.js",
                "PostgreSQL",
                "MySQL",
                "MongoDB",
                "REST APIs",
                "Razorpay",
                "Technical SEO",
              ],
              hasOccupation: {
                "@type": "Occupation",
                name: "Frontend Developer",
                occupationLocation: {
                  "@type": "Country",
                  name: "Global",
                },
              },
            }),
          }}
        />

        {/* Website Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Shiraj Ahmed Portfolio",
              url: "https://shirajahmed.com",
              description:
                "Portfolio website of Shiraj Ahmed featuring web development projects and online tools",
              author: {
                "@type": "Person",
                name: "Shiraj Ahmed",
              },
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://shirajahmed.com/tools?search={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.className} font-sans antialiased relative`}>
        <div className="content-wrapper">
          {children}
        </div>
        <DeferredShellEffects />
      </body>
    </html>
  );
}
