export const metadata = {
  title: 'Unix Timestamp & Epoch Converter - Free Dev Tool',
  description:
    'Convert Unix epoch timestamps (seconds or milliseconds) to human-readable local time, UTC, ISO 8601, and relative time with a live clock.',
  keywords: 'unix timestamp converter, epoch converter, iso 8601 converter, date to timestamp, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/timestamp-converter' },
  openGraph: {
    title: 'Unix Timestamp & Epoch Converter | Shiraj Ahmed',
    description: 'Live epoch clock and bidirectional timestamp ↔ date converter.',
    url: 'https://shirajahmed.com/tools/timestamp-converter',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Unix Timestamp Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unix Timestamp & Epoch Converter',
    description: 'Convert Unix timestamps to ISO/UTC/local dates instantly.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Unix Timestamp & Epoch Converter',
  url: 'https://shirajahmed.com/tools/timestamp-converter',
  description: 'Bidirectional Unix epoch timestamp and human-readable date converter with live clock.',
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
