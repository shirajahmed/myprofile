'use client';
import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
} from '../../components/ToolUI';
import {
  calculateAge,
  calculateBMI,
  calculateCalories,
  calculateIdealBodyWeight,
  calculateTip,
  calculateLoan,
  calculateCompoundInterest,
  calculatePercentage,
  calculateDiscount,
  calculateGPA,
} from '../../utils/calculatorUtils';

const CalculatorModal = dynamic(() => import('../../components/CalculatorModal'), { ssr: false });

const calcPxToRem = (px, base = 16) => {
  const p = parseFloat(px);
  const b = parseFloat(base) || 16;
  if (isNaN(p)) return { error: 'Enter a valid pixel value' };
  return { pixels: `${p}px`, base: `${b}px`, rem: `${(p / b).toFixed(4)}rem`, em: `${(p / b).toFixed(4)}em` };
};

const calcAspectRatio = (w, h) => {
  const width = parseInt(w, 10);
  const height = parseInt(h, 10);
  if (!width || !height) return { error: 'Enter positive width and height' };
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const d = gcd(width, height);
  return { ratio: `${width / d}:${height / d}`, decimal: (width / height).toFixed(4), css: `aspect-ratio: ${width / d} / ${height / d};` };
};

const calcDataSize = (mb) => {
  const val = parseFloat(mb);
  if (isNaN(val) || val < 0) return { error: 'Enter a valid MB value' };
  return {
    bytes: (val * 1024 * 1024).toLocaleString(),
    kilobytes: `${(val * 1024).toFixed(2)} KB`,
    megabytes: `${val.toFixed(2)} MB`,
    gigabytes: `${(val / 1024).toFixed(4)} GB`,
  };
};

const CATEGORIES = [
  {
    id: 'dev',
    heading: '💻 Developer Calculators',
    items: [
      { title: 'PX ↔ REM Converter', onSubmit: (d) => calcPxToRem(d.px, d.base), inputs: [{ label: 'Pixels (px)', name: 'px', type: 'number', placeholder: '24' }, { label: 'Base Font (px)', name: 'base', type: 'number', placeholder: '16' }] },
      { title: 'Aspect Ratio Calculator', onSubmit: (d) => calcAspectRatio(d.w, d.h), inputs: [{ label: 'Width (px)', name: 'w', type: 'number', placeholder: '1920' }, { label: 'Height (px)', name: 'h', type: 'number', placeholder: '1080' }] },
      { title: 'Data Size Converter (MB)', onSubmit: (d) => calcDataSize(d.mb), inputs: [{ label: 'Megabytes (MB)', name: 'mb', type: 'number', placeholder: '10' }] },
    ],
  },
  {
    id: 'health',
    heading: '🏥 Health Calculators',
    items: [
      { title: 'Age Calculator', onSubmit: (d) => calculateAge(d.birthDate), inputs: [{ label: 'Birth Date', name: 'birthDate', type: 'date' }] },
      { title: 'BMI Calculator', onSubmit: (d) => calculateBMI(d.weight, d.height), inputs: [{ label: 'Weight (kg)', name: 'weight', type: 'number', placeholder: '70' }, { label: 'Height (cm)', name: 'height', type: 'number', placeholder: '175' }] },
      { title: 'Calorie Calculator', onSubmit: (d) => calculateCalories(d.age, d.gender, d.weight, d.height, d.activityLevel), inputs: [{ label: 'Age', name: 'age', type: 'number', placeholder: '25' }, { label: 'Gender', name: 'gender', type: 'select', options: ['male', 'female'] }, { label: 'Weight (kg)', name: 'weight', type: 'number', placeholder: '70' }, { label: 'Height (cm)', name: 'height', type: 'number', placeholder: '175' }, { label: 'Activity Level', name: 'activityLevel', type: 'select', options: [{ value: 1.2, label: 'Sedentary' }, { value: 1.375, label: 'Light' }, { value: 1.55, label: 'Moderate' }, { value: 1.725, label: 'Very Active' }] }] },
      { title: 'Ideal Body Weight', onSubmit: (d) => calculateIdealBodyWeight(d.height, d.gender), inputs: [{ label: 'Height (cm)', name: 'height', type: 'number', placeholder: '175' }, { label: 'Gender', name: 'gender', type: 'select', options: ['male', 'female'] }] },
    ],
  },
  {
    id: 'finance',
    heading: '💰 Finance Calculators',
    items: [
      { title: 'Tip Calculator', onSubmit: (d) => calculateTip(d.billAmount, d.tipPercentage, d.numberOfPeople), inputs: [{ label: 'Bill Amount', name: 'billAmount', type: 'number', placeholder: '100' }, { label: 'Tip (%)', name: 'tipPercentage', type: 'number', placeholder: '15' }, { label: 'People', name: 'numberOfPeople', type: 'number', placeholder: '1' }] },
      { title: 'Loan Calculator', onSubmit: (d) => calculateLoan(d.principal, d.rate, d.years), inputs: [{ label: 'Loan Amount', name: 'principal', type: 'number', placeholder: '10000' }, { label: 'Rate (%)', name: 'rate', type: 'number', placeholder: '5' }, { label: 'Years', name: 'years', type: 'number', placeholder: '5' }] },
      { title: 'Compound Interest', onSubmit: (d) => calculateCompoundInterest(d.principal, d.rate, d.time, d.compound), inputs: [{ label: 'Principal', name: 'principal', type: 'number', placeholder: '1000' }, { label: 'Rate (%)', name: 'rate', type: 'number', placeholder: '5' }, { label: 'Years', name: 'time', type: 'number', placeholder: '10' }, { label: 'Frequency', name: 'compound', type: 'select', options: [{ value: 1, label: 'Annually' }, { value: 4, label: 'Quarterly' }, { value: 12, label: 'Monthly' }] }] },
      { title: 'Discount Calculator', onSubmit: (d) => calculateDiscount(d.originalPrice, d.discountPercentage), inputs: [{ label: 'Original Price', name: 'originalPrice', type: 'number', placeholder: '100' }, { label: 'Discount (%)', name: 'discountPercentage', type: 'number', placeholder: '20' }] },
    ],
  },
  {
    id: 'math',
    heading: '📐 Math & Academic',
    items: [
      { title: 'Percentage Calculator', onSubmit: (d) => calculatePercentage(d.value, d.total), inputs: [{ label: 'Value', name: 'value', type: 'number', placeholder: '25' }, { label: 'Total', name: 'total', type: 'number', placeholder: '100' }] },
      { title: 'GPA Calculator', onSubmit: (d) => calculateGPA(d.grades), inputs: [{ label: 'Grades (comma-separated)', name: 'grades', type: 'text', placeholder: '4.0, 3.7, 3.3' }] },
    ],
  },
];

