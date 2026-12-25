'use client';
import { useEffect, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const STORAGE_KEY = 'shiraj-habit-tasks-v1';

const DEFAULT_TASKS = [
  { id: 1, title: 'Ship one focused feature', priority: 'High', done: false },
  { id: 2, title: 'Read 20 minutes of tech/design notes', priority: 'Medium', done: true },
  { id: 3, title: '30 min workout / walk', priority: 'High', done: false },
];

export default function HabitTrackerPage() {
  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setTasks(JSON.parse(saved));
    } catch {}
  }, []);

  const persist = (next) => {
    setTasks(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
  };

  const addTask = () => {
    if (!title.trim()) return;
    persist([{ id: Date.now(), title: title.trim(), priority, done: false }, ...tasks]);
    setTitle('');
  };

  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <ToolPageWrapper
      title="✅ Habit & Daily Task Tracker"
      description="Private offline daily checklist with priority tags, progress bar, and JSON backup"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} flex flex-col sm:flex-row gap-3`}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="Add a daily habit or task..."
            className={`${TOOL_INPUT_CLASS} flex-1`}
          />
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className={`${TOOL_INPUT_CLASS} sm:w-36`}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <ToolButton onClick={addTask} disabled={!title.trim()}>+ Add</ToolButton>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span className="text-gray-700 dark:text-gray-300">Daily Progress</span>
            <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{doneCount} / {tasks.length} ({pct}%)</span>
          </div>
          <div className="w-full h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#7c3aed] to-indigo-600 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="space-y-2.5">
          {tasks.map((t) => (
            <div key={t.id} className={`${TOOL_PANEL_CLASS} !p-3.5 flex items-center justify-between gap-3`}>
              <label className="flex items-center gap-3 flex-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => persist(tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
                  className="w-4 h-4 accent-[#7c3aed]"
                />
                <span className={`text-sm ${t.done ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white font-medium'}`}>
                  {t.title}
                </span>
              </label>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                t.priority === 'High'
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                  : t.priority === 'Medium'
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                    : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
              }`}>
                {t.priority}
              </span>
              <ToolButton size="sm" variant="secondary" onClick={() => persist(tasks.filter((x) => x.id !== t.id))}>
                ✕
              </ToolButton>
            </div>
          ))}
        </div>

        <ToolActionBar>
          <CopyButton text={JSON.stringify(tasks, null, 2)} label="Copy Backup JSON" />
          <ToolButton variant="secondary" onClick={() => downloadTextFile(JSON.stringify(tasks, null, 2), 'habits-backup.json', 'application/json')}>
            Export JSON
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => persist(tasks.map((t) => ({ ...t, done: false })))}>
            Reset Checkmarks
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
