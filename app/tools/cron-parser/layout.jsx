export const metadata = {
  title: 'Cron Expression Parser & Schedule Preview',
  description:
    'Inspect 5-field cron expressions and preview the next 5 upcoming scheduled run times in local time.',
  keywords: 'cron parser, cron expression generator, crontab tester, schedule preview, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/cron-parser' },
  openGraph: {
    title: 'Cron Expression Parser | Shiraj Ahmed',
    description: 'Understand 5-field cron schedules and preview the next 5 run timestamps.',
    url: 'https://shirajahmed.com/tools/cron-parser',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Cron Expression Parser' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cron Expression Parser',
    description: 'Inspect cron expressions and preview next 5 execution times.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Cron Expression Parser',
  url: 'https://shirajahmed.com/tools/cron-parser',
  description: 'Client-side 5-field cron expression parser and upcoming schedule previewer.',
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
