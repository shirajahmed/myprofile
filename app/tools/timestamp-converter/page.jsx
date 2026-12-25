'use client';
import { useEffect, useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

function relativeTime(date) {
  const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
  const abs = Math.abs(diffSec);
  const suffix = diffSec < 0 ? 'ago' : 'from now';
  if (abs < 60) return `${abs}s ${suffix}`;
  if (abs < 3600) return `${Math.round(abs / 60)}m ${suffix}`;
  if (abs < 86400) return `${Math.round(abs / 3600)}h ${suffix}`;
  if (abs < 2592000) return `${Math.round(abs / 86400)}d ${suffix}`;
  return `${Math.round(abs / 31536000)}y ${suffix}`;
}

export default function TimestampConverterPage() {
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 16));

  useEffect(() => {
    const id = setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const epochResult = useMemo(() => {
    const num = Number(epochInput.trim());
    if (!epochInput.trim() || isNaN(num)) return null;
    const ms = Math.abs(num) > 1e12 ? num : num * 1000;
    const d = new Date(ms);
    if (isNaN(d.getTime())) return null;
    return {
      detectedUnit: Math.abs(num) > 1e12 ? 'Milliseconds' : 'Seconds',
      local: d.toLocaleString(),
      utc: d.toUTCString(),
      iso: d.toISOString(),
      relative: relativeTime(d),
    };
  }, [epochInput, nowSec]);

  const dateResult = useMemo(() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return null;
    return {
      seconds: String(Math.floor(d.getTime() / 1000)),
      milliseconds: String(d.getTime()),
      iso: d.toISOString(),
    };
  }, [dateInput]);

  return (
    <ToolPageWrapper
      title="🕰️ Unix Timestamp & Epoch Converter"
      description="Live epoch clock with bidirectional Unix (s/ms) ↔ ISO 8601, UTC, and local time conversion"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} flex flex-wrap items-center justify-between gap-3`}>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Current Unix Timestamp (Seconds)
            </span>
            <div className="text-2xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa] mt-0.5">
              {nowSec}
            </div>
          </div>
          <div className="flex gap-2">
            <CopyButton text={String(nowSec)} label="Copy Now (s)" size="sm" />
            <ToolButton size="sm" variant="secondary" onClick={() => setEpochInput(String(nowSec))}>
              Use Now
            </ToolButton>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Timestamp → Date</h2>
            <div>
              <label className={TOOL_LABEL_CLASS}>Epoch (seconds or ms)</label>
              <input
                value={epochInput}
                onChange={(e) => setEpochInput(e.target.value)}
                className={`${TOOL_INPUT_CLASS} font-mono`}
                placeholder="1735068000"
              />
            </div>
            {epochResult && (
              <div className="space-y-2 pt-1">
                {Object.entries(epochResult).map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between gap-2 px-3 py-2 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-xs"
                  >
                    <span className="text-gray-500 dark:text-gray-400 capitalize">{k}</span>
                    <div className="flex items-center gap-2 min-w-0">
                      <code className="font-mono text-gray-900 dark:text-white truncate">{v}</code>
                      <CopyButton text={v} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Date → Timestamp</h2>
            <div>
              <label className={TOOL_LABEL_CLASS}>Local Date &amp; Time</label>
              <input
                type="datetime-local"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className={TOOL_INPUT_CLASS}
              />
            </div>
            {dateResult && (
              <div className="space-y-2 pt-1">
                {Object.entries(dateResult).map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between gap-2 px-3 py-2 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-xs"
                  >
                    <span className="text-gray-500 dark:text-gray-400 capitalize">{k}</span>
                    <div className="flex items-center gap-2 min-w-0">
                      <code className="font-mono text-gray-900 dark:text-white truncate">{v}</code>
                      <CopyButton text={v} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={() => setEpochInput(String(Math.floor(Date.now() / 1000)))}>
            Sync to Now
          </ToolButton>
          <CopyButton text={epochResult?.iso || ''} label="Copy ISO 8601" />
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
