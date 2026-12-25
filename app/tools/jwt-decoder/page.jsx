'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlNoaXJhaiBBaG1lZCIsInJvbGUiOiJTZW5pb3IgRGV2IiwiaWF0IjoxNzM1MDY4MDAwLCJleHAiOjE5MDAwMDAwMDB9.signature_placeholder';

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(str.length / 4) * 4, '=');
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export default function JwtDecoderPage() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const decoded = useMemo(() => {
    const clean = token.trim();
    if (!clean) return null;
    const parts = clean.split('.');
    if (parts.length !== 3) return { error: 'Invalid JWT format. Expected 3 dot-separated segments (header.payload.signature).' };
    try {
      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      const now = Math.floor(Date.now() / 1000);
      const isExpired = typeof payload.exp === 'number' ? payload.exp < now : null;
      return { header, payload, signature: parts[2], isExpired };
    } catch (e) {
      return { error: `Could not decode JWT: ${e.message}` };
    }
  }, [token]);

  const headerStr = decoded && !decoded.error ? JSON.stringify(decoded.header, null, 2) : '';
  const payloadStr = decoded && !decoded.error ? JSON.stringify(decoded.payload, null, 2) : '';

  return (
    <ToolPageWrapper
      title="🔑 JWT Decoder & Inspector"
      description="Decode JWT headers, payloads, and expiration claims 100% locally — tokens never leave your browser"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">JWT Token</label>
            <ToolButton size="sm" variant="secondary" onClick={() => setToken(SAMPLE_JWT)}>
              Load Sample
            </ToolButton>
          </div>
          <textarea
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className={`${TOOL_TEXTAREA_CLASS} h-28 break-all`}
            placeholder="Paste eyJ... token here"
            spellCheck={false}
          />
        </div>

        {decoded?.error && <div className={TOOL_ERROR_CLASS}>{decoded.error}</div>}

        {decoded && !decoded.error && (
          <>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] font-mono font-semibold">
                alg: {decoded.header.alg || 'none'}
              </span>
              {decoded.isExpired !== null && (
                <span
                  className={`px-3 py-1 rounded-full font-semibold ${
                    decoded.isExpired
                      ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                      : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {decoded.isExpired ? 'Expired' : 'Active (Not Expired)'}
                </span>
              )}
              {typeof decoded.payload.exp === 'number' && (
                <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-mono">
                  exp: {new Date(decoded.payload.exp * 1000).toLocaleString()}
                </span>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className={TOOL_PANEL_CLASS}>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-900 dark:text-white">Header</label>
                  <CopyButton text={headerStr} size="sm" />
                </div>
                <pre className="p-3.5 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs overflow-auto max-h-64 text-gray-800 dark:text-gray-200">
                  {headerStr}
                </pre>
              </div>
              <div className={TOOL_PANEL_CLASS}>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-900 dark:text-white">Payload</label>
                  <CopyButton text={payloadStr} size="sm" />
                </div>
                <pre className="p-3.5 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs overflow-auto max-h-64 text-gray-800 dark:text-gray-200">
                  {payloadStr}
                </pre>
              </div>
            </div>
          </>
        )}

        <ToolActionBar>
          <CopyButton text={payloadStr} label="Copy Payload" />
          <ToolButton variant="secondary" onClick={() => setToken('')} disabled={!token}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
