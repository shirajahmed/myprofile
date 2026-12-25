'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const BACKDROPS = {
  violet: { label: 'Royal Violet', css: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 55%, #0ea5e9 100%)', colors: ['#7c3aed', '#4f46e5', '#0ea5e9'] },
  obsidian: { label: 'Obsidian', css: 'linear-gradient(135deg, #18181b 0%, #312e81 100%)', colors: ['#18181b', '#312e81'] },
  sunset: { label: 'Sunset', css: 'linear-gradient(135deg, #ec4899 0%, #f97316 100%)', colors: ['#ec4899', '#f97316'] },
  emerald: { label: 'Emerald', css: 'linear-gradient(135deg, #059669 0%, #0284c7 100%)', colors: ['#059669', '#0284c7'] },
};

const SAMPLE_CODE = `// Next.js App Router — Fast & Clean
export async function getUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}`;

export default function CodeSnippetImagePage() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [title, setTitle] = useState('user-service.js');
  const [backdrop, setBackdrop] = useState('violet');
  const [padding, setPadding] = useState(40);
  const [showDots, setShowDots] = useState(true);

  const exportPng = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const lines = code.split('\n');
    const fontSize = 15;
    const lineHeight = 24;
    const scale = 2;

    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
    const maxLineW = Math.max(
      360,
      ...lines.map((l) => ctx.measureText(l).width)
    );

    const winPadX = 24;
    const winPadTop = 48;
    const winPadBottom = 24;
    const winW = Math.ceil(maxLineW + winPadX * 2);
    const winH = Math.ceil(winPadTop + lines.length * lineHeight + winPadBottom);
    const totalW = winW + padding * 2;
    const totalH = winH + padding * 2;

    canvas.width = totalW * scale;
    canvas.height = totalH * scale;
    ctx.scale(scale, scale);

    // Draw backdrop gradient
    const bd = BACKDROPS[backdrop];
    const grad = ctx.createLinearGradient(0, 0, totalW, totalH);
    bd.colors.forEach((c, i) => grad.addColorStop(i / Math.max(1, bd.colors.length - 1), c));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, totalW, totalH);

    // Draw shadow + window
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#0f0f15';
    ctx.beginPath();
    ctx.roundRect(padding, padding, winW, winH, 14);
    ctx.fill();
    ctx.restore();

    // Window chrome dots
    if (showDots) {
      const dots = ['#ef4444', '#f59e0b', '#22c55e'];
      dots.forEach((color, idx) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(padding + 22 + idx * 18, padding + 22, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Window title
    if (title) {
      ctx.fillStyle = '#9ca3af';
      ctx.font = '12px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(title, padding + winW / 2, padding + 26);
    }

    // Code lines
    ctx.textAlign = 'left';
    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
    lines.forEach((line, idx) => {
      ctx.fillStyle = line.trim().startsWith('//') ? '#6b7280' : '#f3f4f6';
      ctx.fillText(line, padding + winPadX, padding + winPadTop + 14 + idx * lineHeight);
    });

    const link = document.createElement('a');
    link.download = `${(title || 'snippet').replace(/[^a-zA-Z0-9_-]/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <ToolPageWrapper
      title="📸 Code Snippet Image Generator"
      description="Create Carbon-style code screenshots with macOS chrome and export crisp 2× Retina PNGs"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={Object.entries(BACKDROPS).map(([id, b]) => ({ id, label: b.label }))}
            active={backdrop}
            onChange={setBackdrop}
          />
          <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer">
            <input type="checkbox" checked={showDots} onChange={(e) => setShowDots(e.target.checked)} className="accent-[#7c3aed]" />
            macOS Dots
          </label>
        </div>

        <div className="rounded-2xl overflow-auto flex items-center justify-center border border-gray-200 dark:border-gray-700" style={{ background: BACKDROPS[backdrop].css, padding: `${padding}px` }}>
          <div className="min-w-[320px] max-w-full bg-[#0f0f15] rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <div className="flex items-center gap-2 w-16">
                {showDots && (
                  <>
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  </>
                )}
              </div>
              <span className="text-xs text-gray-400 font-medium truncate">{title}</span>
              <span className="w-16" />
            </div>
            <pre className="p-5 font-mono text-sm leading-relaxed text-gray-100 whitespace-pre-wrap break-words">
              {code}
            </pre>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-3`}>
            <div>
              <label className={TOOL_LABEL_CLASS}>Window Title / Filename</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className={TOOL_INPUT_CLASS} />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium text-gray-700 dark:text-gray-300">Outer Padding</span>
                <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{padding}px</span>
              </div>
              <input type="range" min="16" max="72" value={padding} onChange={(e) => setPadding(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
            </div>
          </div>

          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Code</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-32`}
              spellCheck={false}
            />
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={exportPng} disabled={!code.trim()}>
            📥 Download PNG (2×)
          </ToolButton>
          <CopyButton text={code} label="Copy Code" />
          <ToolButton variant="secondary" onClick={() => setCode(SAMPLE_CODE)}>
            Load Sample
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
