'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_RANGE_CLASS,
  TOOL_PANEL_CLASS,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

export default function EmiCalculatorPage() {
  const [principal, setPrincipal] = useState(1000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(10);

  const calc = useMemo(() => {
    const p = Math.max(0, principal);
    const r = rate / 12 / 100;
    const n = Math.max(1, years * 12);
    const emi = r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;
    const principalPct = totalPayment > 0 ? Math.round((p / totalPayment) * 100) : 100;
    return { emi, totalPayment, totalInterest, principalPct };
  }, [principal, rate, years]);

  const summary = `Loan: ₹${principal.toLocaleString()} | Rate: ${rate}% | Tenure: ${years} yrs\nMonthly EMI: ₹${Math.round(calc.emi).toLocaleString()}\nTotal Interest: ₹${Math.round(calc.totalInterest).toLocaleString()}\nTotal Payment: ₹${Math.round(calc.totalPayment).toLocaleString()}`;

  return (
    <ToolPageWrapper
      title="🏦 EMI & Loan Breakdown Calculator"
      description="Estimate monthly EMI, total interest, and principal-vs-interest split for home, car, or personal loans"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} grid md:grid-cols-3 gap-5`}>
          <div>
            <label className={TOOL_LABEL_CLASS}>Loan Principal</label>
            <input type="number" min="0" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-gray-700 dark:text-gray-300">Interest Rate (p.a.)</span>
              <span className="font-mono font-bold text-[#7c3aed] dark:text-[#a78bfa]">{rate}%</span>
            </div>
            <input type="range" min="1" max="24" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-gray-700 dark:text-gray-300">Tenure</span>
              <span className="font-mono font-bold text-[#7c3aed] dark:text-[#a78bfa]">{years} yrs</span>
            </div>
            <input type="range" min="1" max="30" value={years} onChange={(e) => setYears(Number(e.target.value))} className={TOOL_RANGE_CLASS} />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3.5">
          {[
            { label: 'Monthly EMI', value: `₹${Math.round(calc.emi).toLocaleString()}` },
            { label: 'Total Interest', value: `₹${Math.round(calc.totalInterest).toLocaleString()}` },
            { label: 'Total Payable', value: `₹${Math.round(calc.totalPayment).toLocaleString()}` },
          ].map((m) => (
            <div key={m.label} className={`${TOOL_PANEL_CLASS} text-center`}>
              <div className="text-2xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa]">{m.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <div className={TOOL_PANEL_CLASS}>
          <div className="flex justify-between text-xs font-medium mb-2">
            <span className="text-[#7c3aed] dark:text-[#a78bfa]">Principal ({calc.principalPct}%)</span>
            <span className="text-indigo-500">Interest ({100 - calc.principalPct}%)</span>
          </div>
          <div className="w-full h-4 rounded-full overflow-hidden flex bg-gray-200 dark:bg-gray-700">
            <div className="h-full bg-[#7c3aed]" style={{ width: `${calc.principalPct}%` }} />
            <div className="h-full bg-indigo-400" style={{ width: `${100 - calc.principalPct}%` }} />
          </div>
        </div>

        <ToolActionBar>
          <CopyButton text={summary} label="Copy Summary" />
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
