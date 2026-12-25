'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

const hexToRgb = (hex) => {
  const cleaned = hex.replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) return { r: 124, g: 58, b: 237 };
  const bigint = parseInt(cleaned, 16);
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
};

const rgbToHsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
};

const hslToHex = (h, s, l) => {
  h = ((h % 360) + 360) % 360;
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

const luminance = ({ r, g, b }) => {
  const ch = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};

const contrastRatio = (c1, c2) => {
  const l1 = luminance(c1);
  const l2 = luminance(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

export default function ColorGenerator() {
  const [selectedColor, setSelectedColor] = useState('#7c3aed');
  const [opacity, setOpacity] = useState(100);
  const [harmony, setHarmony] = useState('monochromatic');

  const rgb = useMemo(() => hexToRgb(selectedColor), [selectedColor]);
  const hsl = useMemo(() => rgbToHsl(rgb.r, rgb.g, rgb.b), [rgb]);
  const alpha = opacity / 100;

  const whiteContrast = useMemo(() => contrastRatio(rgb, { r: 255, g: 255, b: 255 }), [rgb]);
  const blackContrast = useMemo(() => contrastRatio(rgb, { r: 0, g: 0, b: 0 }), [rgb]);

  const palette = useMemo(() => {
    const { h, s, l } = hsl;
    if (harmony === 'complementary') return [selectedColor, hslToHex(h + 180, s, l), hslToHex(h, s, Math.min(90, l + 20)), hslToHex(h + 180, s, Math.min(90, l + 20)), hslToHex(h, s, Math.max(15, l - 20))];
    if (harmony === 'analogous') return [-40, -20, 0, 20, 40].map((d) => hslToHex(h + d, s, l));
    if (harmony === 'triadic') return [0, 120, 240, 60, 180].map((d) => hslToHex(h + d, s, l));
    if (harmony === 'split') return [0, 150, 210].map((d) => hslToHex(h + d, s, l)).concat([hslToHex(h, s, Math.min(88, l + 22)), hslToHex(h, s, Math.max(18, l - 22))]);
    return [92, 75, 55, 40, 22].map((lv) => hslToHex(h, s, lv));
  }, [hsl, harmony, selectedColor]);

  const cssVars = `:root {\n${palette.map((c, i) => `  --color-${(i + 1) * 100}: ${c};`).join('\n')}\n}`;
  const twConfig = `colors: {\n  brand: {\n${palette.map((c, i) => `    ${(i + 1) * 100}: "${c}",`).join('\n')}\n  }\n}`;

  const colorFormats = [
    { name: 'HEX', value: selectedColor.toUpperCase() },
    { name: 'RGB', value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { name: 'RGBA', value: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})` },
    { name: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { name: 'HSLA', value: `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alpha})` },
  ];

  const generateRandomColor = () => {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    setSelectedColor('#' + (arr[0] % 0xffffff).toString(16).padStart(6, '0'));
  };

  return (
    <ToolPageWrapper
      title="🎨 Color Generator & WCAG Palette"
      description="Color harmonies, live WCAG AA/AAA contrast ratios, and CSS/Tailwind token export"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'monochromatic', label: 'Mono' },
            { id: 'analogous', label: 'Analogous' },
            { id: 'complementary', label: 'Complementary' },
            { id: 'triadic', label: 'Triadic' },
            { id: 'split', label: 'Split' },
          ]}
          active={harmony}
          onChange={setHarmony}
        />

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className={`${TOOL_PANEL_CLASS} text-center`}>
              <div
                className="w-40 h-40 mx-auto rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 mb-4"
                style={{ backgroundColor: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})` }}
              />
              <div className="flex gap-3 justify-center items-center">
                <input
                  type="color"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-12 h-10 rounded-xl cursor-pointer border border-gray-200 dark:border-gray-700 bg-transparent"
                />
                <span className="font-mono text-sm font-semibold text-gray-900 dark:text-white">
                  {selectedColor.toUpperCase()}
                </span>
              </div>
            </div>

            <div className={TOOL_PANEL_CLASS}>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Opacity</label>
                <span className="text-sm font-mono font-semibold text-[#7c3aed] dark:text-[#a78bfa]">{opacity}%</span>
              </div>
              <input type="range" min="0" max="100" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
            </div>

            <div className={TOOL_PANEL_CLASS}>
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2.5">Harmony Palette</h3>
              <div className="grid grid-cols-5 gap-2">
                {palette.map((color, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setSelectedColor(color)}
                    title={color}
                    aria-label={`Select color ${color}`}
                    className="group flex flex-col items-center gap-1"
                  >
                    <span
                      className="w-full aspect-square rounded-xl border border-gray-200 dark:border-gray-700 group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400">{color.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {colorFormats.map((f) => (
              <div key={f.name} className={`${TOOL_PANEL_CLASS} !p-3.5 flex items-center justify-between gap-3`}>
                <div>
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 block">{f.name}</span>
                  <code className="font-mono text-sm text-gray-900 dark:text-white">{f.value}</code>
                </div>
                <CopyButton text={f.value} size="sm" />
              </div>
            ))}

            <div className={TOOL_PANEL_CLASS}>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2.5">WCAG Contrast Check</h4>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl text-center" style={{ backgroundColor: selectedColor, color: '#fff' }}>
                  <div className="text-sm font-semibold">White Text</div>
                  <div className="text-xs font-mono mt-0.5">{whiteContrast.toFixed(2)}:1 • {whiteContrast >= 7 ? 'AAA' : whiteContrast >= 4.5 ? 'AA' : whiteContrast >= 3 ? 'AA Large' : 'Fail'}</div>
                </div>
                <div className="p-3 rounded-xl text-center" style={{ backgroundColor: selectedColor, color: '#000' }}>
                  <div className="text-sm font-semibold">Black Text</div>
                  <div className="text-xs font-mono mt-0.5">{blackContrast.toFixed(2)}:1 • {blackContrast >= 7 ? 'AAA' : blackContrast >= 4.5 ? 'AA' : blackContrast >= 3 ? 'AA Large' : 'Fail'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={generateRandomColor}>🎲 Random Color</ToolButton>
          <CopyButton text={cssVars} label="Copy CSS Vars" />
          <CopyButton text={twConfig} label="Copy Tailwind" />
          <ToolButton variant="secondary" onClick={() => { setSelectedColor('#7c3aed'); setOpacity(100); }}>
            Reset Brand
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
