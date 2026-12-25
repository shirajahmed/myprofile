export const metadata = {
  title: 'Meeting Agenda & Time-Block Schedule Planner',
  description:
    'Plan timed meeting agendas or daily time-blocks that auto-calculate start/end times and copy cleanly into Slack, Notion, or Google Calendar.',
  keywords: 'meeting agenda planner, time block schedule, meeting timer planner, productivity tool, schedule calculator',
  alternates: { canonical: 'https://shirajahmed.com/tools/agenda-planner' },
  openGraph: {
    title: 'Meeting Agenda & Schedule Planner | Shiraj Ahmed',
    description: 'Auto-calculating agenda builder for focused meetings and daily time blocks.',
    url: 'https://shirajahmed.com/tools/agenda-planner',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'Meeting Agenda Planner' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meeting Agenda & Schedule Planner',
    description: 'Plan meeting agendas with auto-calculated slot times and Markdown export.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Meeting Agenda & Schedule Planner',
  url: 'https://shirajahmed.com/tools/agenda-planner',
  description: 'Client-side meeting agenda and time-block schedule calculator.',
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
