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

export default function RobotsSitemapGeneratorPage() {
  const [format, setFormat] = useState('robots');
  const [siteUrl, setSiteUrl] = useState('https://shirajahmed.com');
  const [allowAll, setAllowAll] = useState(true);
  const [disallowPaths, setDisallowPaths] = useState('/api/\n/admin/\n/private/');
  const [sitemapPaths, setSitemapPaths] = useState('/\n/about\n/projects\n/blog\n/tools');

  const cleanBase = siteUrl.trim().replace(/\/+$/, '');
  const disallowList = useMemo(
    () => disallowPaths.split('\n').map((s) => s.trim()).filter(Boolean),
    [disallowPaths]
  );
  const routeList = useMemo(
    () => sitemapPaths.split('\n').map((s) => s.trim()).filter(Boolean),
    [sitemapPaths]
  );

  const output = useMemo(() => {
    if (format === 'robots') {
      const lines = ['User-agent: *'];
      lines.push(allowAll ? 'Allow: /' : 'Disallow: /');
      if (allowAll) {
        disallowList.forEach((p) => lines.push(`Disallow: ${p}`));
      }
      lines.push('', `Sitemap: ${cleanBase}/sitemap.xml`);
      return lines.join('\n');
    }
    if (format === 'nextjs') {
      return `export default function robots() {\n  return {\n    rules: {\n      userAgent: "*",\n      ${allowAll ? 'allow: "/"' : 'disallow: "/"'},\n      ${allowAll && disallowList.length ? `disallow: ${JSON.stringify(disallowList)},` : ''}\n    },\n    sitemap: "${cleanBase}/sitemap.xml",\n  };\n}`;
    }
    const today = new Date().toISOString().split('T')[0];
    const entries = routeList
      .map(
        (route) => `  <url>\n    <loc>${cleanBase}${route.startsWith('/') ? route : `/${route}`}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
      )
      .join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;
  }, [format, cleanBase, allowAll, disallowList, routeList]);

  const filename = format === 'sitemap' ? 'sitemap.xml' : format === 'nextjs' ? 'robots.js' : 'robots.txt';

  return (
    <ToolPageWrapper
      title="🤖 robots.txt & XML Sitemap Generator"
      description="Generate valid robots.txt, Next.js robots.js, and sitemap.xml files for technical SEO"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'robots', label: 'robots.txt' },
            { id: 'nextjs', label: 'Next.js robots.js' },
            { id: 'sitemap', label: 'sitemap.xml' },
          ]}
          active={format}
          onChange={setFormat}
        />

        <div className="grid md:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-4`}>
            <div>
              <label className={TOOL_LABEL_CLASS}>Site Base URL</label>
              <input value={siteUrl} onChange={(e) => setSiteUrl(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`} />
            </div>

            {format !== 'sitemap' ? (
              <>
                <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                  <input type="checkbox" checked={allowAll} onChange={(e) => setAllowAll(e.target.checked)} className="accent-[#7c3aed]" />
                  Allow crawlers by default
                </label>
                <div>
                  <label className={TOOL_LABEL_CLASS}>Disallowed Paths (one per line)</label>
                  <textarea
                    value={disallowPaths}
                    onChange={(e) => setDisallowPaths(e.target.value)}
                    className={`${TOOL_TEXTAREA_CLASS} h-36`}
                    disabled={!allowAll}
                  />
                </div>
              </>
            ) : (
              <div>
                <label className={TOOL_LABEL_CLASS}>Routes to Include (one per line)</label>
                <textarea
                  value={sitemapPaths}
                  onChange={(e) => setSitemapPaths(e.target.value)}
                  className={`${TOOL_TEXTAREA_CLASS} h-44`}
                />
              </div>
            )}
          </div>

          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Generated {filename}</label>
            <textarea value={output} readOnly className={`${TOOL_TEXTAREA_CLASS} h-64`} spellCheck={false} />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label={`Copy ${filename}`} />
          <ToolButton variant="secondary" onClick={() => downloadTextFile(output, filename)}>
            Download {filename}
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
