'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

const SAMPLE_SVG = `<!-- Generated icon -->
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon">
  <path d="M12 2L2 7l10 5 10-5-10-5z" />
  <path d="M2 17l10 5 10-5" />
</svg>`;

const ATTR_MAP = [
  ['class=', 'className='],
  ['stroke-width=', 'strokeWidth='],
  ['stroke-linecap=', 'strokeLinecap='],
  ['stroke-linejoin=', 'strokeLinejoin='],
  ['stroke-dasharray=', 'strokeDasharray='],
  ['stroke-dashoffset=', 'strokeDashoffset='],
  ['stroke-opacity=', 'strokeOpacity='],
  ['fill-rule=', 'fillRule='],
  ['clip-rule=', 'clipRule='],
  ['clip-path=', 'clipPath='],
  ['fill-opacity=', 'fillOpacity='],
  ['stop-color=', 'stopColor='],
  ['stop-opacity=', 'stopOpacity='],
  ['xmlns:xlink=', 'xmlnsXlink='],
  ['xlink:href=', 'xlinkHref='],
  ['font-size=', 'fontSize='],
  ['text-anchor=', 'textAnchor='],
];

function cleanSvg(raw) {
  return raw
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();
}

function toJsx(svg, compName, wrapComponent) {
  let code = cleanSvg(svg);
  for (const [from, to] of ATTR_MAP) {
    code = code.replaceAll(from, to);
  }
  code = code.replace(/\s*xmlns="[^"]*"/g, '');
  if (!wrapComponent) return code;
  const safeName = (compName || 'CustomIcon').replace(/[^a-zA-Z0-9]/g, '') || 'CustomIcon';
  return `export default function ${safeName}(props) {\n  return (\n    ${code.replace('<svg ', '<svg {...props} ')}\n  );\n}`;
}

export default function SvgToJsxPage() {
  const [svgInput, setSvgInput] = useState(SAMPLE_SVG);
  const [mode, setMode] = useState('component');
  const [compName, setCompName] = useState('LayersIcon');

  const optimized = useMemo(() => cleanSvg(svgInput), [svgInput]);
  const output = useMemo(() => {
    if (!svgInput.trim()) return '';
    if (mode === 'optimized') return optimized;
    if (mode === 'jsx') return toJsx(svgInput, compName, false);
    return toJsx(svgInput, compName, true);
  }, [svgInput, mode, compName, optimized]);

  const savedPct =
    svgInput.length > 0 && optimized.length <= svgInput.length
      ? Math.round(((svgInput.length - optimized.length) / svgInput.length) * 100)
      : 0;

  return (
    <ToolPageWrapper
      title="🎯 SVG Optimizer & React/JSX Converter"
      description="Strip SVG comments/metadata and convert SVG attributes into ready-to-use React JSX components"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'component', label: 'React Component' },
              { id: 'jsx', label: 'JSX Only' },
              { id: 'optimized', label: 'Optimized SVG' },
            ]}
            active={mode}
            onChange={setMode}
          />
          {mode === 'component' && (
            <input
              value={compName}
              onChange={(e) => setCompName(e.target.value)}
              placeholder="ComponentName"
              className={`${TOOL_INPUT_CLASS} w-44 font-mono`}
            />
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Raw SVG Input</label>
            <textarea
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-72`}
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Output</label>
            <textarea value={output} readOnly className={`${TOOL_TEXTAREA_CLASS} h-72`} spellCheck={false} />
          </div>
        </div>

        <ToolActionBar rightContent={svgInput ? `${svgInput.length}B → ${optimized.length}B (-${savedPct}%)` : null}>
          <CopyButton text={output} label="Copy Code" />
          <ToolButton
            variant="secondary"
            onClick={() =>
              downloadTextFile(
                output,
                mode === 'optimized' ? 'icon.svg' : `${compName || 'Icon'}.jsx`
              )
            }
            disabled={!output}
          >
            Download
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setSvgInput(SAMPLE_SVG)}>
            Load Sample
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setSvgInput('')} disabled={!svgInput}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
