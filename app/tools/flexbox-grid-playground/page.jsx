'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

export default function FlexboxGridPlaygroundPage() {
  const [mode, setMode] = useState('flex');
  const [count, setCount] = useState(4);
  const [gap, setGap] = useState(12);
  const [direction, setDirection] = useState('row');
  const [justify, setJustify] = useState('center');
  const [align, setAlign] = useState('center');
  const [cols, setCols] = useState(3);

  const containerStyle =
    mode === 'flex'
      ? { display: 'flex', flexDirection: direction, justifyContent: justify, alignItems: align, gap: `${gap}px`, flexWrap: 'wrap' }
      : { display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: `${gap}px` };

  const cssCode =
    mode === 'flex'
      ? `.container {\n  display: flex;\n  flex-direction: ${direction};\n  justify-content: ${justify};\n  align-items: ${align};\n  flex-wrap: wrap;\n  gap: ${gap}px;\n}`
      : `.container {\n  display: grid;\n  grid-template-columns: repeat(${cols}, minmax(0, 1fr));\n  gap: ${gap}px;\n}`;

  return (
    <ToolPageWrapper
      title="📐 Interactive Flexbox & Grid Playground"
      description="Toggle Flexbox and Grid rules visually and copy clean, ready-to-use CSS"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'flex', label: 'Flexbox' },
            { id: 'grid', label: 'CSS Grid' },
          ]}
          active={mode}
          onChange={setMode}
        />

        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 lg:grid-cols-4 gap-4`}>
          {mode === 'flex' ? (
            <>
              <div>
                <label className={TOOL_LABEL_CLASS}>flex-direction</label>
                <select value={direction} onChange={(e) => setDirection(e.target.value)} className={TOOL_INPUT_CLASS}>
                  <option value="row">row</option>
                  <option value="column">column</option>
                  <option value="row-reverse">row-reverse</option>
                </select>
              </div>
              <div>
                <label className={TOOL_LABEL_CLASS}>justify-content</label>
                <select value={justify} onChange={(e) => setJustify(e.target.value)} className={TOOL_INPUT_CLASS}>
                  <option value="flex-start">flex-start</option>
                  <option value="center">center</option>
                  <option value="space-between">space-between</option>
                  <option value="space-around">space-around</option>
                  <option value="flex-end">flex-end</option>
                </select>
              </div>
              <div>
                <label className={TOOL_LABEL_CLASS}>align-items</label>
                <select value={align} onChange={(e) => setAlign(e.target.value)} className={TOOL_INPUT_CLASS}>
                  <option value="flex-start">flex-start</option>
                  <option value="center">center</option>
                  <option value="flex-end">flex-end</option>
                  <option value="stretch">stretch</option>
                </select>
              </div>
            </>
          ) : (
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium text-gray-700 dark:text-gray-300">Columns</span>
                <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{cols}</span>
              </div>
              <input type="range" min="1" max="6" value={cols} onChange={(e) => setCols(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
            </div>
          )}

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-gray-700 dark:text-gray-300">Gap</span>
              <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{gap}px</span>
            </div>
            <input type="range" min="0" max="40" value={gap} onChange={(e) => setGap(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
          </div>
        </div>

        <div className={`${TOOL_PANEL_CLASS} min-h-[240px]`}>
          <div
            className="w-full min-h-[200px] p-4 rounded-xl bg-white dark:bg-gray-900/70 border border-dashed border-[#7c3aed]/50"
            style={containerStyle}
          >
            {Array.from({ length: count }, (_, i) => (
              <div
                key={i}
                className="min-w-[72px] min-h-[56px] px-4 py-3 rounded-xl bg-gradient-to-br from-[#7c3aed] to-indigo-600 text-white font-mono text-sm font-bold flex items-center justify-center shadow-sm"
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <pre className="p-3.5 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 font-mono text-xs text-gray-800 dark:text-gray-200 overflow-x-auto">
            {cssCode}
          </pre>
        </div>

        <ToolActionBar>
          <CopyButton text={cssCode} label="Copy CSS" />
          <ToolButton size="sm" variant="secondary" onClick={() => setCount((c) => Math.min(12, c + 1))}>
            + Item
          </ToolButton>
          <ToolButton size="sm" variant="secondary" onClick={() => setCount((c) => Math.max(1, c - 1))}>
            − Item
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
