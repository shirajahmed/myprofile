'use client';
import { useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

async function shaHash(algo, text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function EncoderDecoderPage() {
  const [mode, setMode] = useState('base64');
  const [input, setInput] = useState('Hello, Shiraj Ahmed! 🚀');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const run = async (direction) => {
    setError('');
    try {
      if (mode === 'base64') {
        if (direction === 'encode') {
          const bytes = new TextEncoder().encode(input);
          const bin = Array.from(bytes, (b) => String.fromCharCode(b)).join('');
          setOutput(btoa(bin));
        } else {
          const bin = atob(input.trim());
          const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
          setOutput(new TextDecoder().decode(bytes));
        }
      } else if (mode === 'url') {
        setOutput(direction === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input));
      } else if (mode === 'html') {
        if (direction === 'encode') {
          setOutput(
            input
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#39;')
          );
        } else {
          const doc = new DOMParser().parseFromString(input, 'text/html');
          setOutput(doc.documentElement.textContent || '');
        }
      } else if (mode === 'sha256') {
        setOutput(await shaHash('SHA-256', input));
      } else if (mode === 'sha512') {
        setOutput(await shaHash('SHA-512', input));
      }
    } catch (e) {
      setError(`Conversion failed: ${e.message}`);
      setOutput('');
    }
  };

  const isHash = mode === 'sha256' || mode === 'sha512';

  return (
    <ToolPageWrapper
      title="🔄 Encoder, Decoder & Hash Tool"
      description="Base64 (UTF-8 safe), URL, HTML entities, and Web Crypto SHA-256 / SHA-512 hashing"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'base64', label: 'Base64' },
            { id: 'url', label: 'URL' },
            { id: 'html', label: 'HTML Entities' },
            { id: 'sha256', label: 'SHA-256' },
            { id: 'sha512', label: 'SHA-512' },
          ]}
          active={mode}
          onChange={(m) => {
            setMode(m);
            setError('');
            setOutput('');
          }}
        />

        {error && <div className={TOOL_ERROR_CLASS}>{error}</div>}

        <div className="grid md:grid-cols-2 gap-4">
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Input</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-48`}
              placeholder="Enter text to encode, decode, or hash..."
              spellCheck={false}
            />
          </div>
          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Output</label>
            <textarea
              value={output}
              readOnly
              className={`${TOOL_TEXTAREA_CLASS} h-48`}
              placeholder="Result will appear here..."
              spellCheck={false}
            />
          </div>
        </div>

        <ToolActionBar>
          {isHash ? (
            <ToolButton onClick={() => run('hash')} disabled={!input}>
              Compute {mode.toUpperCase()} Hash
            </ToolButton>
          ) : (
            <>
              <ToolButton onClick={() => run('encode')} disabled={!input}>
                Encode
              </ToolButton>
              <ToolButton variant="secondary" onClick={() => run('decode')} disabled={!input}>
                Decode
              </ToolButton>
            </>
          )}
          <CopyButton text={output} label="Copy Output" />
          <ToolButton variant="secondary" onClick={() => { setInput(''); setOutput(''); setError(''); }} disabled={!input && !output}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
