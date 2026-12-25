export const metadata = {
  title: 'Free Invoice & Estimate Generator (Print / PDF)',
  description:
    'Create professional freelance invoices and estimates with line items, tax/GST %, discounts, currency switcher, and clean print-to-PDF export.',
  keywords: 'invoice generator, free pdf invoice maker, freelance invoice builder, gst invoice generator, online tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/invoice-generator' },
  openGraph: {
    title: 'Free Invoice & Estimate Generator | Shiraj Ahmed',
    description: 'Build clean, printable PDF invoices with tax and discounts locally in your browser.',
    url: 'https://shirajahmed.com/tools/invoice-generator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Invoice Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Invoice & Estimate Generator',
    description: 'Client-side freelance invoice builder with tax, discounts & PDF print.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Free Invoice & Estimate Generator',
  url: 'https://shirajahmed.com/tools/invoice-generator',
  description: 'Client-side freelance invoice generator with line items, tax, and print-to-PDF export.',
  applicationCategory: 'BusinessApplication',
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
