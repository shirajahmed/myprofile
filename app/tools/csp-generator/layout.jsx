export const metadata = {
  title: 'Security Header & CSP Generator - Next.js / Nginx',
  description:
    'Build Content-Security-Policy (CSP), HSTS, X-Frame-Options, and Permissions-Policy headers and export Next.js, Nginx, or Vercel configs.',
  keywords: 'csp generator, security headers generator, nextjs security headers, nginx security headers, hsts config',
  alternates: { canonical: 'https://shirajahmed.com/tools/csp-generator' },
  openGraph: {
    title: 'Security Header & CSP Generator | Shiraj Ahmed',
    description: 'Visual builder for CSP & HTTP security headers exporting Next.js, Nginx, and Vercel configs.',
    url: 'https://shirajahmed.com/tools/csp-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'CSP & Security Header Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Security Header & CSP Generator',
    description: 'Generate production-ready CSP, HSTS, and security headers.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Security Header & CSP Generator',
  url: 'https://shirajahmed.com/tools/csp-generator',
  description: 'Interactive HTTP security header and Content-Security-Policy configuration generator.',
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
