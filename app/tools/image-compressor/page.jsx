'use client';
import { useEffect, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
} from '../../components/ToolUI';

const fmtBytes = (b) => (b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(2)} MB`);

export default function ImageCompressorPage() {
  const [origFile, setOrigFile] = useState(null);
  const [origUrl, setOrigUrl] = useState('');
  const [quality, setQuality] = useState(75);
  const [maxWidth, setMaxWidth] = useState(1600);
  const [format, setFormat] = useState('image/webp');
  const [outUrl, setOutUrl] = useState('');
  const [outSize, setOutSize] = useState(0);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setOrigFile(file);
    setOrigUrl(URL.createObjectURL(file));
  };

  useEffect(() => {
    if (!origUrl) return;
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          setOutSize(blob.size);
          setOutUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        },
        format,
        quality / 100
      );
    };
    img.src = origUrl;
  }, [origUrl, quality, maxWidth, format]);

  const savedPct =
    origFile && outSize > 0
      ? Math.round(((origFile.size - outSize) / origFile.size) * 100)
      : 0;

  const download = () => {
    if (!outUrl) return;
    const ext = format.split('/')[1];
    const link = document.createElement('a');
    link.href = outUrl;
    link.download = `compressed.${ext}`;
    link.click();
  };

  return (
    <ToolPageWrapper
      title="🖼️ Image Compressor & Resizer"
      description="Compress, resize, and convert images to WebP, JPEG, or PNG locally — zero server uploads"
    >
      <div className="space-y-5">
        <div className={TOOL_PANEL_CLASS}>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#7c3aed]/40 rounded-xl p-8 cursor-pointer hover:border-[#7c3aed] transition-colors bg-white/60 dark:bg-gray-900/40">
            <span className="text-3xl mb-2">📁</span>
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              {origFile ? `${origFile.name} (${fmtBytes(origFile.size)})` : 'Click to select an image (PNG, JPG, WebP)'}
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>
        </div>

        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-3 gap-4`}>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-gray-700 dark:text-gray-300">Quality</span>
              <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{quality}%</span>
            </div>
            <input type="range" min="10" max="100" value={quality} onChange={(e) => setQuality(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Max Width (px)</label>
            <input type="number" min="100" max="4000" value={maxWidth} onChange={(e) => setMaxWidth(Math.max(100, Number(e.target.value) || 1200))} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Output Format</label>
            <select value={format} onChange={(e) => setFormat(e.target.value)} className={TOOL_INPUT_CLASS}>
              <option value="image/webp">WebP (Smallest)</option>
              <option value="image/jpeg">JPEG</option>
              <option value="image/png">PNG</option>
            </select>
          </div>
        </div>

        {outUrl && (
          <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 gap-4 items-center`}>
            <img src={outUrl} alt="Compressed preview" className="w-full max-h-64 object-contain rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700" />
            <div className="space-y-2 text-sm">
              <div>Original: <strong className="font-mono">{fmtBytes(origFile.size)}</strong></div>
              <div>Compressed: <strong className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{fmtBytes(outSize)}</strong></div>
              <div>Savings: <strong className={`font-mono ${savedPct >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'}`}>{savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`}</strong></div>
            </div>
          </div>
        )}

        <ToolActionBar>
          <ToolButton onClick={download} disabled={!outUrl}>Download Compressed</ToolButton>
          <ToolButton variant="secondary" onClick={() => { setOrigFile(null); setOrigUrl(''); setOutUrl(''); setOutSize(0); }} disabled={!origFile}>
            Clear
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
