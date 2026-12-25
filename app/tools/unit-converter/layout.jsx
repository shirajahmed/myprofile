export const metadata = {
  title: 'Universal Unit Converter - Length, Weight, Temp & Data',
  description:
    'Convert between length, weight, temperature, speed, and digital storage (B/KB/MB/GB/TB) units instantly in your browser.',
  keywords: 'unit converter, length converter, weight converter, celsius to fahrenheit, data storage converter',
  alternates: { canonical: 'https://shirajahmed.com/tools/unit-converter' },
  openGraph: {
    title: 'Universal Unit Converter | Shiraj Ahmed',
    description: 'Fast everyday converter for length, weight, temperature, speed, and storage.',
    url: 'https://shirajahmed.com/tools/unit-converter',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Universal Unit Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Universal Unit Converter',
    description: 'Convert length, weight, temperature, speed, and storage units instantly.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Universal Unit Converter',
  url: 'https://shirajahmed.com/tools/unit-converter',
  description: 'Instant unit converter for length, weight, temperature, speed, and digital storage.',
  applicationCategory: 'UtilitiesApplication',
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
