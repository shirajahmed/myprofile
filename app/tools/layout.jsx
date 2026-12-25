import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "45+ Free Online Developer, AI, Design & Productivity Tools",
  description:
    "Explore 45+ free, fast, privacy-friendly client-side tools: JSON/SQL/GraphQL formatters, JWT decoder, Regex tester, RAG chunk visualizer, AI token estimator, Shopify schema builder, QR/PDF invoice generators, and more.",
  keywords:
    "free developer tools, online dev utilities, json formatter, jwt decoder, regex tester, rag chunk visualizer, shopify schema generator, css generator, invoice generator, productivity tools",
  alternates: {
    canonical: "https://shirajahmed.com/tools",
  },
  openGraph: {
    title: "45+ Free Developer, AI & Productivity Tools | Shiraj Ahmed",
    description:
      "45+ client-side tools for engineers, designers, freelancers, and everyday workflows — zero tracking, zero sign-up.",
    url: "https://shirajahmed.com/tools",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://shirajahmed.com/shirajahmed.png",
        width: 1200,
        height: 630,
        alt: "Free Developer & Productivity Tools by Shiraj Ahmed",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "45+ Free Developer, AI & Productivity Tools",
    description:
      "Fast client-side formatters, AI/RAG tools, security utilities, generators, and everyday calculators.",
    images: ["https://shirajahmed.com/shirajahmed.png"],
    creator: "@shirajahmed",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Free Developer, AI & Productivity Tools",
  url: "https://shirajahmed.com/tools",
  description:
    "A collection of 45+ free, privacy-friendly client-side tools for web developers, AI engineers, freelancers, and everyday productivity.",
  author: {
    "@type": "Person",
    name: "Shiraj Ahmed Laskar",
    url: "https://shirajahmed.com",
  },
};

export default function ToolsLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="pt-16 min-h-screen">{children}</main>
    </>
  );
}
