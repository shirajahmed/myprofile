'use client';
import { useEffect, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const ZONES = [
  { label: 'India (IST)', tz: 'Asia/Kolkata' },
  { label: 'London (GMT/BST)', tz: 'Europe/London' },
  { label: 'Berlin (CET/CEST)', tz: 'Europe/Berlin' },
  { label: 'New York (EST/EDT)', tz: 'America/New_York' },
  { label: 'San Francisco (PST/PDT)', tz: 'America/Los_Angeles' },
  { label: 'Dubai (GST)', tz: 'Asia/Dubai' },
  { label: 'Singapore (SGT)', tz: 'Asia/Singapore' },
  { label: 'Tokyo (JST)', tz: 'Asia/Tokyo' },
];

export default function WorldClockPage() {
  const [now, setNow] = useState(() => new Date());
  const [offsetHours, setOffsetHours] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);

  const targetDate = new Date(now.getTime() + offsetHours * 3600 * 1000);

  const summary = ZONES.map((z) => {
    const time = targetDate.toLocaleTimeString('en-US', { timeZone: z.tz, hour: '2-digit', minute: '2-digit' });
    return `${z.label}: ${time}`;
  }).join('\n');

  return (
    <ToolPageWrapper
      title="🌍 World Clock & Meeting Time Planner"
      description="Compare global timezones side by side and slide hours to find fair remote meeting times"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <div className="flex justify-between text-xs mb-2">
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Preview Time Offset (from Now)
            </span>
            <span className="font-mono font-bold text-[#7c3aed] dark:text-[#a78bfa]">
              {offsetHours === 0 ? 'Live (Now)' : offsetHours > 0 ? `+${offsetHours}h` : `${offsetHours}h`}
            </span>
          </div>
          <input
            type="range"
            min="-12"
            max="12"
            step="0.5"
            value={offsetHours}
            onChange={(e) => setOffsetHours(Number(e.target.value))}
            className={TOOL_RANGE_CLASS}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ZONES.map((z) => {
            const hour24 = Number(
              targetDate.toLocaleString('en-US', { timeZone: z.tz, hour: '2-digit', hour12: false })
            );
            const isWorkHour = hour24 >= 9 && hour24 < 19;
            const timeStr = targetDate.toLocaleTimeString('en-US', {
              timeZone: z.tz,
              hour: '2-digit',
              minute: '2-digit',
            });
            const dateStr = targetDate.toLocaleDateString('en-US', {
              timeZone: z.tz,
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            });

            return (
              <div key={z.tz} className={`${TOOL_PANEL_CLASS} !p-4 space-y-2`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 truncate">{z.label}</span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                      isWorkHour ? 'bg-emerald-500' : 'bg-gray-400'
                    }`}
                    title={isWorkHour ? 'Work hours (9am–7pm)' : 'Off hours'}
                  />
                </div>
                <div className="text-2xl font-bold font-mono text-gray-900 dark:text-white">{timeStr}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{dateStr}</div>
              </div>
            );
          })}
        </div>

        <ToolActionBar rightContent="Green dot = 9 AM – 7 PM work hours">
          <CopyButton text={summary} label="Copy Meeting Times" />
          <ToolButton variant="secondary" onClick={() => setOffsetHours(0)} disabled={offsetHours === 0}>
            Back to Live
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
