'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

export default function MetaTagGeneratorPage() {
  const [title, setTitle] = useState('Shiraj Ahmed — Senior Full-Stack, Shopify & AI Developer');
  const [description, setDescription] = useState(
    'Production-grade Next.js SaaS apps, custom Shopify storefronts, RAG/MCP AI workflows, and free client-side developer tools.'
  );
  const [url, setUrl] = useState('https://shirajahmed.com');
  const [image, setImage] = useState('https://shirajahmed.com/shirajahmed.png');
  const [format, setFormat] = useState('html');

  const safeImg = /^https?:\/\//i.test(image.trim()) ? image.trim() : '';

  const htmlSnippet = useMemo(
    () => `<!-- Primary Meta Tags -->
<title>${title}</title>
<meta name="description" content="${description}" />
<link rel="canonical" href="${url}" />

<!-- Open Graph / LinkedIn -->
<meta property="og:type" content="website" />
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:image" content="${image}" />

<!-- Twitter / X -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${description}" />
<meta name="twitter:image" content="${image}" />`,
    [title, description, url, image]
  );

  const nextSnippet = useMemo(
    () => `export const metadata = {
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(description)},
  alternates: { canonical: ${JSON.stringify(url)} },
  openGraph: {
    title: ${JSON.stringify(title)},
    description: ${JSON.stringify(description)},
    url: ${JSON.stringify(url)},
    type: "website",
    images: [{ url: ${JSON.stringify(image)}, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: ${JSON.stringify(title)},
    description: ${JSON.stringify(description)},
    images: [${JSON.stringify(image)}],
  },
};`,
    [title, description, url, image]
  );

  const code = format === 'html' ? htmlSnippet : nextSnippet;

  return (
    <ToolPageWrapper
      title="🏷️ Meta Tag & OpenGraph Previewer"
      description="Preview Google Search and social share cards, then copy HTML or Next.js Metadata code"
    >
      <div className="space-y-5">
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-3.5`}>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label className="font-medium text-gray-700 dark:text-gray-300">Page Title</label>
                <span className={`font-mono ${title.length > 60 ? 'text-amber-500' : 'text-gray-400'}`}>
                  {title.length} / 60
                </span>
              </div>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className={TOOL_INPUT_CLASS} />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label className="font-medium text-gray-700 dark:text-gray-300">Meta Description</label>
                <span className={`font-mono ${description.length > 160 ? 'text-amber-500' : 'text-gray-400'}`}>
                  {description.length} / 160
                </span>
              </div>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className={`${TOOL_TEXTAREA_CLASS} h-24 font-sans`} />
            </div>

            <div>
              <label className={TOOL_LABEL_CLASS}>Canonical URL</label>
              <input value={url} onChange={(e) => setUrl(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`} />
            </div>

            <div>
              <label className={TOOL_LABEL_CLASS}>OG Image URL (1200×630)</label>
              <input value={image} onChange={(e) => setImage(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`} />
            </div>
          </div>

          <div className="space-y-4">
            <div className={TOOL_PANEL_CLASS}>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Google Search Preview
              </span>
              <div className="mt-2.5 p-3.5 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl space-y-1">
                <div className="text-xs text-gray-500 truncate">{url || 'https://example.com'}</div>
                <div className="text-base font-medium text-blue-600 dark:text-indigo-400 line-clamp-1">
                  {title || 'Untitled Page'}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
                  {description || 'Add a compelling description to improve search click-through rate.'}
                </p>
              </div>
            </div>

            <div className={TOOL_PANEL_CLASS}>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Social Card Preview (X / LinkedIn)
              </span>
              <div className="mt-2.5 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/70">
                {safeImg ? (
                  <img src={safeImg} alt="OG preview" className="w-full h-36 object-cover bg-gray-100 dark:bg-gray-800" />
                ) : (
                  <div className="w-full h-36 flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-xs text-gray-400">
                    Valid https:// image URL to preview
                  </div>
                )}
                <div className="p-3 space-y-0.5">
                  <div className="text-xs text-gray-400 uppercase tracking-wide truncate">{url.replace(/^https?:\/\//, '')}</div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">{title}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{description}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <ToolTabs
              items={[
                { id: 'html', label: 'HTML Meta Tags' },
                { id: 'nextjs', label: 'Next.js metadata' },
              ]}
              active={format}
              onChange={setFormat}
            />
          </div>
          <pre className="p-3.5 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs overflow-auto max-h-60 text-gray-800 dark:text-gray-200">
            {code}
          </pre>
        </div>

        <ToolActionBar>
          <CopyButton text={code} label="Copy Code" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(code, format === 'html' ? 'meta-tags.html' : 'metadata.js')}
          >
            Download .{format === 'html' ? 'html' : 'js'}
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
