'use client';
import { useCallback, useState } from 'react';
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

const WORD_LIST = [
  'amber', 'anchor', 'atlas', 'aurora', 'beacon', 'breeze', 'bridge', 'canyon',
  'cedar', 'cipher', 'cloud', 'cobalt', 'comet', 'coral', 'cosmos', 'crystal',
  'delta', 'drift', 'ember', 'falcon', 'fjord', 'forest', 'forge', 'galaxy',
  'glacier', 'harbor', 'horizon', 'indigo', 'island', 'jasper', 'kernel', 'lantern',
  'linen', 'lunar', 'maple', 'marble', 'meadow', 'meteor', 'nebula', 'nectar',
  'nimbus', 'nova', 'oasis', 'ocean', 'onyx', 'orbit', 'osprey', 'oxygen',
  'pebble', 'phoenix', 'pixel', 'planet', 'plasma', 'prism', 'pulse', 'quartz',
  'quasar', 'raven', 'ridge', 'ripple', 'rocket', 'saffron', 'saturn', 'shadow',
  'shield', 'sierra', 'silver', 'solar', 'spark', 'spiral', 'spruce', 'summit',
  'timber', 'titan', 'topaz', 'tundra', 'vector', 'velvet', 'vertex', 'violet',
  'voyage', 'willow', 'winter', 'zenith',
];

const getSecureRandomInt = (max) => {
  const arr = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let rand;
  do {
    crypto.getRandomValues(arr);
    rand = arr[0];
  } while (rand >= limit);
  return rand % max;
};

const estimateCrackTime = (bits) => {
  if (bits < 36) return 'Instant – seconds';
  if (bits < 50) return 'Minutes – hours';
  if (bits < 64) return 'Days – months';
  if (bits < 80) return 'Years – decades';
  if (bits < 100) return 'Centuries';
  return 'Millions of years';
};

