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

const PRESETS = [
  { label: 'Every 5 min', expr: '*/5 * * * *' },
  { label: 'Hourly', expr: '0 * * * *' },
  { label: 'Daily 9 AM', expr: '0 9 * * *' },
  { label: 'Weekdays 9 AM', expr: '0 9 * * 1-5' },
  { label: 'Monthly 1st', expr: '0 0 1 * *' },
];

function matchField(field, val, min, max) {
  return field.split(',').some((part) => {
    if (part === '*') return true;
    if (part.startsWith('*/')) {
      const step = parseInt(part.slice(2), 10);
      return step > 0 && (val - min) % step === 0;
    }
    if (part.includes('-')) {
      const [a, b] = part.split('-').map((n) => parseInt(n, 10));
      return val >= a && val <= b;
    }
    const num = parseInt(part, 10);
    return !isNaN(num) && num >= min && num <= max && val === num;
  });
}

function getNextRuns(expr, count = 5) {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return { error: 'Expected 5 space-separated fields: minute hour day month weekday' };
  const [minF, hrF, domF, monF, dowF] = parts;
  const runs = [];
  const cursor = new Date();
  cursor.setSeconds(0, 0);
  cursor.setMinutes(cursor.getMinutes() + 1);

  for (let i = 0; i < 100000 && runs.length < count; i++) {
    if (
      matchField(monF, cursor.getMonth() + 1, 1, 12) &&
      matchField(domF, cursor.getDate(), 1, 31) &&
      matchField(dowF, cursor.getDay(), 0, 6) &&
      matchField(hrF, cursor.getHours(), 0, 23) &&
      matchField(minF, cursor.getMinutes(), 0, 59)
    ) {
      runs.push(new Date(cursor));
    }
    cursor.setMinutes(cursor.getMinutes() + 1);
  }
  return { parts, runs };
}

export default function CronParserPage() {
  const [expr, setExpr] = useState('0 9 * * 1-5');

  const parsed = useMemo(() => getNextRuns(expr, 5), [expr]);

  const fieldLabels = ['Minute (0-59)', 'Hour (0-23)', 'Day of Month (1-31)', 'Month (1-12)', 'Weekday (0-6)'];

  return (
    <ToolPageWrapper
      title="⏱️ Cron Expression Parser"
      description="Inspect 5-field cron schedules and preview the next 5 upcoming execution times"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cron Expression</label>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <ToolButton key={p.label} size="sm" variant="secondary" onClick={() => setExpr(p.expr)}>
                  {p.label}
                </ToolButton>
              ))}
            </div>
          </div>
          <input
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            className={`${TOOL_INPUT_CLASS} font-mono text-base`}
            placeholder="0 9 * * 1-5"
          />
        </div>

        {parsed.error && <div className={TOOL_ERROR_CLASS}>{parsed.error}</div>}

        {!parsed.error && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {parsed.parts.map((val, idx) => (
                <div key={idx} className={`${TOOL_PANEL_CLASS} !p-3.5 text-center`}>
                  <div className="font-mono text-lg font-bold text-[#7c3aed] dark:text-[#a78bfa]">{val}</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">{fieldLabels[idx]}</div>
                </div>
              ))}
            </div>

            <div className={TOOL_PANEL_CLASS}>
              <label className={TOOL_LABEL_CLASS}>Next 5 Scheduled Runs (Local Time)</label>
              <div className="space-y-2 mt-2">
                {parsed.runs.length === 0 ? (
                  <p className="text-sm text-gray-500">No upcoming runs found within search window.</p>
                ) : (
                  parsed.runs.map((d, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-3.5 py-2.5 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-mono"
                    >
                      <span className="text-gray-400">#{i + 1}</span>
                      <span className="text-gray-900 dark:text-white">{d.toLocaleString()}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}

        <ToolActionBar>
          <CopyButton text={expr} label="Copy Expression" />
          <ToolButton variant="secondary" onClick={() => setExpr('0 9 * * 1-5')}>
            Reset Default
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
