export const metadata = {
  title: 'SQL Query Formatter & Minifier - Free Database Tool',
  description:
    'Beautify or minify SQL queries (PostgreSQL, MySQL, SQLite) with automatic clause indentation, keyword casing, and .sql export.',
  keywords: 'sql formatter, sql beautifier, sql minifier, format postgresql query, mysql formatter, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/sql-formatter' },
  openGraph: {
    title: 'SQL Query Formatter & Minifier | Shiraj Ahmed',
    description: 'Format messy SQL queries cleanly with uppercase/lowercase keyword toggles.',
    url: 'https://shirajahmed.com/tools/sql-formatter',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'SQL Formatter Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SQL Query Formatter & Minifier',
    description: 'Cleanly format and minify SQL queries 100% client-side.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'SQL Query Formatter & Minifier',
  url: 'https://shirajahmed.com/tools/sql-formatter',
  description: 'Client-side SQL query formatter, keyword cased beautifier, and minifier.',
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