export default function PasswordGenerator() {
  const [mode, setMode] = useState('password');
  const [length, setLength] = useState(16);
  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState('-');
  const [bulkCount, setBulkCount] = useState(1);
  const [results, setResults] = useState([]);
  const [entropy, setEntropy] = useState(0);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
  });

  const generateOnePassword = useCallback(() => {
    let upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let lower = 'abcdefghijklmnopqrstuvwxyz';
    let nums = '0123456789';
    const syms = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (options.excludeAmbiguous) {
      upper = upper.replace(/[OI]/g, '');
      lower = lower.replace(/[ol]/g, '');
      nums = nums.replace(/[01]/g, '');
    }

    let pool = '';
    const required = [];
    if (options.uppercase) { pool += upper; required.push(upper[getSecureRandomInt(upper.length)]); }
    if (options.lowercase) { pool += lower; required.push(lower[getSecureRandomInt(lower.length)]); }
    if (options.numbers) { pool += nums; required.push(nums[getSecureRandomInt(nums.length)]); }
    if (options.symbols) { pool += syms; required.push(syms[getSecureRandomInt(syms.length)]); }
    if (!pool) pool = lower;

    const chars = [...required];
    for (let i = chars.length; i < length; i++) {
      chars.push(pool[getSecureRandomInt(pool.length)]);
    }
    for (let i = chars.length - 1; i > 0; i--) {
      const j = getSecureRandomInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    const bits = Math.round(length * Math.log2(pool.length));
    return { value: chars.join(''), bits };
  }, [length, options]);

  const generateOnePassphrase = useCallback(() => {
    const words = Array.from({ length: wordCount }, () => {
      const w = WORD_LIST[getSecureRandomInt(WORD_LIST.length)];
      return w[0].toUpperCase() + w.slice(1);
    });
    const num = getSecureRandomInt(90) + 10;
    const bits = Math.round(wordCount * Math.log2(WORD_LIST.length) + Math.log2(90));
    return { value: `${words.join(separator)}${separator}${num}`, bits };
  }, [wordCount, separator]);

  const handleGenerate = () => {
    const items = [];
    let lastBits = 0;
    for (let i = 0; i < bulkCount; i++) {
      const res = mode === 'password' ? generateOnePassword() : generateOnePassphrase();
      items.push(res.value);
      lastBits = res.bits;
    }
    setResults(items);
    setEntropy(lastBits);
  };

  const strengthLabel =
    entropy >= 80
      ? { text: 'Very Strong', color: 'text-emerald-600 dark:text-emerald-400' }
      : entropy >= 60
        ? { text: 'Strong', color: 'text-[#7c3aed] dark:text-[#a78bfa]' }
        : entropy >= 45
          ? { text: 'Moderate', color: 'text-amber-500' }
          : { text: 'Weak', color: 'text-red-500' };

  return (
    <ToolPageWrapper
      title="🔐 Password & Passphrase Generator"
      description="CSPRNG-powered passwords and diceware passphrases with entropy analysis and bulk generation"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'password', label: 'Random Password' },
              { id: 'passphrase', label: 'Passphrase' },
            ]}
            active={mode}
            onChange={setMode}
          />
          <ToolTabs
            items={[
              { id: 1, label: '1×' },
              { id: 5, label: '5× Bulk' },
              { id: 10, label: '10× Bulk' },
            ]}
            active={bulkCount}
            onChange={setBulkCount}
          />
        </div>

        {mode === 'password' ? (
          <>
            <div className={TOOL_PANEL_CLASS}>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Length</label>
                <span className="text-sm font-mono font-semibold text-[#7c3aed] dark:text-[#a78bfa]">{length} chars</span>
              </div>
              <input
                type="range"
                min="8"
                max="64"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className={TOOL_RANGE_CLASS}
              />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { key: 'uppercase', label: 'Uppercase', hint: 'A-Z' },
                { key: 'lowercase', label: 'Lowercase', hint: 'a-z' },
                { key: 'numbers', label: 'Numbers', hint: '0-9' },
                { key: 'symbols', label: 'Symbols', hint: '!@#$%^&*' },
                { key: 'excludeAmbiguous', label: 'Exclude Ambiguous', hint: 'Skip 0, O, 1, l, I' },
              ].map(({ key, label, hint }) => (
                <div key={key} className={`${TOOL_PANEL_CLASS} !p-3.5 flex items-center justify-between`}>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">{label}</div>
                    <div className="text-xs font-mono text-gray-500 dark:text-gray-400">{hint}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={options[key]}
                    aria-label={label}
                    onClick={() => setOptions((prev) => ({ ...prev, [key]: !prev[key] }))}
                    className={`relative w-11 h-6 rounded-full p-0.5 transition-colors ${options[key] ? 'bg-[#7c3aed]' : 'bg-gray-300 dark:bg-gray-600'}`}
                  >
                    <div className={`bg-white w-5 h-5 rounded-full shadow-sm transition-transform ${options[key] ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className={`${TOOL_PANEL_CLASS} grid md:grid-cols-2 gap-4`}>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Words</label>
                <span className="text-sm font-mono font-semibold text-[#7c3aed] dark:text-[#a78bfa]">{wordCount}</span>
              </div>
              <input
                type="range"
                min="3"
                max="8"
                value={wordCount}
                onChange={(e) => setWordCount(Number(e.target.value))}
                className={TOOL_RANGE_CLASS}
              />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Separator</label>
              <select value={separator} onChange={(e) => setSeparator(e.target.value)} className={TOOL_INPUT_CLASS}>
                <option value="-">Hyphen (-)</option>
                <option value="_">Underscore (_)</option>
                <option value=".">Dot (.)</option>
                <option value=" ">Space ( )</option>
              </select>
            </div>
          </div>
        )}

        <ToolActionBar
          rightContent={
            results.length > 0 ? (
              <span>
                <strong className={strengthLabel.color}>{strengthLabel.text}</strong> • ~{entropy} bits • Crack: {estimateCrackTime(entropy)}
              </span>
            ) : null
          }
        >
          <ToolButton onClick={handleGenerate}>
            Generate {bulkCount > 1 ? `${bulkCount} ` : ''}{mode === 'password' ? 'Password' : 'Passphrase'}{bulkCount > 1 ? 's' : ''}
          </ToolButton>
          <CopyButton text={results.join('\n')} label={results.length > 1 ? 'Copy All' : 'Copy'} />
          <ToolButton variant="secondary" onClick={() => { setResults([]); setEntropy(0); }} disabled={results.length === 0}>
            Clear
          </ToolButton>
        </ToolActionBar>

        {results.length > 0 && (
          <div className={`${TOOL_PANEL_CLASS} space-y-2.5`}>
            <label className={TOOL_LABEL_CLASS}>Generated Output (Client-side CSPRNG)</label>
            {results.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl px-3.5 py-2.5">
                <code className="flex-1 font-mono text-sm text-gray-900 dark:text-white break-all">{item}</code>
                <CopyButton text={item} size="sm" />
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolPageWrapper>
  );
}
