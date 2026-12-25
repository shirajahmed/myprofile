export const metadata = {
  title: 'Base64, URL, HTML Entity & SHA Hash Tool',
  description:
    'Encode and decode Base64 (UTF-8 safe), URLs, HTML entities, and compute SHA-256 / SHA-512 hashes client-side via Web Crypto API.',
  keywords: 'base64 encoder, url decoder, html entity encoder, sha256 generator, sha512 hash, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/encoder-decoder' },
  openGraph: {
    title: 'Base64, URL, HTML Entity & SHA Hash Tool | Shiraj Ahmed',
    description: 'Instant Base64, URL, HTML entity encoding and SHA-256/512 hashing in your browser.',
    url: 'https://shirajahmed.com/tools/encoder-decoder',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Encoder Decoder Hash Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Base64, URL, HTML Entity & SHA Hash Tool',
    description: 'Client-side Base64, URL, HTML entity & SHA-256/512 utility.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Base64, URL, HTML Entity & SHA Hash Tool',
  url: 'https://shirajahmed.com/tools/encoder-decoder',
  description: 'Client-side Base64, URL, HTML entity encoder/decoder and Web Crypto SHA-256/512 hasher.',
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
