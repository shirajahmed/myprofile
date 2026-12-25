export const metadata = {
  title: 'URL & Query String Parser - Free Developer Tool',
  description:
    'Parse any URL into protocol, host, pathname, hash, and editable query parameters. Rebuild clean URLs and copy parameters 100% client-side.',
  keywords: 'url parser, query string parser, url builder, url decoder, developer tools, free online tool',
  alternates: { canonical: 'https://shirajahmed.com/tools/url-parser' },
  openGraph: {
    title: 'URL & Query String Parser | Shiraj Ahmed',
    description: 'Break down any URL, edit query params live, and copy clean rebuilt URLs in your browser.',
    url: 'https://shirajahmed.com/tools/url-parser',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'URL Parser Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'URL & Query String Parser',
    description: 'Inspect and edit URL query parameters instantly — 100% client-side.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'URL & Query String Parser',
  url: 'https://shirajahmed.com/tools/url-parser',
  description: 'Parse URLs into components, edit query string parameters live, and rebuild clean URLs.',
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
