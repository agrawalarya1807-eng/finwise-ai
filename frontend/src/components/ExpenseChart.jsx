import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatINR, formatPercent } from '../utils/formatters';

const COLORS = [
  '#0284c7', // Essentials - Sky Blue
  '#f59e0b', // Lifestyle - Amber
  '#10b981', // Savings - Emerald
  '#ef4444', // Debt/EMI - Rose
  '#8b5cf6', // Unallocated Cash - Purple
];

export default function ExpenseChart({ profile, metrics }) {
  const p = profile || {
    income: 80000,
    essential_expenses: 30000,
    lifestyle_expenses: 18000,
    monthly_savings: 8000,
    emi: 12000
  };

  const totalInflow = p.income || 80000;
  const remainingCash = Math.max(0, totalInflow - p.essential_expenses - p.lifestyle_expenses - p.monthly_savings - p.emi);

  const data = [
    { name: 'Essential Needs', value: p.essential_expenses, color: '#0284c7' },
    { name: 'Lifestyle Wants', value: p.lifestyle_expenses, color: '#f59e0b' },
    { name: 'Monthly Savings', value: p.monthly_savings, color: '#10b981' },
    { name: 'Loan EMIs / Debt', value: p.emi, color: '#ef4444' },
  ];

  if (remainingCash > 0) {
    data.push({ name: 'Free Cash Surplus', value: remainingCash, color: '#14b8a6' });
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0];
      const pct = ((item.value / totalInflow) * 100).toFixed(1);
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs">
          <p className="font-bold">{item.name}</p>
          <p className="text-emerald-400 font-extrabold text-sm">{formatINR(item.value)}</p>
          <p className="text-slate-300 text-[11px]">{pct}% of Monthly Income</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Cash Outflow Breakdown
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
            Where Your Money Goes
          </h3>
        </div>
        <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
          Total: {formatINR(totalInflow)}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Donut Chart */}
        <div className="lg:col-span-7 h-64 sm:h-72 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text in Donut */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Monthly Inflow
            </span>
            <span className="text-lg font-extrabold text-slate-900">
              {formatINR(totalInflow)}
            </span>
          </div>
        </div>

        {/* Legend & Breakdown List */}
        <div className="lg:col-span-5 space-y-2.5">
          {data.map((item, idx) => {
            const pct = ((item.value / totalInflow) * 100).toFixed(0);
            return (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs font-semibold text-slate-700">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-slate-900">{formatINR(item.value)}</span>
                  <span className="text-[10px] font-semibold text-slate-400 ml-1.5">({pct}%)</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
