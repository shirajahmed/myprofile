'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  downloadTextFile,
} from '../../components/ToolUI';

const luminance = (hex) => {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 0;
  const rgb = [0, 2, 4].map((i) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
};

const contrastRatio = (a, b) => {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

export default function QRGenerator() {
  const [payloadType, setPayloadType] = useState('url');
  const [text, setText] = useState('https://shirajahmed.com');
  const [wifi, setWifi] = useState({ ssid: '', password: '', auth: 'WPA' });
  const [vcard, setVcard] = useState({ name: '', phone: '', email: '', org: '' });
  const [upi, setUpi] = useState({ id: '', name: '', amount: '' });

  const [qrSize, setQrSize] = useState(300);
  const [fgColor, setFgColor] = useState('#131318');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [errorLevel, setErrorLevel] = useState('M');
  const [qrDataURL, setQrDataURL] = useState('');
  const [qrSvg, setQrSvg] = useState('');
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);

  const payload = useMemo(() => {
    if (payloadType === 'wifi') {
      return `WIFI:T:${wifi.auth};S:${wifi.ssid};P:${wifi.password};;`;
    }
    if (payloadType === 'vcard') {
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${vcard.name}\nORG:${vcard.org}\nTEL:${vcard.phone}\nEMAIL:${vcard.email}\nEND:VCARD`;
    }
    if (payloadType === 'upi') {
      const params = new URLSearchParams();
      if (upi.id) params.set('pa', upi.id);
      if (upi.name) params.set('pn', upi.name);
      if (upi.amount) params.set('am', upi.amount);
      params.set('cu', 'INR');
      return `upi://pay?${params.toString()}`;
    }
    return text;
  }, [payloadType, text, wifi, vcard, upi]);

  const ratio = useMemo(() => contrastRatio(fgColor, bgColor), [fgColor, bgColor]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!payload.trim()) {
        setQrDataURL('');
        setQrSvg('');
        return;
      }
      const options = {
        width: qrSize,
        margin: 2,
        color: { dark: fgColor, light: bgColor },
        errorCorrectionLevel: errorLevel,
      };
      try {
        const QRCode = (await import('qrcode')).default;
        const [dataURL, svg] = await Promise.all([
          QRCode.toDataURL(payload, options),
          QRCode.toString(payload, { ...options, type: 'svg' }),
        ]);
        setQrDataURL(dataURL);
        setQrSvg(svg);
        if (canvasRef.current) {
          await QRCode.toCanvas(canvasRef.current, payload, options);
        }
      } catch (err) {
        console.error('QR generation failed:', err);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [payload, qrSize, fgColor, bgColor, errorLevel]);

  const downloadPNG = () => {
    if (!qrDataURL) return;
    const link = document.createElement('a');
    link.download = `qr-code-${Date.now()}.png`;
    link.href = qrDataURL;
    link.click();
  };

  const copyQR = async () => {
    if (!qrDataURL) return;
    try {
      const blob = await (await fetch(qrDataURL)).blob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        await navigator.clipboard.writeText(payload);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore
      }
    }
  };

  return (
    <ToolPageWrapper
      title="📱 QR Code Generator"
      description="Create scannable PNG & SVG QR codes for URLs, WiFi, vCards, and UPI payments"
    >
      <div className="space-y-5">
        <ToolTabs
          items={[
            { id: 'url', label: 'URL / Text' },
            { id: 'wifi', label: 'WiFi' },
            { id: 'vcard', label: 'vCard Contact' },
            { id: 'upi', label: 'UPI Payment' },
          ]}
          active={payloadType}
          onChange={setPayloadType}
        />

        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`${TOOL_PANEL_CLASS} space-y-4`}>
            {payloadType === 'url' && (
              <div>
                <label className={TOOL_LABEL_CLASS}>Content (URL / Text)</label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className={TOOL_TEXTAREA_CLASS}
                  placeholder="https://example.com"
                  maxLength={2000}
                  rows={3}
                />
              </div>
            )}

            {payloadType === 'wifi' && (
              <div className="space-y-3">
                <div>
                  <label className={TOOL_LABEL_CLASS}>Network Name (SSID)</label>
                  <input value={wifi.ssid} onChange={(e) => setWifi({ ...wifi, ssid: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="MyHomeWiFi" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={TOOL_LABEL_CLASS}>Password</label>
                    <input value={wifi.password} onChange={(e) => setWifi({ ...wifi, password: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="SecretPass" />
                  </div>
                  <div>
                    <label className={TOOL_LABEL_CLASS}>Encryption</label>
                    <select value={wifi.auth} onChange={(e) => setWifi({ ...wifi, auth: e.target.value })} className={TOOL_INPUT_CLASS}>
                      <option value="WPA">WPA/WPA2</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">None</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {payloadType === 'vcard' && (
              <div className="grid grid-cols-2 gap-3">
                <input value={vcard.name} onChange={(e) => setVcard({ ...vcard, name: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="Full Name" />
                <input value={vcard.org} onChange={(e) => setVcard({ ...vcard, org: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="Company" />
                <input value={vcard.phone} onChange={(e) => setVcard({ ...vcard, phone: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="+91 9876543210" />
                <input value={vcard.email} onChange={(e) => setVcard({ ...vcard, email: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="you@domain.com" />
              </div>
            )}

            {payloadType === 'upi' && (
              <div className="grid grid-cols-2 gap-3">
                <input value={upi.id} onChange={(e) => setUpi({ ...upi, id: e.target.value })} className={`${TOOL_INPUT_CLASS} col-span-2`} placeholder="name@upi" />
                <input value={upi.name} onChange={(e) => setUpi({ ...upi, name: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="Payee Name" />
                <input value={upi.amount} onChange={(e) => setUpi({ ...upi, amount: e.target.value })} className={TOOL_INPUT_CLASS} placeholder="Amount (optional)" type="number" min="0" />
              </div>
            )}

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Size</label>
                <span className="text-sm font-mono font-semibold text-[#7c3aed] dark:text-[#a78bfa]">{qrSize}px</span>
              </div>
              <input type="range" min="200" max="800" value={qrSize} onChange={(e) => setQrSize(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[{ label: 'Foreground', val: fgColor, set: setFgColor }, { label: 'Background', val: bgColor, set: setBgColor }].map(({ label, val, set }) => (
                <div key={label}>
                  <label className={TOOL_LABEL_CLASS}>{label}</label>
                  <div className="flex gap-2">
                    <input type="color" value={val} onChange={(e) => set(e.target.value)} className="w-11 h-10 rounded-xl cursor-pointer border border-gray-200 dark:border-gray-700 bg-transparent" />
                    <input value={val} onChange={(e) => set(e.target.value)} className={`${TOOL_INPUT_CLASS} flex-1 font-mono`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <ToolButton size="sm" variant="secondary" onClick={() => { setFgColor('#7c3aed'); setBgColor('#ffffff'); }}>
                  Brand Violet
                </ToolButton>
                <ToolButton size="sm" variant="secondary" onClick={() => { setFgColor('#131318'); setBgColor('#ffffff'); }}>
                  Classic Black
                </ToolButton>
              </div>
              <select value={errorLevel} onChange={(e) => setErrorLevel(e.target.value)} aria-label="Error correction" className="h-8 px-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs text-gray-700 dark:text-gray-200">
                <option value="L">ECC: L (7%)</option>
                <option value="M">ECC: M (15%)</option>
                <option value="Q">ECC: Q (25%)</option>
                <option value="H">ECC: H (30%)</option>
              </select>
            </div>

            {ratio < 3 && (
              <p className="text-xs text-amber-600 dark:text-amber-400">
                ⚠️ Low contrast ({ratio.toFixed(1)}:1). QR scanners may struggle — use darker foreground or lighter background.
              </p>
            )}
          </div>

          <div className={`${TOOL_PANEL_CLASS} flex flex-col items-center justify-center space-y-4`}>
            <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
              {qrDataURL ? (
                <img src={qrDataURL} alt="Generated QR Code" className="max-w-full h-auto" style={{ width: Math.min(qrSize, 280) }} />
              ) : (
                <div className="flex items-center justify-center bg-gray-100 rounded-lg w-60 h-60 text-gray-400 text-sm">
                  Enter data to preview
                </div>
              )}
            </div>
            <div className="w-full p-3 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-xl text-xs font-mono text-gray-600 dark:text-gray-300 flex flex-wrap justify-between gap-2">
              <span>Contrast: {ratio.toFixed(1)}:1</span>
              <span>{qrSize}×{qrSize}px</span>
              <span>{payload.length} chars</span>
            </div>
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={downloadPNG} disabled={!qrDataURL}>Download PNG</ToolButton>
          <ToolButton variant="secondary" onClick={() => downloadTextFile(qrSvg, `qr-code-${Date.now()}.svg`, 'image/svg+xml;charset=utf-8')} disabled={!qrSvg}>
            Download SVG
          </ToolButton>
          <ToolButton variant="secondary" onClick={copyQR} disabled={!qrDataURL}>
            {copied ? '✓ Copied!' : 'Copy QR'}
          </ToolButton>
          <CopyButton text={payload} label="Copy Payload" />
        </ToolActionBar>
      </div>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </ToolPageWrapper>
  );
}
