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
} from '../../components/ToolUI';

const UNITS = {
  length: { label: 'Length', base: 'm', factors: { m: 1, km: 1000, cm: 0.01, mm: 0.001, in: 0.0254, ft: 0.3048, mi: 1609.344 } },
  weight: { label: 'Weight', base: 'kg', factors: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.45359237, oz: 0.0283495 } },
  speed: { label: 'Speed', base: 'm/s', factors: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, knot: 0.514444 } },
  data: { label: 'Storage', base: 'MB', factors: { B: 1 / 1048576, KB: 1 / 1024, MB: 1, GB: 1024, TB: 1048576 } },
};

export default function UnitConverterPage() {
  const [category, setCategory] = useState('length');
  const [value, setValue] = useState('1');
  const [from, setFrom] = useState('km');
  const [to, setTo] = useState('mi');
  const [tempVal, setTempVal] = useState('25');
  const [tempFrom, setTempFrom] = useState('C');

  const switchCategory = (cat) => {
    setCategory(cat);
    if (cat !== 'temp') {
      const keys = Object.keys(UNITS[cat].factors);
      setFrom(keys[0]);
      setTo(keys[1] || keys[0]);
    }
  };

  const result = useMemo(() => {
    const num = parseFloat(value);
    if (isNaN(num)) return '';
    const f = UNITS[category]?.factors;
    if (!f) return '';
    const baseVal = num * f[from];
    const converted = baseVal / f[to];
    return converted >= 0.001 && converted < 1e9 ? Number(converted.toFixed(6)).toString() : converted.toExponential(4);
  }, [category, value, from, to]);

  const tempResults = useMemo(() => {
    const n = parseFloat(tempVal);
    if (isNaN(n)) return null;
    const c = tempFrom === 'C' ? n : tempFrom === 'F' ? ((n - 32) * 5) / 9 : n - 273.15;
    return {
      C: `${c.toFixed(2)} °C`,
      F: `${((c * 9) / 5 + 32).toFixed(2)} °F`,
      K: `${(c + 273.15).toFixed(2)} K`,
    };
  }, [tempVal, tempFrom]);

  return (
    <ToolPageWrapper
      title="📏 Universal Unit Converter"
      description="Convert length, weight, temperature, speed, and digital storage units instantly"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'length', label: 'Length' },
            { id: 'weight', label: 'Weight' },
            { id: 'temp', label: 'Temperature' },
            { id: 'speed', label: 'Speed' },
            { id: 'data', label: 'Storage' },
          ]}
          active={category}
          onChange={switchCategory}
        />

        {category === 'temp' ? (
          <div className={`${TOOL_PANEL_CLASS} space-y-4`}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={TOOL_LABEL_CLASS}>Value</label>
                <input type="number" value={tempVal} onChange={(e) => setTempVal(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`} />
              </div>
              <div>
                <label className={TOOL_LABEL_CLASS}>From Unit</label>
                <select value={tempFrom} onChange={(e) => setTempFrom(e.target.value)} className={TOOL_INPUT_CLASS}>
                  <option value="C">Celsius (°C)</option>
                  <option value="F">Fahrenheit (°F)</option>
                  <option value="K">Kelvin (K)</option>
                </select>
              </div>
            </div>
            {tempResults && (
              <div className="grid sm:grid-cols-3 gap-3">
                {Object.entries(tempResults).map(([k, v]) => (
                  <div key={k} className="p-3.5 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-center">
                    <div className="text-xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa]">{v}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-3 gap-4 items-end`}>
            <div>
              <label className={TOOL_LABEL_CLASS}>Value</label>
              <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`} />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>From</label>
              <select value={from} onChange={(e) => setFrom(e.target.value)} className={TOOL_INPUT_CLASS}>
                {Object.keys(UNITS[category].factors).map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>To</label>
              <select value={to} onChange={(e) => setTo(e.target.value)} className={TOOL_INPUT_CLASS}>
                {Object.keys(UNITS[category].factors).map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {category !== 'temp' && (
          <div className={`${TOOL_PANEL_CLASS} text-center`}>
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Result</div>
            <div className="text-3xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa]">
              {result || '—'} {to}
            </div>
          </div>
        )}

        <ToolActionBar>
          {category !== 'temp' && (
            <ToolButton variant="secondary" onClick={() => { const tmp = from; setFrom(to); setTo(tmp); }}>
              ⇄ Swap Units
            </ToolButton>
          )}
          <CopyButton text={category === 'temp' ? JSON.stringify(tempResults) : `${result} ${to}`} label="Copy Result" />
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
