'use client';
import { useEffect, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
} from '../../components/ToolUI';

const MODES = {
  focus: { label: 'Focus', minutes: 25 },
  short: { label: 'Short Break', minutes: 5 },
  long: { label: 'Long Break', minutes: 15 },
};

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 528;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.0);
  } catch {}
}

export default function PomodoroTimerPage() {
  const [mode, setMode] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(MODES.focus.minutes * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [soundOn, setSoundOn] = useState(true);

  const totalSec = MODES[mode].minutes * 60;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const pct = Math.round(((totalSec - secondsLeft) / totalSec) * 100);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (soundOn) playChime();
          if (mode === 'focus') setSessions((s) => s + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, soundOn]);

  useEffect(() => {
    if (running) {
      document.title = `${mm}:${ss} — ${MODES[mode].label} | Pomodoro`;
    }
    return () => {
      document.title = 'Pomodoro & Focus Timer | Shiraj Ahmed Laskar';
    };
  }, [running, mm, ss, mode]);

  const switchMode = (next) => {
    setMode(next);
    setRunning(false);
    setSecondsLeft(MODES[next].minutes * 60);
  };

  return (
    <ToolPageWrapper
      title="🍅 Pomodoro & Focus Timer"
      description="Deep-work focus timer with break presets, progress ring, tab countdown, and gentle audio chime"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={Object.entries(MODES).map(([id, m]) => ({ id, label: `${m.label} (${m.minutes}m)` }))}
            active={mode}
            onChange={switchMode}
          />
          <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer">
            <input type="checkbox" checked={soundOn} onChange={(e) => setSoundOn(e.target.checked)} className="accent-[#7c3aed]" />
            Chime on end
          </label>
        </div>

        <div className={`${TOOL_PANEL_CLASS} flex flex-col items-center justify-center py-12 gap-5`}>
          <div className="text-6xl sm:text-7xl font-bold font-mono tracking-tight text-gray-900 dark:text-white">
            {mm}:{ss}
          </div>
          <div className="w-full max-w-md h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#7c3aed] to-indigo-600 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Completed focus sessions today: <strong className="text-[#7c3aed] dark:text-[#a78bfa] font-mono">{sessions}</strong>
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={() => setRunning((r) => !r)}>
            {running ? '⏸ Pause' : secondsLeft === 0 ? '↻ Restart' : '▶ Start'}
          </ToolButton>
          <ToolButton
            variant="secondary"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(MODES[mode].minutes * 60);
            }}
          >
            Reset
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
