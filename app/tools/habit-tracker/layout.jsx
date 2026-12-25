export const metadata = {
  title: 'Habit & Daily Task Tracker (Offline / LocalStorage)',
  description:
    'Simple private daily habit and task tracker with priority tags, completion progress bar, localStorage persistence, and JSON backup.',
  keywords: 'habit tracker, daily task tracker, todo checklist, offline task manager, productivity tool',
  alternates: { canonical: 'https://shirajahmed.com/tools/habit-tracker' },
  openGraph: {
    title: 'Habit & Daily Task Tracker | Shiraj Ahmed',
    description: 'Track daily habits and priority tasks privately with offline localStorage persistence.',
    url: 'https://shirajahmed.com/tools/habit-tracker',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Habit & Task Tracker' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Habit & Daily Task Tracker',
    description: 'Private offline daily habit & priority checklist.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Habit & Daily Task Tracker',
  url: 'https://shirajahmed.com/tools/habit-tracker',
  description: 'Client-side daily habit and priority task tracker with localStorage persistence.',
  applicationCategory: 'ProductivityApplication',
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
