import React from 'react';
import { 
  Percent, 
  CreditCard, 
  ShieldAlert, 
  Clock, 
  Coins,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon
} from 'lucide-react';
import { formatINR, formatPercent, formatMonths } from '../utils/formatters';

export default function VitalMetrics({ metrics }) {
  const data = metrics || {
    savings_rate: 10,
    expense_ratio: 60,
    debt_to_income: 15,
    credit_utilization: 60,
    emergency_months: 3,
    cash_surplus: 20000
  };

  const getStatusBadge = (status, text) => {
    switch (status) {
      case "good":
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200"><CheckCircle2 className="w-3 h-3 text-emerald-600"/>{text}</span>;
      case "warning":
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200"><AlertTriangle className="w-3 h-3 text-amber-600"/>{text}</span>;
      case "critical":
      default:
        return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-200"><AlertOctagon className="w-3 h-3 text-rose-600"/>{text}</span>;
    }
  };

  const vitals = [
    {
      title: "Savings Rate",
      value: formatPercent(data.savings_rate),
      badge: data.savings_rate >= 20 ? getStatusBadge("good", "Healthy") : data.savings_rate >= 10 ? getStatusBadge("warning", "Moderate") : getStatusBadge("critical", "Low"),
      desc: `You save ${data.savings_rate}% of your income. Target: 15%–20%+`,
      icon: Percent
    },
    {
      title: "EMI Burden (DTI)",
      value: formatPercent(data.debt_to_income),
      badge: data.debt_to_income <= 20 ? getStatusBadge("good", "Optimal") : data.debt_to_income <= 35 ? getStatusBadge("warning", "Moderate") : getStatusBadge("critical", "Heavy"),
      desc: `Loan installments consume ${data.debt_to_income}% of income. Target: < 20%`,
      icon: CreditCard
    },
    {
      title: "Credit Utilization",
      value: formatPercent(data.credit_utilization),
      badge: data.credit_utilization <= 30 ? getStatusBadge("good", "Optimal") : data.credit_utilization <= 50 ? getStatusBadge("warning", "Elevated") : getStatusBadge("critical", "High Risk"),
      desc: `Card balance uses ${data.credit_utilization}% of limit. Target: < 30%`,
      icon: ShieldAlert
    },
    {
      title: "Emergency Coverage",
      value: formatMonths(data.emergency_months),
      badge: data.emergency_months >= 6 ? getStatusBadge("good", "Solid") : data.emergency_months >= 3 ? getStatusBadge("warning", "Fair") : getStatusBadge("critical", "Vulnerable"),
      desc: `Liquid savings cover ${data.emergency_months} mo of essentials. Target: 6 mo`,
      icon: Clock
    },
    {
      title: "Monthly Cash Surplus",
      value: formatINR(data.cash_surplus),
      badge: data.cash_surplus > 0 ? getStatusBadge("good", "Surplus") : getStatusBadge("critical", "Deficit"),
      desc: data.cash_surplus >= 0 ? "Discretionary cash remaining after all outflows" : "Expenses & EMIs exceed monthly income",
      icon: Coins
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Health Signals
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
            Financial Vital Signs
          </h3>
        </div>
        <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
          5 Core Pillars
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {vitals.map((v, idx) => {
          const Icon = v.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-slate-200/60 text-slate-700 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                {v.badge}
              </div>

              <div className="text-xs font-semibold text-slate-500 mb-1">{v.title}</div>
              <div className="text-xl font-extrabold text-slate-900 tracking-tight mb-2">
                {v.value}
              </div>
              <p className="text-[11px] text-slate-500 leading-tight">
                {v.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
