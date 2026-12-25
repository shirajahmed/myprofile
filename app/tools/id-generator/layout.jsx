export const metadata = {
  title: 'UUID v4 & Random ID Generator (Bulk CSPRNG)',
  description:
    'Bulk-generate cryptographically secure UUID v4 and URL-safe Nanoid-style identifiers with prefix, uppercase, and hyphen toggles.',
  keywords: 'uuid generator, bulk uuid v4, nanoid generator, random id generator, csprng id, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/id-generator' },
  openGraph: {
    title: 'UUID v4 & Random ID Generator | Shiraj Ahmed',
    description: 'Generate bulk UUID v4 and URL-safe Nanoid strings 100% locally in your browser.',
    url: 'https://shirajahmed.com/tools/id-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'UUID & ID Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UUID v4 & Random ID Generator',
    description: 'Bulk CSPRNG UUID v4 and URL-safe random ID generator.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'UUID v4 & Random ID Generator',
  url: 'https://shirajahmed.com/tools/id-generator',
  description: 'Client-side bulk CSPRNG UUID v4 and URL-safe ID generator.',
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
