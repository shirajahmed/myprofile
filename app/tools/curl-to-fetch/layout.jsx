export const metadata = {
  title: 'cURL to Fetch & Axios Converter - Free Dev Tool',
  description:
    'Convert cURL commands from DevTools or API docs into clean JavaScript fetch() or Axios code snippets instantly in your browser.',
  keywords: 'curl to fetch, curl to axios, curl converter, api snippet generator, javascript fetch converter',
  alternates: { canonical: 'https://shirajahmed.com/tools/curl-to-fetch' },
  openGraph: {
    title: 'cURL to Fetch & Axios Converter | Shiraj Ahmed',
    description: 'Paste any cURL command and generate clean fetch() or axios code instantly.',
    url: 'https://shirajahmed.com/tools/curl-to-fetch',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'cURL to Fetch Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'cURL to Fetch & Axios Converter',
    description: 'Instant cURL → JavaScript fetch() / Axios conversion.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'cURL to Fetch & Axios Converter',
  url: 'https://shirajahmed.com/tools/curl-to-fetch',
  description: 'Convert cURL commands into JavaScript fetch() or Axios snippets client-side.',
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
