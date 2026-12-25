export const metadata = {
  title: 'HTTP Status Code Lookup & Cheat Sheet - Free Dev Tool',
  description:
    'Searchable HTTP status code reference (1xx–5xx) with clear explanations and when to return each status code in REST APIs.',
  keywords: 'http status codes, 404 meaning, 401 vs 403, rest api status codes, http cheat sheet, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/http-status-codes' },
  openGraph: {
    title: 'HTTP Status Code Lookup | Shiraj Ahmed',
    description: 'Fast searchable reference for HTTP 1xx–5xx response codes and REST API guidance.',
    url: 'https://shirajahmed.com/tools/http-status-codes',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'HTTP Status Codes Lookup' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTTP Status Code Lookup',
    description: 'Instant searchable HTTP 1xx–5xx cheat sheet for backend & frontend engineers.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'HTTP Status Code Lookup',
  url: 'https://shirajahmed.com/tools/http-status-codes',
  description: 'Searchable HTTP status code reference covering 1xx through 5xx codes.',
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
