export const metadata = {
  title: 'robots.txt & XML Sitemap Generator - SEO Tool',
  description:
    'Generate valid robots.txt, Next.js robots.js, and sitemap.xml files visually for technical SEO and crawl optimization.',
  keywords: 'robots.txt generator, xml sitemap generator, nextjs robots.js, technical seo tool, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/robots-sitemap-generator' },
  openGraph: {
    title: 'robots.txt & XML Sitemap Generator | Shiraj Ahmed',
    description: 'Create clean robots.txt, Next.js robots.js, and sitemap.xml files in seconds.',
    url: 'https://shirajahmed.com/tools/robots-sitemap-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'robots.txt and Sitemap Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'robots.txt & XML Sitemap Generator',
    description: 'Generate robots.txt, Next.js robots.js, and XML sitemaps visually.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'robots.txt & XML Sitemap Generator',
  url: 'https://shirajahmed.com/tools/robots-sitemap-generator',
  description: 'Technical SEO generator for robots.txt, Next.js robots.js, and sitemap.xml files.',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Shiraj Ahmed' },
};

export default function Layout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
