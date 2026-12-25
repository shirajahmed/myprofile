export const metadata = {
  title: '.env to JSON, YAML & Masked Share Converter',
  description:
    'Convert .env files to JSON, docker-compose YAML, or redact secret values for safe sharing in PRs and Slack — 100% client-side.',
  keywords: 'env to json, env to yaml, mask env secrets, docker compose env converter, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/env-converter' },
  openGraph: {
    title: '.env Converter & Secret Redactor | Shiraj Ahmed',
    description: 'Convert .env files to JSON/YAML or mask secret values locally in your browser.',
    url: 'https://shirajahmed.com/tools/env-converter',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: '.env Converter Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '.env Converter & Secret Redactor',
    description: 'Convert .env to JSON, YAML, or redacted shareable format safely.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: '.env Converter & Secret Redactor',
  url: 'https://shirajahmed.com/tools/env-converter',
  description: 'Client-side .env to JSON, YAML, and redacted example file generator.',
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
