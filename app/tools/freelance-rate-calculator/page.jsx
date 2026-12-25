'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

export default function FreelanceRateCalculatorPage() {
  const [currency, setCurrency] = useState('$');
  const [targetIncome, setTargetIncome] = useState(80000);
  const [expenses, setExpenses] = useState(8000);
  const [taxPct, setTaxPct] = useState(25);
  const [weeksOff, setWeeksOff] = useState(4);
  const [billableHrs, setBillableHrs] = useState(25);

  const calc = useMemo(() => {
    const grossNeeded = (targetIncome + expenses) / Math.max(0.1, 1 - taxPct / 100);
    const workingWeeks = Math.max(1, 52 - weeksOff);
    const totalHours = workingWeeks * Math.max(1, billableHrs);
    const hourly = grossNeeded / totalHours;
    return {
      grossNeeded,
      totalHours,
      hourly,
      daily: hourly * (billableHrs / 5),
      monthly: grossNeeded / 12,
    };
  }, [targetIncome, expenses, taxPct, weeksOff, billableHrs]);

  const summary = `Target Take-Home: ${currency}${targetIncome.toLocaleString()}\nRecommended Hourly Rate: ${currency}${calc.hourly.toFixed(2)}/hr\nDaily Rate: ${currency}${calc.daily.toFixed(2)}/day\nMonthly Gross Target: ${currency}${calc.monthly.toFixed(0)}/mo`;

  return (
    <ToolPageWrapper
      title="💼 Freelance Hourly Rate Calculator"
      description="Calculate sustainable hourly, daily, and monthly rates from target income, taxes, and billable hours"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 lg:grid-cols-3 gap-4`}>
          <div>
            <label className={TOOL_LABEL_CLASS}>Currency Symbol</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={TOOL_INPUT_CLASS}>
              <option value="$">USD ($)</option>
              <option value="₹">INR (₹)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
            </select>
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Target Annual Take-Home</label>
            <input type="number" min="0" value={targetIncome} onChange={(e) => setTargetIncome(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Annual Business Expenses</label>
            <input type="number" min="0" value={expenses} onChange={(e) => setExpenses(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Tax Buffer (%)</label>
            <input type="number" min="0" max="70" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Vacation / Sick Weeks Off</label>
            <input type="number" min="0" max="30" value={weeksOff} onChange={(e) => setWeeksOff(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Billable Hours / Week</label>
            <input type="number" min="1" max="60" value={billableHrs} onChange={(e) => setBillableHrs(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { label: 'Hourly Rate', value: `${currency}${calc.hourly.toFixed(2)}` },
            { label: 'Daily Rate', value: `${currency}${calc.daily.toFixed(0)}` },
            { label: 'Monthly Gross', value: `${currency}${Math.round(calc.monthly).toLocaleString()}` },
            { label: 'Annual Billable Hrs', value: calc.totalHours.toLocaleString() },
          ].map((m) => (
            <div key={m.label} className={`${TOOL_PANEL_CLASS} text-center`}>
              <div className="text-2xl font-bold font-mono text-[#7c3aed] dark:text-[#a78bfa]">{m.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        <ToolActionBar>
          <CopyButton text={summary} label="Copy Rate Breakdown" />
        </ToolActionBar>
      </div>
    </ToolPageWrapper>
  );
}
