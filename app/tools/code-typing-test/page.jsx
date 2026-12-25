'use client';
import { useEffect, useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
} from '../../components/ToolUI';

const SNIPPETS = {
  javascript: `const fetchJson = async (url) => { const res = await fetch(url); if (!res.ok) throw new Error(res.statusText); return res.json(); };`,
  typescript: `interface Result<T> { ok: boolean; data?: T; error?: string; } const unwrap = <T>(r: Result<T>): T => { if (!r.ok || !r.data) throw new Error(r.error); return r.data; };`,
  sql: `SELECT u.id, u.email, COUNT(o.id) AS orders FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE u.active = true GROUP BY u.id ORDER BY orders DESC LIMIT 20;`,
};

export default function CodeTypingTestPage() {
  const [lang, setLang] = useState('javascript');
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState(null);
  const [finishedAt, setFinishedAt] = useState(null);
  const [elapsed, setElapsed] = useState(0);

  const target = SNIPPETS[lang];

  useEffect(() => {
    if (!startedAt || finishedAt) return;
    const id = setInterval(() => {
      setElapsed((Date.now() - startedAt) / 1000);
    }, 200);
    return () => clearInterval(id);
  }, [startedAt, finishedAt]);

  const handleChange = (val) => {
    if (finishedAt) return;
    if (!startedAt && val.length > 0) setStartedAt(Date.now());
    setTyped(val);
    if (val.length >= target.length) {
      setFinishedAt(Date.now());
      setElapsed((Date.now() - (startedAt || Date.now())) / 1000);
    }
  };

  const reset = (nextLang = lang) => {
    setLang(nextLang);
    setTyped('');
    setStartedAt(null);
    setFinishedAt(null);
    setElapsed(0);
  };

  const stats = useMemo(() => {
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === target[i]) correct++;
    }
    const accuracy = typed.length ? Math.round((correct / typed.length) * 100) : 100;
    const minutes = Math.max(elapsed / 60, 0.01);
    const wpm = startedAt ? Math.round((correct / 5) / minutes) : 0;
    return { correct, errors: typed.length - correct, accuracy, wpm };
  }, [typed, target, elapsed, startedAt]);

  return (
    <ToolPageWrapper
      title="⌨️ Developer Code Typing Test"
      description="Practice typing real JavaScript, TypeScript, and SQL snippets with live WPM and accuracy tracking"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'javascript', label: 'JavaScript' },
            { id: 'typescript', label: 'TypeScript' },
            { id: 'sql', label: 'SQL' },
          ]}
          active={lang}
          onChange={reset}
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'WPM', value: stats.wpm },
            { label: 'Accuracy', value: `${stats.accuracy}%` },
            { label: 'Errors', value: stats.errors },
            { label: 'Time', value: `${elapsed.toFixed(1)}s` },
          ].map((m) => (
            <div key={m.label} className={`${TOOL_PANEL_CLASS} !p-3.5 text-center`}>
              <div className="text-2xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa]">{m.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <div className="p-4 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-sm leading-relaxed break-words">
            {target.split('').map((ch, idx) => {
              let cls = 'text-gray-400 dark:text-gray-500';
              if (idx < typed.length) {
                cls =
                  typed[idx] === ch
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500/25 text-red-600 dark:text-red-300 rounded';
              } else if (idx === typed.length) {
                cls = 'bg-[#7c3aed]/25 text-gray-900 dark:text-white underline';
              }
              return (
                <span key={idx} className={cls}>
                  {ch}
                </span>
              );
            })}
          </div>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <textarea
            value={typed}
            onChange={(e) => handleChange(e.target.value)}
            className={`${TOOL_TEXTAREA_CLASS} h-28`}
            placeholder="Start typing the snippet above to start the timer..."
            spellCheck={false}
            autoComplete="off"
          />
        </div>

        {finishedAt && (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm font-semibold">
            🎉 Finished in {elapsed.toFixed(1)}s — {stats.wpm} WPM at {stats.accuracy}% accuracy!
          </div>
        )}

        <ToolActionBar>
          <ToolButton onClick={() => reset(lang)}>🔄 Restart Test</ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
