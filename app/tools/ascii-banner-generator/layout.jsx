export const metadata = {
  title: 'CLI & ASCII Box Banner Generator - Free Dev Tool',
  description:
    'Generate clean Unicode box, double-line, hash, and comment banners for CLI scripts, README headers, and code sections.',
  keywords: 'ascii banner generator, cli banner maker, unicode box text, code comment banner, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/ascii-banner-generator' },
  openGraph: {
    title: 'CLI & ASCII Box Banner Generator | Shiraj Ahmed',
    description: 'Create clean Unicode box and comment banners for terminals and READMEs.',
    url: 'https://shirajahmed.com/tools/ascii-banner-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'ASCII Banner Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CLI & ASCII Box Banner Generator',
    description: 'Instant CLI, README, and comment box banners.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CLI & ASCII Box Banner Generator',
  url: 'https://shirajahmed.com/tools/ascii-banner-generator',
  description: 'Client-side Unicode box, double-line, and code comment banner generator.',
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
