export const metadata = {
  title: 'JWT Decoder & Inspector (100% Client-Side)',
  description:
    'Safely decode JSON Web Tokens (JWT) header, payload, and live expiration status locally in your browser — tokens never leave your device.',
  keywords: 'jwt decoder, jwt inspector, decode json web token, jwt expiry checker, security developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/jwt-decoder' },
  openGraph: {
    title: 'JWT Decoder & Inspector | Shiraj Ahmed',
    description: 'Decode JWT header, payload, and expiration claims 100% privately in your browser.',
    url: 'https://shirajahmed.com/tools/jwt-decoder',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'JWT Decoder & Inspector' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JWT Decoder & Inspector',
    description: 'Decode JWT tokens privately in your browser without sending them to any server.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'JWT Decoder & Inspector',
  url: 'https://shirajahmed.com/tools/jwt-decoder',
  description: 'Client-side JSON Web Token decoder and expiration status inspector.',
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
