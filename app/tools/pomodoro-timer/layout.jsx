export const metadata = {
  title: 'Pomodoro & Focus Timer - Free Productivity Tool',
  description:
    'Distraction-free Pomodoro focus timer with customizable work/break intervals, session tracking, live tab countdown, and gentle Web Audio chime.',
  keywords: 'pomodoro timer, focus timer, study timer, productivity tool, deep work timer',
  alternates: { canonical: 'https://shirajahmed.com/tools/pomodoro-timer' },
  openGraph: {
    title: 'Pomodoro & Focus Timer | Shiraj Ahmed',
    description: 'Clean Pomodoro timer with work/break presets and subtle chime alerts.',
    url: 'https://shirajahmed.com/tools/pomodoro-timer',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Pomodoro Focus Timer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pomodoro & Focus Timer',
    description: 'Stay in flow with customizable focus sessions and break alerts.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Pomodoro & Focus Timer',
  url: 'https://shirajahmed.com/tools/pomodoro-timer',
  description: 'Customizable Pomodoro focus and break timer with Web Audio notifications.',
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
