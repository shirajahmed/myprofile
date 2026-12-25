'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  TOOL_BTN_SM_SECONDARY,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const PLATFORMS = {
  github: { name: 'GitHub', icon: '💻', url: (u) => `https://github.com/${u}` },
  instagram: { name: 'Instagram', icon: '📷', url: (u) => `https://instagram.com/${u}` },
  linkedin: { name: 'LinkedIn', icon: '💼', url: (u) => `https://linkedin.com/in/${u}` },
  facebook: { name: 'Facebook', icon: '👥', url: (u) => `https://facebook.com/${u}` },
  youtube: { name: 'YouTube', icon: '📺', url: (u) => `https://youtube.com/@${u}` },
  x: { name: 'X / Twitter', icon: '🐦', url: (u) => `https://x.com/${u}` },
};

export default function UsernameChecker() {
  const [username, setUsername] = useState('');
  const [selected, setSelected] = useState({
    github: true,
    instagram: true,
    linkedin: true,
    facebook: true,
    youtube: true,
    x: true,
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const clean = username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');

  const checkUsername = async (overrideName) => {
    const target = (overrideName ?? clean).trim();
    if (!target || !/^[a-z0-9._-]{1,30}$/.test(target)) {
      setError('Enter a valid username (1–30 chars: letters, numbers, ., _, -).');
      return;
    }
    const list = Object.keys(selected).filter((k) => selected[k]);
    if (list.length === 0) {
      setError('Select at least one platform to check.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `/api/check?username=${encodeURIComponent(target)}&platforms=${encodeURIComponent(list.join(','))}`
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Request failed');
      }
      const data = await res.json();
      setResults({ username: target, statuses: data });
      if (overrideName) setUsername(overrideName);
    } catch (err) {
      setError(err.message || 'Failed to check username.');
    } finally {
      setLoading(false);
    }
  };

  const suggestions = clean
    ? [`${clean}_dev`, `${clean}.hq`, `the${clean}`, `${clean}app`, `${clean}01`]
    : [];

  const reportJson = results ? JSON.stringify(results, null, 2) : '';

  return (
    <ToolPageWrapper
      title="👤 Username Availability Checker"
      description="Live handle check across developer and social platforms with variation suggestions and JSON export"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <label className={TOOL_LABEL_CLASS}>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ''))}
            placeholder="e.g. shirajahmed"
            className={TOOL_INPUT_CLASS}
            maxLength={30}
            onKeyDown={(e) => {
              if (e.key === 'Enter') checkUsername();
            }}
          />
          <p className="text-xs text-gray-400 mt-1.5">
            Lowercase letters, numbers, dots, underscores, and hyphens (max 30 chars)
          </p>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Platforms</label>
            <div className="flex gap-2">
              <ToolButton
                size="sm"
                onClick={() => setSelected(Object.fromEntries(Object.keys(PLATFORMS).map((k) => [k, true])))}
              >
                All
              </ToolButton>
              <ToolButton
                size="sm"
                variant="secondary"
                onClick={() => setSelected(Object.fromEntries(Object.keys(PLATFORMS).map((k) => [k, false])))}
              >
                None
              </ToolButton>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {Object.entries(PLATFORMS).map(([key, p]) => (
              <label
                key={key}
                className={`flex items-center p-3 rounded-xl cursor-pointer transition-all border ${
                  selected[key]
                    ? 'border-[#7c3aed] bg-[#7c3aed]/10 text-[#7c3aed] dark:text-[#a78bfa]'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/60 text-gray-600 dark:text-gray-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected[key]}
                  onChange={() => setSelected((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className="sr-only"
                />
                <span className="text-lg mr-2">{p.icon}</span>
                <span className="font-medium text-sm">{p.name}</span>
              </label>
            ))}
          </div>
        </div>

        {error && <div className={TOOL_ERROR_CLASS}>{error}</div>}

        <ToolActionBar>
          <ToolButton onClick={() => checkUsername()} disabled={loading || !clean}>
            {loading ? 'Checking...' : 'Check Availability'}
          </ToolButton>
          <CopyButton text={reportJson} label="Copy JSON" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(reportJson, `username-${results.username}.json`, 'application/json')}
            disabled={!results}
          >
            Export JSON
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => { setUsername(''); setResults(null); setError(''); }} disabled={!username && !results}>
            Clear
          </ToolButton>
        </ToolActionBar>

        {results && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              {Object.entries(results.statuses).map(([key, status]) => {
                const p = PLATFORMS[key];
                if (!p) return null;
                const badgeClass =
                  status === 'available'
                    ? 'bg-emerald-500 text-white'
                    : status === 'taken'
                      ? 'bg-red-500 text-white'
                      : 'bg-amber-500 text-white';
                return (
                  <div
                    key={key}
                    className={`${TOOL_PANEL_CLASS} !p-3.5 flex items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{p.icon}</span>
                      <div>
                        <div className="font-semibold text-sm text-gray-900 dark:text-white">{p.name}</div>
                        <div className="text-xs font-mono text-gray-500 dark:text-gray-400">@{results.username}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${badgeClass}`}>
                        {status}
                      </span>
                      <a
                        href={p.url(results.username)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={TOOL_BTN_SM_SECONDARY}
                      >
                        Open ↗
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {suggestions.length > 0 && (
              <div className={TOOL_PANEL_CLASS}>
                <label className={TOOL_LABEL_CLASS}>Try Handle Variations</label>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((alt) => (
                    <ToolButton key={alt} size="sm" variant="secondary" onClick={() => checkUsername(alt)}>
                      @{alt}
                    </ToolButton>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <p className="text-xs text-gray-400">
          Note: Some platforms rate-limit or block automated HEAD checks, so always confirm availability directly on the platform.
        </p>
      </div>
    </ToolPageWrapper>
  );
}
