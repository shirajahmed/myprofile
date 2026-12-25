export const metadata = {
  title: 'EMI & Home / Car Loan Calculator with Breakdown',
  description:
    'Calculate monthly loan EMI, total interest payable, principal vs interest ratio, and total payment instantly in your browser.',
  keywords: 'emi calculator, home loan emi, car loan calculator, interest breakdown, finance tool',
  alternates: { canonical: 'https://shirajahmed.com/tools/emi-calculator' },
  openGraph: {
    title: 'EMI & Loan Breakdown Calculator | Shiraj Ahmed',
    description: 'Compute monthly EMI, total interest, and principal/interest split visually.',
    url: 'https://shirajahmed.com/tools/emi-calculator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'EMI Calculator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EMI & Loan Breakdown Calculator',
    description: 'Instant monthly EMI & principal-vs-interest visualization.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'EMI & Loan Breakdown Calculator',
  url: 'https://shirajahmed.com/tools/emi-calculator',
  description: 'Calculate monthly loan EMI, total interest, and principal breakdown.',
  applicationCategory: 'FinanceApplication',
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
