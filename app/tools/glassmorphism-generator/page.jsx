'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

export default function GlassmorphismGeneratorPage() {
  const [blur, setBlur] = useState(14);
  const [opacity, setOpacity] = useState(16);
  const [borderOp, setBorderOp] = useState(25);
  const [radius, setRadius] = useState(20);
  const [tint, setTint] = useState('#ffffff');

  const rgb = [
    parseInt(tint.slice(1, 3), 16) || 255,
    parseInt(tint.slice(3, 5), 16) || 255,
    parseInt(tint.slice(5, 7), 16) || 255,
  ];
  const bg = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(opacity / 100).toFixed(2)})`;
  const border = `1px solid rgba(255, 255, 255, ${(borderOp / 100).toFixed(2)})`;

  const cssCode = `background: ${bg};\nbackdrop-filter: blur(${blur}px);\n-webkit-backdrop-filter: blur(${blur}px);\nborder-radius: ${radius}px;\nborder: ${border};\nbox-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);`;

  return (
    <ToolPageWrapper
      title="🪟 Glassmorphism & Bento Card Generator"
      description="Tune backdrop blur, translucency, border sheen, and radius over a live mesh gradient"
    >
      <div className="space-y-5">
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-4`}>
            {[
              { label: 'Blur', val: blur, set: setBlur, min: 0, max: 32, unit: 'px' },
              { label: 'Fill Opacity', val: opacity, set: setOpacity, min: 2, max: 80, unit: '%' },
              { label: 'Border Opacity', val: borderOp, set: setBorderOp, min: 0, max: 80, unit: '%' },
              { label: 'Border Radius', val: radius, set: setRadius, min: 0, max: 40, unit: 'px' },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{s.label}</span>
                  <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{s.val}{s.unit}</span>
                </div>
                <input type="range" min={s.min} max={s.max} value={s.val} onChange={(e) => s.set(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
              </div>
            ))}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Glass Tint</span>
              <input type="color" value={tint} onChange={(e) => setTint(e.target.value)} className="w-12 h-9 rounded-lg cursor-pointer border border-gray-200 dark:border-gray-700 bg-transparent" />
            </div>
          </div>

          <div
            className="rounded-2xl p-8 flex items-center justify-center min-h-[300px] border border-gray-200/40"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, #7c3aed, transparent 50%), radial-gradient(circle at 80% 80%, #ec4899, transparent 45%), radial-gradient(circle at 50% 50%, #4f46e5, #09090b 80%)',
            }}
          >
            <div
              className="w-full max-w-xs p-6 text-white"
              style={{
                background: bg,
                backdropFilter: `blur(${blur}px)`,
                WebkitBackdropFilter: `blur(${blur}px)`,
                borderRadius: `${radius}px`,
                border,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
              }}
            >
              <div className="text-xs uppercase tracking-wider opacity-80 mb-1">Preview Card</div>
              <div className="text-xl font-bold mb-1">Frosted Glass UI</div>
              <p className="text-sm opacity-85 leading-relaxed">
                Clean layered depth built for modern SaaS and Bento dashboards.
              </p>
            </div>
          </div>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <pre className="p-3.5 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs text-gray-800 dark:text-gray-200 overflow-x-auto">
            {cssCode}
          </pre>
        </div>

        <ToolActionBar>
          <CopyButton text={cssCode} label="Copy CSS" />
          <ToolButton
            variant="secondary"
            onClick={() => { setBlur(14); setOpacity(16); setBorderOp(25); setRadius(20); setTint('#ffffff'); }}
          >
            Reset
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
