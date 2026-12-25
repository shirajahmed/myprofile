export const metadata = {
  title: 'JSON to CSV & CSV to JSON Converter',
  description:
    'Convert JSON arrays to downloadable CSV spreadsheets and parse CSV back into clean formatted JSON — 100% client-side.',
  keywords: 'json to csv, csv to json, json csv converter, export json to excel, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/json-to-csv' },
  openGraph: {
    title: 'JSON ↔ CSV Converter | Shiraj Ahmed',
    description: 'Bidirectional JSON to CSV and CSV to JSON converter with download export.',
    url: 'https://shirajahmed.com/tools/json-to-csv',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'JSON to CSV Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON ↔ CSV Converter',
    description: 'Convert API JSON arrays to CSV or CSV back to JSON instantly.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'JSON to CSV & CSV to JSON Converter',
  url: 'https://shirajahmed.com/tools/json-to-csv',
  description: 'Bidirectional JSON array and CSV spreadsheet converter with download export.',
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
