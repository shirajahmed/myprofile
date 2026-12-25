'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const STYLES = {
  single: { tl: '┌', tr: '┐', bl: '└', br: '┘', h: '─', v: '│' },
  double: { tl: '╔', tr: '╗', bl: '╚', br: '╝', h: '═', v: '║' },
  heavy: { tl: '┏', tr: '┓', bl: '┗', br: '┛', h: '━', v: '┃' },
  ascii: { tl: '+', tr: '+', bl: '+', br: '+', h: '-', v: '|' },
  jsComment: { tl: '/*', tr: '*', bl: ' *', br: '*/', h: '=', v: ' *' },
};

export default function AsciiBannerGeneratorPage() {
  const [text, setText] = useState('SHIRAJ.DEV');
  const [subtitle, setSubtitle] = useState('Senior Full-Stack & AI Tools');
  const [styleKey, setStyleKey] = useState('double');
  const [padX, setPadX] = useState(4);

  const banner = useMemo(() => {
    const lines = [text || 'HELLO', ...(subtitle.trim() ? [subtitle.trim()] : [])];
    const maxLen = Math.max(...lines.map((l) => l.length));
    const innerW = maxLen + padX * 2;
    const s = STYLES[styleKey];

    if (styleKey === 'jsComment') {
      const rule = '='.repeat(innerW);
      const body = lines.map((l) => {
        const left = Math.floor((innerW - l.length) / 2);
        return ` * ${' '.repeat(left)}${l}${' '.repeat(innerW - l.length - left)}`;
      });
      return [`/* ${rule}`, ...body, ` * ${rule} */`].join('\n');
    }

    const top = `${s.tl}${s.h.repeat(innerW)}${s.tr}`;
    const bottom = `${s.bl}${s.h.repeat(innerW)}${s.br}`;
    const body = lines.map((l) => {
      const left = Math.floor((innerW - l.length) / 2);
      const right = innerW - l.length - left;
      return `${s.v}${' '.repeat(left)}${l}${' '.repeat(right)}${s.v}`;
    });
    return [top, ...body, bottom].join('\n');
  }, [text, subtitle, styleKey, padX]);

  return (
    <ToolPageWrapper
      title="🧱 CLI & ASCII Box Banner Generator"
      description="Create crisp Unicode box, double-line, ASCII, and JS comment banners for terminals and READMEs"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'double', label: 'Double Box' },
            { id: 'single', label: 'Single Box' },
            { id: 'heavy', label: 'Heavy Box' },
            { id: 'ascii', label: 'Classic ASCII' },
            { id: 'jsComment', label: 'JS Comment' },
          ]}
          active={styleKey}
          onChange={setStyleKey}
        />

        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-3 gap-4`}>
          <div>
            <label className={TOOL_LABEL_CLASS}>Headline</label>
            <input value={text} onChange={(e) => setText(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Subtitle (optional)</label>
            <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Horizontal Padding</label>
            <input
              type="number"
              min="1"
              max="16"
              value={padX}
              onChange={(e) => setPadX(Math.min(16, Math.max(1, parseInt(e.target.value, 10) || 2)))}
              className={TOOL_INPUT_CLASS}
            />
          </div>
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <pre className="p-5 rounded-xl bg-gray-950 text-[#a78bfa] font-mono text-sm overflow-x-auto leading-snug">
            {banner}
          </pre>
        </div>

        <ToolActionBar>
          <CopyButton text={banner} label="Copy Banner" />
          <ToolButton variant="secondary" onClick={() => downloadTextFile(banner, 'banner.txt')}>
            Download .txt
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
