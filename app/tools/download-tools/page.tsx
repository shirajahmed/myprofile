'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  TOOL_BTN_SM_SECONDARY,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

function extractYouTubeId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (parsed.pathname.includes('/shorts/')) {
      const id = parsed.pathname.split('/shorts/')[1].split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = parsed.searchParams.get('v');
    return v && /^[a-zA-Z0-9_-]{11}$/.test(v) ? v : null;
  } catch {
    return null;
  }
}

export default function DownloadTools() {
  const [mode, setMode] = useState('thumbnail');
  const [url, setUrl] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  const [error, setError] = useState('');

  const ytId = useMemo(() => extractYouTubeId(url.trim()), [url]);

  const thumbnails = useMemo(() => {
    if (!ytId) return [];
    return [
      { label: 'Max Resolution (1280×720)', key: 'maxresdefault', url: `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` },
      { label: 'Standard (640×480)', key: 'sddefault', url: `https://img.youtube.com/vi/${ytId}/sddefault.jpg` },
      { label: 'High Quality (480×360)', key: 'hqdefault', url: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` },
      { label: 'Medium (320×180)', key: 'mqdefault', url: `https://img.youtube.com/vi/${ytId}/mqdefault.jpg` },
    ];
  }, [ytId]);

  const parsedInfo = useMemo(() => {
    try {
      const u = new URL(url.trim());
      return {
        protocol: u.protocol,
        hostname: u.hostname,
        pathname: u.pathname,
        query: u.search || '(none)',
        videoId: ytId || '(not detected)',
      };
    } catch {
      return null;
    }
  }, [url, ytId]);

  return (
    <ToolPageWrapper
      title="📥 Media & YouTube Thumbnail Extractor"
      description="Instantly extract high-res YouTube thumbnails and inspect media URL metadata client-side"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'thumbnail', label: 'YouTube Thumbnails' },
            { id: 'inspect', label: 'URL Inspector' },
          ]}
          active={mode}
          onChange={(val: string) => setMode(val)}
        />

        <div className={TOOL_PANEL_CLASS}>
          <label className={TOOL_LABEL_CLASS}>Video / Media URL</label>
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError('');
            }}
            placeholder="https://www.youtube.com/watch?v=..."
            className={TOOL_INPUT_CLASS}
          />
        </div>

        {error && <div className={TOOL_ERROR_CLASS}>{error}</div>}

        {mode === 'thumbnail' && (
          <>
            {!ytId ? (
              <div className={TOOL_PANEL_CLASS}>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Paste a valid YouTube link (`youtube.com/watch?v=...`, `youtu.be/...`, or `youtube.com/shorts/...`) to extract all thumbnail resolutions instantly.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {thumbnails.map((thumb) => (
                  <div key={thumb.key} className={`${TOOL_PANEL_CLASS} space-y-3`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{thumb.label}</span>
                      <a
                        href={thumb.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TOOL_BTN_SM_SECONDARY}
                      >
                        Open ↗
                      </a>
                    </div>
                    <img
                      src={thumb.url}
                      alt={thumb.label}
                      className="w-full h-44 object-cover rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-[11px] font-mono text-gray-500 truncate">{thumb.url}</code>
                      <CopyButton text={thumb.url} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {mode === 'inspect' && parsedInfo && (
          <div className="space-y-2.5">
            {Object.entries(parsedInfo).map(([k, v]) => (
              <div key={k} className={`${TOOL_PANEL_CLASS} !p-3.5 flex items-center justify-between gap-3`}>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300 capitalize">{k}</span>
                <div className="flex items-center gap-2 min-w-0">
                  <code className="text-xs sm:text-sm font-mono text-gray-900 dark:text-white truncate">{v}</code>
                  <CopyButton text={String(v)} size="sm" />
                </div>
              </div>
            ))}
          </div>
        )}

        <ToolActionBar>
          <CopyButton text={url} label="Copy URL" />
          <ToolButton variant="secondary" onClick={() => setUrl('')} disabled={!url}>
            Clear
          </ToolButton>
        </ToolActionBar>

        <p className="text-xs text-gray-400">
          For personal &amp; reference use only. Respect copyright and platform terms of service.
        </p>
      </div>
    </ToolPageWrapper>
  );
}
