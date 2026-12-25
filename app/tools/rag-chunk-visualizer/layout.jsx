export const metadata = {
  title: 'RAG Text Chunking Visualizer - AI Engineering Tool',
  description:
    'Visualize document chunking with adjustable chunk size and overlap for Retrieval-Augmented Generation (RAG) pipelines 100% client-side.',
  keywords: 'rag chunking visualizer, text splitter tool, llm chunk overlap, vector db chunking, ai engineering tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/rag-chunk-visualizer' },
  openGraph: {
    title: 'RAG Text Chunking Visualizer | Shiraj Ahmed',
    description: 'Tune chunk size and overlap and visually inspect overlapping RAG chunks.',
    url: 'https://shirajahmed.com/tools/rag-chunk-visualizer',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'RAG Chunking Visualizer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RAG Text Chunking Visualizer',
    description: 'Visually split documents with overlap for RAG & embeddings pipelines.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'RAG Text Chunking Visualizer',
  url: 'https://shirajahmed.com/tools/rag-chunk-visualizer',
  description: 'Interactive text splitter and overlap visualizer for RAG and embedding workflows.',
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
