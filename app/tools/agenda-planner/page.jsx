'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const fmtTime = (totalMins) => {
  const m = ((totalMins % 1440) + 1440) % 1440;
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};

export default function AgendaPlannerPage() {
  const [title, setTitle] = useState('Weekly Product & Engineering Sync');
  const [startTime, setStartTime] = useState('10:00');
  const [blocks, setBlocks] = useState([
    { id: 1, topic: 'Wins & shipped updates', mins: 10 },
    { id: 2, topic: 'Blockers & architecture review', mins: 20 },
    { id: 3, topic: 'Next sprint priorities & owners', mins: 15 },
  ]);

  const schedule = useMemo(() => {
    const [h, m] = startTime.split(':').map((n) => parseInt(n, 10) || 0);
    let cursor = h * 60 + m;
    return blocks.map((b) => {
      const start = fmtTime(cursor);
      cursor += Math.max(1, Number(b.mins) || 1);
      const end = fmtTime(cursor);
      return { ...b, start, end };
    });
  }, [startTime, blocks]);

  const totalMins = blocks.reduce((sum, b) => sum + (Number(b.mins) || 0), 0);

  const markdown = useMemo(
    () =>
      `### ${title}\nTotal Duration: ${totalMins} min\n\n${schedule
        .map((s) => `- **${s.start} – ${s.end}** (${s.mins}m): ${s.topic || 'Topic'}`)
        .join('\n')}`,
    [title, totalMins, schedule]
  );

  return (
    <ToolPageWrapper
      title="📅 Meeting Agenda & Schedule Planner"
      description="Plan timed meeting agendas or daily blocks with auto-calculated start/end slots"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-3 gap-4`}>
          <div className="sm:col-span-2">
            <label className={TOOL_LABEL_CLASS}>Meeting / Schedule Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Start Time</label>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
        </div>

        <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
              Time Blocks ({totalMins} min total)
            </h2>
            <ToolButton size="sm" onClick={() => setBlocks((p) => [...p, { id: Date.now(), topic: '', mins: 10 }])}>
              + Add Block
            </ToolButton>
          </div>
          <div className="space-y-2.5">
            {schedule.map((s) => (
              <div key={s.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <span className="sm:col-span-3 font-mono text-xs font-semibold text-[#7c3aed] dark:text-[#a78bfa]">
                  {s.start} – {s.end}
                </span>
                <input
                  value={s.topic}
                  onChange={(e) => setBlocks((p) => p.map((b) => (b.id === s.id ? { ...b, topic: e.target.value } : b)))}
                  placeholder="Topic"
                  className={`${TOOL_INPUT_CLASS} sm:col-span-6`}
                />
                <input
                  type="number"
                  min="1"
                  max="240"
                  value={s.mins}
                  onChange={(e) => setBlocks((p) => p.map((b) => (b.id === s.id ? { ...b, mins: Number(e.target.value) } : b)))}
                  className={`${TOOL_INPUT_CLASS} sm:col-span-2 font-mono`}
                />
                <ToolButton size="sm" variant="secondary" onClick={() => setBlocks((p) => p.filter((b) => b.id !== s.id))}>
                  ✕
                </ToolButton>
              </div>
            ))}
          </div>
        </div>

        <ToolActionBar rightContent={`Ends at ${schedule[schedule.length - 1]?.end || startTime}`}>
          <CopyButton text={markdown} label="Copy Markdown" />
          <ToolButton variant="secondary" onClick={() => downloadTextFile(markdown, 'agenda.md', 'text/markdown;charset=utf-8')}>
            Download .md
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
