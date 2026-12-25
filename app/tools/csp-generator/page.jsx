'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

export default function CspGeneratorPage() {
  const [target, setTarget] = useState('nextjs');
  const [xFrame, setXFrame] = useState('DENY');
  const [referrer, setReferrer] = useState('origin-when-cross-origin');
  const [hsts, setHsts] = useState(true);
  const [nosniff, setNosniff] = useState(true);
  const [csp, setCsp] = useState({
    defaultSrc: "'self'",
    scriptSrc: "'self' 'unsafe-inline'",
    styleSrc: "'self' 'unsafe-inline'",
    imgSrc: "'self' data: https:",
    connectSrc: "'self'",
    frameAncestors: "'none'",
  });

  const headersList = useMemo(() => {
    const cspStr = [
      `default-src ${csp.defaultSrc}`,
      `script-src ${csp.scriptSrc}`,
      `style-src ${csp.styleSrc}`,
      `img-src ${csp.imgSrc}`,
      `connect-src ${csp.connectSrc}`,
      `frame-ancestors ${csp.frameAncestors}`,
    ].join('; ');

    const list = [
      { key: 'Content-Security-Policy', value: cspStr },
      { key: 'X-Frame-Options', value: xFrame },
      { key: 'Referrer-Policy', value: referrer },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ];
    if (nosniff) list.push({ key: 'X-Content-Type-Options', value: 'nosniff' });
    if (hsts) list.push({ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' });
    return list;
  }, [csp, xFrame, referrer, hsts, nosniff]);

  const output = useMemo(() => {
    if (target === 'nginx') {
      return headersList.map((h) => `add_header ${h.key} "${h.value}" always;`).join('\n');
    }
    if (target === 'vercel') {
      return JSON.stringify({ headers: [{ source: '/(.*)', headers: headersList }] }, null, 2);
    }
    return `// next.config.mjs\nasync headers() {\n  return [\n    {\n      source: "/(.*)",\n      headers: ${JSON.stringify(headersList, null, 2).replace(/\n/g, '\n      ')},\n    },\n  ];\n}`;
  }, [target, headersList]);

  return (
    <ToolPageWrapper
      title="🛡️ Security Header & CSP Generator"
      description="Build Content-Security-Policy and HTTP security headers for Next.js, Nginx, or Vercel"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 lg:grid-cols-3 gap-4`}>
          {[
            { key: 'defaultSrc', label: 'default-src' },
            { key: 'scriptSrc', label: 'script-src' },
            { key: 'styleSrc', label: 'style-src' },
            { key: 'imgSrc', label: 'img-src' },
            { key: 'connectSrc', label: 'connect-src' },
            { key: 'frameAncestors', label: 'frame-ancestors' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className={`${TOOL_LABEL_CLASS} font-mono text-xs`}>{label}</label>
              <input
                value={csp[key]}
                onChange={(e) => setCsp({ ...csp, [key]: e.target.value })}
                className={`${TOOL_INPUT_CLASS} font-mono text-xs`}
              />
            </div>
          ))}
        </div>

        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end`}>
          <div>
            <label className={TOOL_LABEL_CLASS}>X-Frame-Options</label>
            <select value={xFrame} onChange={(e) => setXFrame(e.target.value)} className={TOOL_INPUT_CLASS}>
              <option value="DENY">DENY</option>
              <option value="SAMEORIGIN">SAMEORIGIN</option>
            </select>
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Referrer-Policy</label>
            <select value={referrer} onChange={(e) => setReferrer(e.target.value)} className={TOOL_INPUT_CLASS}>
              <option value="origin-when-cross-origin">origin-when-cross-origin</option>
              <option value="strict-origin-when-cross-origin">strict-origin-when-cross-origin</option>
              <option value="no-referrer">no-referrer</option>
            </select>
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer pb-2">
            <input type="checkbox" checked={hsts} onChange={(e) => setHsts(e.target.checked)} className="accent-[#7c3aed]" />
            Enable HSTS
          </label>
          <label className="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer pb-2">
            <input type="checkbox" checked={nosniff} onChange={(e) => setNosniff(e.target.checked)} className="accent-[#7c3aed]" />
            nosniff
          </label>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <div className="mb-3">
            <ToolTabs
              items={[
                { id: 'nextjs', label: 'Next.js Config' },
                { id: 'nginx', label: 'Nginx' },
                { id: 'vercel', label: 'vercel.json' },
              ]}
              active={target}
              onChange={setTarget}
            />
          </div>
          <pre className="p-4 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs overflow-auto max-h-72 text-gray-800 dark:text-gray-200">
            {output}
          </pre>
        </div>

        <ToolActionBar>
          <CopyButton text={output} label="Copy Config" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(output, target === 'nginx' ? 'security-headers.conf' : target === 'vercel' ? 'vercel.json' : 'next-headers.js')}
          >
            Download File
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
