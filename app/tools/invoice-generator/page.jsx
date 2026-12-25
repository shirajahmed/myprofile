'use client';
import { useMemo, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_LABEL_CLASS,
  TOOL_INPUT_CLASS,
  TOOL_PANEL_CLASS,
  ToolButton,
  ToolActionBar,
  CopyButton,
} from '../../components/ToolUI';

export default function InvoiceGeneratorPage() {
  const [currency, setCurrency] = useState('INR');
  const [invoiceNo, setInvoiceNo] = useState('INV-2026-001');
  const [fromName, setFromName] = useState('Shiraj Ahmed Laskar');
  const [clientName, setClientName] = useState('Acme Technologies');
  const [dueDate, setDueDate] = useState(() => new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
  const [taxRate, setTaxRate] = useState(18);
  const [discount, setDiscount] = useState(0);
  const [items, setItems] = useState([
    { desc: 'Next.js Web App Development', qty: 1, rate: 45000 },
    { desc: 'Shopify Theme Customization', qty: 1, rate: 15000 },
  ]);

  const symbol = currency === 'INR' ? '₹' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : '$';

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
    const afterDiscount = Math.max(0, subtotal - (Number(discount) || 0));
    const tax = (afterDiscount * (Number(taxRate) || 0)) / 100;
    const grandTotal = afterDiscount + tax;
    return { subtotal, tax, grandTotal };
  }, [items, taxRate, discount]);

  const updateItem = (idx, field, val) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: val } : it)));
  };

  const summaryText = `Invoice: ${invoiceNo}\nFrom: ${fromName}\nBill To: ${clientName}\nDue: ${dueDate}\n\n${items
    .map((it) => `- ${it.desc}: ${it.qty} × ${symbol}${it.rate} = ${symbol}${((it.qty || 0) * (it.rate || 0)).toFixed(2)}`)
    .join('\n')}\n\nSubtotal: ${symbol}${totals.subtotal.toFixed(2)}\nTax (${taxRate}%): ${symbol}${totals.tax.toFixed(2)}\nTotal: ${symbol}${totals.grandTotal.toFixed(2)}`;

  return (
    <ToolPageWrapper
      title="🧾 Invoice & Estimate Generator"
      description="Create clean freelance invoices with line items, GST/tax %, discounts, and Print-to-PDF export"
    >
      <div className="space-y-5">
        <div className={`${TOOL_PANEL_CLASS} grid sm:grid-cols-2 lg:grid-cols-5 gap-3 print:hidden`}>
          <div>
            <label className={TOOL_LABEL_CLASS}>Invoice #</label>
            <input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} className={`${TOOL_INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>From (Your Name)</label>
            <input value={fromName} onChange={(e) => setFromName(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Bill To (Client)</label>
            <input value={clientName} onChange={(e) => setClientName(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={TOOL_INPUT_CLASS} />
          </div>
          <div>
            <label className={TOOL_LABEL_CLASS}>Currency</label>
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={TOOL_INPUT_CLASS}>
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
        </div>

        <div className={`${TOOL_PANEL_CLASS} space-y-3 print:hidden`}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Line Items</h2>
            <ToolButton size="sm" onClick={() => setItems((p) => [...p, { desc: '', qty: 1, rate: 0 }])}>
              + Add Item
            </ToolButton>
          </div>
          <div className="space-y-2">
            {items.map((it, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  value={it.desc}
                  onChange={(e) => updateItem(idx, 'desc', e.target.value)}
                  placeholder="Service description"
                  className={`${TOOL_INPUT_CLASS} sm:col-span-6`}
                />
                <input
                  type="number"
                  min="1"
                  value={it.qty}
                  onChange={(e) => updateItem(idx, 'qty', Number(e.target.value))}
                  placeholder="Qty"
                  className={`${TOOL_INPUT_CLASS} sm:col-span-2 font-mono`}
                />
                <input
                  type="number"
                  min="0"
                  value={it.rate}
                  onChange={(e) => updateItem(idx, 'rate', Number(e.target.value))}
                  placeholder="Rate"
                  className={`${TOOL_INPUT_CLASS} sm:col-span-3 font-mono`}
                />
                <ToolButton size="sm" variant="secondary" onClick={() => setItems((p) => p.filter((_, i) => i !== idx))}>
                  ✕
                </ToolButton>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
            <div>
              <label className={TOOL_LABEL_CLASS}>Tax / GST (%)</label>
              <input type="number" min="0" max="100" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
            </div>
            <div>
              <label className={TOOL_LABEL_CLASS}>Discount ({symbol})</label>
              <input type="number" min="0" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className={`${TOOL_INPUT_CLASS} font-mono`} />
            </div>
          </div>
        </div>

        {/* Printable Invoice Preview */}
        <div className="bg-white text-gray-900 rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap justify-between gap-4 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-[#7c3aed]">INVOICE</h2>
              <p className="font-mono text-xs text-gray-500 mt-1">{invoiceNo}</p>
            </div>
            <div className="text-sm sm:text-right">
              <div className="font-semibold">{fromName}</div>
              <div className="text-gray-500 text-xs mt-1">Due: {dueDate}</div>
            </div>
          </div>

          <div className="text-sm">
            <span className="text-xs uppercase font-semibold text-gray-400">Bill To</span>
            <div className="font-semibold text-base">{clientName || 'Client Name'}</div>
          </div>

          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-xs uppercase text-gray-500 text-left">
                <th className="py-2">Description</th>
                <th className="py-2 text-right">Qty</th>
                <th className="py-2 text-right">Rate</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="py-2.5">{it.desc || 'Item'}</td>
                  <td className="py-2.5 text-right font-mono">{it.qty}</td>
                  <td className="py-2.5 text-right font-mono">{symbol}{(Number(it.rate) || 0).toLocaleString()}</td>
                  <td className="py-2.5 text-right font-mono font-semibold">{symbol}{((Number(it.qty) || 0) * (Number(it.rate) || 0)).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="ml-auto max-w-xs space-y-1.5 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="font-mono">{symbol}{totals.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
            {discount > 0 && <div className="flex justify-between"><span className="text-gray-500">Discount</span><span className="font-mono">-{symbol}{Number(discount).toFixed(2)}</span></div>}
            <div className="flex justify-between"><span className="text-gray-500">Tax ({taxRate}%)</span><span className="font-mono">{symbol}{totals.tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span></div>
            <div className="flex justify-between pt-2 border-t border-gray-200 text-base font-bold text-[#7c3aed]">
              <span>Total</span>
              <span className="font-mono">{symbol}{totals.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        <div className="print:hidden">
          <ToolActionBar>
            <ToolButton onClick={() => window.print()}>🖨️ Print / Save PDF</ToolButton>
            <CopyButton text={summaryText} label="Copy Summary" />
          </ToolActionBar>
        </div>
      </div>
    </ToolPageWrapper>
  );
}
