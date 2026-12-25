'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_TEXTAREA_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
} from '../../components/ToolUI';

const COLORS = ['#7c3aed', '#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

export default function DecisionWheelPage() {
  const [text, setText] = useState('Pizza\nBiryani\nSushi\nTacos\nPasta\nBurger');
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState('');
  const canvasRef = useRef(null);

  const items = useMemo(
    () => text.split('\n').map((s) => s.trim()).filter(Boolean),
    [text]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || items.length === 0) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const r = size / 2;
    ctx.clearRect(0, 0, size, size);

    const slice = (Math.PI * 2) / items.length;
    ctx.save();
    ctx.translate(r, r);
    ctx.rotate(angle);

    items.forEach((label, i) => {
      const start = i * slice;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r - 6, start, start + slice);
      ctx.closePath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.rotate(start + slice / 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(label.slice(0, 16), r - 20, 5);
      ctx.restore();
    });
    ctx.restore();
  }, [items, angle]);

  const spin = () => {
    if (spinning || items.length < 2) return;
    setSpinning(true);
    setWinner('');
    const rand = new Uint32Array(1);
    crypto.getRandomValues(rand);
    const extraSpins = 5 + (rand[0] % 4);
    const targetDelta = extraSpins * Math.PI * 2 + (rand[0] % 360) * (Math.PI / 180);
    const startAngle = angle;
    const startTime = performance.now();
    const duration = 3200;

    const frame = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const current = startAngle + targetDelta * ease;
      setAngle(current);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        setSpinning(false);
        const normalized = ((Math.PI * 1.5 - (current % (Math.PI * 2))) + Math.PI * 2) % (Math.PI * 2);
        const idx = Math.floor(normalized / ((Math.PI * 2) / items.length)) % items.length;
        setWinner(items[idx]);
      }
    };
    requestAnimationFrame(frame);
  };

  return (
    <ToolPageWrapper
      title="🎡 Decision Wheel & Random Picker"
      description="Spin a smooth wheel to pick a lunch spot, team presenter, giveaway winner, or next task"
    >
      <div className="space-y-5">
        <div className="grid lg:grid-cols-2 gap-4 items-center">
          <div className={`${TOOL_PANEL_CLASS} flex flex-col items-center justify-center relative py-6`}>
            <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[18px] border-t-[#7c3aed] mb-[-6px] z-10" />
            <canvas ref={canvasRef} width={300} height={300} className="max-w-full h-auto" />
            {winner && (
              <div className="mt-4 px-5 py-2 rounded-full bg-[#7c3aed]/15 border border-[#7c3aed]/30 text-[#7c3aed] dark:text-[#a78bfa] font-bold text-base">
                🎉 Winner: {winner}
              </div>
            )}
          </div>

          <div className={TOOL_PANEL_CLASS}>
            <label className={TOOL_LABEL_CLASS}>Options (one per line • {items.length})</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className={`${TOOL_TEXTAREA_CLASS} h-64 font-sans`}
              placeholder="Enter one option per line..."
            />
          </div>
        </div>

        <ToolActionBar>
          <ToolButton onClick={spin} disabled={spinning || items.length < 2}>
            {spinning ? 'Spinning...' : '🎯 Spin the Wheel'}
          </ToolButton>
          <ToolButton variant="secondary" onClick={() => setWinner('')} disabled={!winner}>
            Clear Winner
          </ToolButton>
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
