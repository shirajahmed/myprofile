export const metadata = {
  title: 'Freelance Hourly Rate & Annual Income Calculator',
  description:
    'Calculate your ideal freelance hourly, daily, and project rate from target annual income, expenses, tax buffer, and billable hours.',
  keywords: 'freelance hourly rate calculator, consultant rate calculator, ctc to hourly rate, freelancer pricing tool',
  alternates: { canonical: 'https://shirajahmed.com/tools/freelance-rate-calculator' },
  openGraph: {
    title: 'Freelance Hourly Rate Calculator | Shiraj Ahmed',
    description: 'Price your freelance work sustainably using target income, expenses, and billable hours.',
    url: 'https://shirajahmed.com/tools/freelance-rate-calculator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Freelance Rate Calculator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Freelance Hourly Rate Calculator',
    description: 'Compute ideal hourly, daily, and weekly freelance rates.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Freelance Hourly Rate Calculator',
  url: 'https://shirajahmed.com/tools/freelance-rate-calculator',
  description: 'Calculate sustainable freelance hourly, daily, and monthly rates.',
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