export default function Calculators() {
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');
  const [activeModal, setActiveModal] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('dev-calc-history');
      if (saved) setHistory(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const recordHistory = (title, res) => {
    if (!res || res.error) return;
    setHistory((prev) => {
      const next = [{ title, summary: Object.entries(res).slice(0, 2).map(([k, v]) => `${k}: ${v}`).join(' • '), ts: new Date().toLocaleTimeString() }, ...prev].slice(0, 8);
      try { localStorage.setItem('dev-calc-history', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const visibleCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.filter((c) => activeCat === 'all' || c.id === activeCat)
      .map((c) => ({ ...c, items: c.items.filter((i) => !q || i.title.toLowerCase().includes(q)) }))
      .filter((c) => c.items.length > 0);
  }, [activeCat, query]);

  return (
    <ToolPageWrapper
      title="🧮 Developer & Utility Calculators"
      description="Filterable calculators for CSS/dev math, health, finance, and academics with history"
    >
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <ToolTabs
            items={[
              { id: 'all', label: 'All' },
              { id: 'dev', label: 'Dev' },
              { id: 'health', label: 'Health' },
              { id: 'finance', label: 'Finance' },
              { id: 'math', label: 'Math' },
            ]}
            active={activeCat}
            onChange={setActiveCat}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators..."
            className={`${TOOL_INPUT_CLASS} sm:w-60`}
          />
        </div>

        <div className="space-y-4">
          {visibleCategories.map((cat) => (
            <div key={cat.id} className={TOOL_PANEL_CLASS}>
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3 border-b border-gray-200/80 dark:border-gray-700/80 pb-2">
                {cat.heading}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cat.items.map((calc) => (
                  <button
                    key={calc.title}
                    type="button"
                    onClick={() =>
                      setActiveModal({
                        ...calc,
                        wrappedSubmit: (data) => {
                          const res = calc.onSubmit(data);
                          recordHistory(calc.title, res);
                          return res;
                        },
                      })
                    }
                    className="p-3.5 bg-white dark:bg-gray-900/70 hover:bg-[#7c3aed] text-gray-800 dark:text-gray-200 hover:text-white border border-gray-200 dark:border-gray-700 hover:border-transparent rounded-xl transition-all shadow-sm hover:shadow-md font-medium text-sm text-center"
                  >
                    {calc.title}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {history.length > 0 && (
          <div className={TOOL_PANEL_CLASS}>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2.5">Recent Calculations</h3>
            <div className="space-y-1.5 text-xs">
              {history.map((h, i) => (
                <div key={i} className="flex flex-wrap justify-between gap-2 px-3 py-2 bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{h.title}</span>
                  <span className="font-mono text-[#7c3aed] dark:text-[#a78bfa]">{h.summary}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <ToolActionBar>
          <ToolButton
            variant="secondary"
            onClick={() => {
              setHistory([]);
              try { localStorage.removeItem('dev-calc-history'); } catch {}
            }}
            disabled={history.length === 0}
          >
            Clear History
          </ToolButton>
        </ToolActionBar>
      </div>

      {activeModal && (
        <CalculatorModal
          title={activeModal.title}
          inputs={activeModal.inputs}
          onSubmit={activeModal.wrappedSubmit}
          onClose={() => setActiveModal(null)}
        />
      )}
    </ToolPageWrapper>
  );
}
