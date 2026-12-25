'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

export default function CssGeneratorPage() {
  const [mode, setMode] = useState('shadow');
  const [shadow, setShadow] = useState({ x: 0, y: 16, blur: 40, spread: -8, opacity: 30, color: '#7c3aed' });
  const [grad, setGrad] = useState({ angle: 135, c1: '#7c3aed', c2: '#4f46e5', stop1: 0, stop2: 100 });

  const hexToRgba = (hex, op) => {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) || 124;
    const g = parseInt(clean.slice(2, 4), 16) || 58;
    const b = parseInt(clean.slice(4, 6), 16) || 237;
    return `rgba(${r}, ${g}, ${b}, ${(op / 100).toFixed(2)})`;
  };

  const shadowValue = `${shadow.x}px ${shadow.y}px ${shadow.blur}px ${shadow.spread}px ${hexToRgba(shadow.color, shadow.opacity)}`;
  const gradValue = `linear-gradient(${grad.angle}deg, ${grad.c1} ${grad.stop1}%, ${grad.c2} ${grad.stop2}%)`;

  const cssCode = mode === 'shadow' ? `box-shadow: ${shadowValue};` : `background: ${gradValue};`;

  return (
    <ToolPageWrapper
      title="🎨 CSS Box-Shadow & Gradient Generator"
      description="Tune CSS shadows and gradients visually with instant preview and one-click CSS copy"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'shadow', label: 'Box Shadow' },
            { id: 'gradient', label: 'Linear Gradient' },
          ]}
          active={mode}
          onChange={setMode}
        />

        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-4`}>
            {mode === 'shadow' ? (
              <>
                {[
                  { key: 'x', label: 'Horizontal Offset', min: -50, max: 50, unit: 'px' },
                  { key: 'y', label: 'Vertical Offset', min: -50, max: 50, unit: 'px' },
                  { key: 'blur', label: 'Blur Radius', min: 0, max: 100, unit: 'px' },
                  { key: 'spread', label: 'Spread Radius', min: -40, max: 40, unit: 'px' },
                  { key: 'opacity', label: 'Opacity', min: 0, max: 100, unit: '%' },
                ].map(({ key, label, min, max, unit }) => (
                  <div key={key}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{label}</span>
                      <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{shadow[key]}{unit}</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={shadow[key]}
                      onChange={(e) => setShadow({ ...shadow, [key]: Number(e.target.value) })}
                      className={TOOL_RANGE_CLASS}
                    />
                  </div>
                ))}
                <div className="flex items-center justify-between pt-1">
                  <label className="text-xs font-medium text-gray-700 dark:text-gray-300">Shadow Color</label>
                  <input
                    type="color"
                    value={shadow.color}
                    onChange={(e) => setShadow({ ...shadow, color: e.target.value })}
                    className="w-12 h-9 rounded-lg cursor-pointer border border-gray-200 dark:border-gray-700 bg-transparent"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Angle</span>
                    <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{grad.angle}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={grad.angle}
                    onChange={(e) => setGrad({ ...grad, angle: Number(e.target.value) })}
                    className={TOOL_RANGE_CLASS}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={TOOL_LABEL_CLASS}>Start Color ({grad.stop1}%)</label>
                    <input type="color" value={grad.c1} onChange={(e) => setGrad({ ...grad, c1: e.target.value })} className="w-full h-10 rounded-xl cursor-pointer border border-gray-200 dark:border-gray-700 bg-transparent" />
                  </div>
                  <div>
                    <label className={TOOL_LABEL_CLASS}>End Color ({grad.stop2}%)</label>
                    <input type="color" value={grad.c2} onChange={(e) => setGrad({ ...grad, c2: e.target.value })} className="w-full h-10 rounded-xl cursor-pointer border border-gray-200 dark:border-gray-700 bg-transparent" />
                  </div>
                </div>
              </>
            )}
          </div>

          <div className={`${TOOL_PANEL_CLASS} flex flex-col items-center justify-center gap-5 min-h-[280px]`}>
            <div
              className="w-48 h-48 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 bg-white dark:bg-[#131318]"
              style={mode === 'shadow' ? { boxShadow: shadowValue } : { background: gradValue }}
            />
            <code className="w-full p-3 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs text-gray-800 dark:text-gray-200 break-all text-center">
              {cssCode}
            </code>
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={cssCode} label="Copy CSS" />
          <ToolButton
            variant="secondary"
            onClick={() => {
              setShadow({ x: 0, y: 16, blur: 40, spread: -8, opacity: 30, color: '#7c3aed' });
              setGrad({ angle: 135, c1: '#7c3aed', c2: '#4f46e5', stop1: 0, stop2: 100 });
            }}
          >
            Reset Defaults
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
