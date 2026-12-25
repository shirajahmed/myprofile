'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const SAMPLE_URL = 'https://shirajahmed.com:443/tools?category=code&sort=popular&ref=github#top';

export default function UrlParserPage() {
  const [rawUrl, setRawUrl] = useState(SAMPLE_URL);

  const parsed = useMemo(() => {
    const trimmed = rawUrl.trim();
    if (!trimmed) return { error: '', parts: null, params: [] };
    try {
      const u = new URL(trimmed);
      const params = Array.from(u.searchParams.entries()).map(([key, value], idx) => ({
        idx,
        key,
        value,
      }));
      return {
        error: '',
        parts: {
          protocol: u.protocol,
          hostname: u.hostname,
          port: u.port || '(default)',
          pathname: u.pathname,
          search: u.search || '(none)',
          hash: u.hash || '(none)',
          origin: u.origin,
        },
        params,
      };
    } catch {
      return {
        error: 'Enter a valid full URL including protocol (e.g. https://example.com?a=1).',
        parts: null,
        params: [],
      };
    }
  }, [rawUrl]);

  const updateParam = (idx, field, val) => {
    try {
      const u = new URL(rawUrl.trim());
      const entries = Array.from(u.searchParams.entries());
      if (!entries[idx]) return;
      entries[idx] = field === 'key' ? [val, entries[idx][1]] : [entries[idx][0], val];
      u.search = new URLSearchParams(entries).toString();
      setRawUrl(u.toString());
    } catch {}
  };

  const removeParam = (idx) => {
    try {
      const u = new URL(rawUrl.trim());
      const entries = Array.from(u.searchParams.entries()).filter((_, i) => i !== idx);
      u.search = new URLSearchParams(entries).toString();
      setRawUrl(u.toString());
    } catch {}
  };

  const addParam = () => {
    try {
      const u = new URL(rawUrl.trim());
      u.searchParams.append('key', 'value');
      setRawUrl(u.toString());
    } catch {}
  };

  const paramsJson = useMemo(() => {
    const obj = {};
    parsed.params.forEach((p) => {
      if (p.key) obj[p.key] = p.value;
    });
    return JSON.stringify(obj, null, 2);
  }, [parsed.params]);

  return (
    <ToolPageWrapper
      title="🔗 URL & Query String Parser"
      description="Deconstruct any URL into components, edit query parameters live, and export as JSON"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">URL Input</label>
            <ToolButton size="sm" variant="secondary" onClick={() => setRawUrl(SAMPLE_URL)}>
              Load Sample
            </ToolButton>
          </div>
          <input
            type="url"
            value={rawUrl}
            onChange={(e) => setRawUrl(e.target.value)}
            className={`${TOOL_INPUT_CLASS} font-mono`}
            placeholder="https://example.com/path?foo=bar#section"
          />
        </div>

        {parsed.error && <div className={TOOL_ERROR_CLASS}>{parsed.error}</div>}

        {parsed.parts && (
          <div className="grid lg:grid-cols-2 gap-4">
            <div className={`${TOOL_PANEL_CLASS} space-y-2.5`}>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">URL Components</h2>
              {Object.entries(parsed.parts).map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between gap-3 px-3 py-2 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-xs"
                >
                  <span className="font-semibold text-gray-500 dark:text-gray-400 capitalize">{k}</span>
                  <div className="flex items-center gap-2 min-w-0">
                    <code className="font-mono text-gray-900 dark:text-white truncate">{v}</code>
                    <CopyButton text={v} size="sm" />
                  </div>
                </div>
              ))}
            </div>

            <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Query Parameters ({parsed.params.length})
                </h2>
                <ToolButton size="sm" onClick={addParam}>
                  + Add Param
                </ToolButton>
              </div>
              {parsed.params.length === 0 ? (
                <p className="text-xs text-gray-500 dark:text-gray-400">No query parameters present.</p>
              ) : (
                <div className="space-y-2">
                  {parsed.params.map((p) => (
                    <div key={p.idx} className="flex items-center gap-2">
                      <input
                        value={p.key}
                        onChange={(e) => updateParam(p.idx, 'key', e.target.value)}
                        className={`${TOOL_INPUT_CLASS} flex-1 font-mono`}
                        placeholder="key"
                      />
                      <input
                        value={p.value}
                        onChange={(e) => updateParam(p.idx, 'value', e.target.value)}
                        className={`${TOOL_INPUT_CLASS} flex-1 font-mono`}
                        placeholder="value"
                      />
                      <ToolButton size="sm" variant="secondary" onClick={() => removeParam(p.idx)}>
                        ✕
                      </ToolButton>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        <ToolActionBar>
          <CopyButton text={rawUrl} label="Copy URL" />
          <CopyButton text={paramsJson} label="Copy Params JSON" />
          <ToolButton variant="secondary" onClick={() => setRawUrl('')} disabled={!rawUrl}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
