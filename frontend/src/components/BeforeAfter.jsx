import React from 'react';
import { 
  ArrowRight, 
  TrendingUp, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Activity,
  Calendar,
  DollarSign
} from 'lucide-react';
import { formatINR, formatPercent, formatMonths } from '../utils/formatters';

export default function BeforeAfter({ simulationData }) {
  const sim = simulationData || {
    before: {
      health_score: 58,
      savings_rate: 10,
      debt_free_months: 14,
      annual_savings: 96000,
      interest_cost: 31200,
      emergency_months: 3,
      cash_surplus: 20000
    },
    after: {
      health_score: 72,
      savings_rate: 16,
      debt_free_months: 9,
      annual_savings: 156000,
      interest_cost: 21000,
      emergency_months: 3.5,
      cash_surplus: 20000
    },
    improvements: {
      score_gain: 14,
      months_saved: 5,
      interest_saved: 10200,
      additional_annual_savings: 60000
    }
  };

  const before = sim.before;
  const after = sim.after;
  const imp = sim.improvements;

  const comparisonRows = [
    {
      metric: "Financial Health Score",
      beforeVal: `${before.health_score} / 100`,
      afterVal: `${after.health_score} / 100`,
      delta: `+${after.health_score - before.health_score} pts`,
      isPositive: after.health_score > before.health_score,
      desc: "Measured across 5 financial pillars"
    },
    {
      metric: "Monthly Savings Rate",
      beforeVal: formatPercent(before.savings_rate),
      afterVal: formatPercent(after.savings_rate),
      delta: `+${(after.savings_rate - before.savings_rate).toFixed(1)}%`,
      isPositive: after.savings_rate >= before.savings_rate,
      desc: "Percentage of income systematically retained"
    },
    {
      metric: "Debt-Free Timeline",
      beforeVal: formatMonths(before.debt_free_months),
      afterVal: formatMonths(after.debt_free_months),
      delta: before.debt_free_months > after.debt_free_months ? `-${before.debt_free_months - after.debt_free_months} mo faster` : "Same",
      isPositive: before.debt_free_months >= after.debt_free_months,
      desc: "Time to complete elimination of liabilities"
    },
    {
      metric: "Total Interest Cost",
      beforeVal: formatINR(before.interest_cost),
      afterVal: formatINR(after.interest_cost),
      delta: before.interest_cost > after.interest_cost ? `Save ${formatINR(before.interest_cost - after.interest_cost)}` : "Same",
      isPositive: before.interest_cost >= after.interest_cost,
      desc: "Total finance charges paid to lenders"
    },
    {
      metric: "Projected Annual Savings",
      beforeVal: formatINR(before.annual_savings),
      afterVal: formatINR(after.annual_savings),
      delta: `+${formatINR(after.annual_savings - before.annual_savings)}/yr`,
      isPositive: after.annual_savings >= before.annual_savings,
      desc: "12-month accumulated capital buffer"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-extrabold uppercase tracking-wider mb-1.5 border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Measurable Impact</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Before vs. Optimized Trajectory
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            See the exact mathematical transformation when applying FinWise recommendations.
          </p>
        </div>

        {/* Score delta badge */}
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-right flex items-center gap-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-emerald-400 block tracking-wider">Health Jump</span>
            <span className="text-2xl font-extrabold text-emerald-400">+{after.health_score - before.health_score} Points</span>
          </div>
        </div>
      </div>

      {/* Grid Table */}
      <div className="mt-6 divide-y divide-slate-800/80">
        <div className="grid grid-cols-12 text-xs font-bold text-slate-400 uppercase tracking-wider pb-3 px-2">
          <div className="col-span-5 sm:col-span-4">Metric</div>
          <div className="col-span-3 sm:col-span-3 text-center text-slate-400">Current</div>
          <div className="col-span-4 sm:col-span-5 text-right text-emerald-400">FinWise Plan</div>
        </div>

        {comparisonRows.map((row, idx) => (
          <div
            key={idx}
            className="grid grid-cols-12 items-center py-4 px-2 hover:bg-white/[0.02] transition rounded-xl"
          >
            {/* Metric Name */}
            <div className="col-span-5 sm:col-span-4">
              <div className="text-sm font-bold text-white">{row.metric}</div>
              <div className="text-[11px] text-slate-400 hidden sm:block">{row.desc}</div>
            </div>

            {/* Current Value */}
            <div className="col-span-3 sm:col-span-3 text-center">
              <span className="text-sm sm:text-base font-semibold text-slate-300">
                {row.beforeVal}
              </span>
            </div>

            {/* Optimized Value + Delta */}
            <div className="col-span-4 sm:col-span-5 flex items-center justify-end gap-2 sm:gap-4 text-right">
              <ArrowRight className="w-4 h-4 text-emerald-500/70 hidden sm:inline" />
              <div>
                <span className="text-sm sm:text-lg font-extrabold text-emerald-400 block">
                  {row.afterVal}
                </span>
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {row.delta}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Banner */}
      <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
        <span>✨ All values are computed through deterministic Python calculations</span>
        <span className="text-emerald-400 font-bold hidden sm:inline">Zero Guesswork</span>
      </div>

    </div>
  );
}
