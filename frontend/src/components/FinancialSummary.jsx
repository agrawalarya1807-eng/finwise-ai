import React from 'react';
import { Wallet, TrendingDown, PiggyBank, Landmark } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export default function FinancialSummary({ summary }) {
  const data = summary || {
    income: 80000,
    expenses: 48000,
    monthly_savings: 8000,
    total_debt: 180000
  };

  const cards = [
    {
      title: "Monthly Income",
      value: formatINR(data.income),
      subtitle: "Gross take-home",
      icon: Wallet,
      color: "text-slate-900",
      bgIcon: "bg-slate-100 text-slate-700",
      badge: "Inflow"
    },
    {
      title: "Monthly Expenses",
      value: formatINR(data.expenses),
      subtitle: "Living + lifestyle costs",
      icon: TrendingDown,
      color: "text-slate-900",
      bgIcon: "bg-rose-50 text-rose-600",
      badge: "Outflow"
    },
    {
      title: "Monthly Savings",
      value: formatINR(data.monthly_savings),
      subtitle: "Disciplined capital saved",
      icon: PiggyBank,
      color: "text-emerald-700",
      bgIcon: "bg-emerald-50 text-emerald-600",
      badge: "Growth"
    },
    {
      title: "Total Liabilities",
      value: formatINR(data.total_debt),
      subtitle: "Credit cards + loans",
      icon: Landmark,
      color: data.total_debt > 0 ? "text-rose-700" : "text-emerald-700",
      bgIcon: data.total_debt > 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600",
      badge: data.total_debt > 0 ? "Total Debt" : "Debt Free"
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((c, idx) => {
        const Icon = c.icon;
        return (
          <div
            key={idx}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-finwise hover:shadow-finwise-hover transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {c.title}
              </span>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.bgIcon}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <span className={`text-2xl font-extrabold tracking-tight ${c.color}`}>
                {c.value}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                {c.badge}
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-1 font-medium">
              {c.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
}
