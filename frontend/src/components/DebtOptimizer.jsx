import React from 'react';
import { 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  TrendingDown, 
  Calendar, 
  PartyPopper,
  ShieldCheck
} from 'lucide-react';
import { formatINR, formatMonths } from '../utils/formatters';

export default function DebtOptimizer({ debtPlan }) {
  const plan = debtPlan || {
    strategy: "Debt Avalanche",
    is_debt_free: false,
    priority: [
      { name: "Credit Card", balance: 60000, interest: 36, min_payment: 3000, priority: 1 },
      { name: "Personal Loan", balance: 120000, interest: 14, min_payment: 12000, priority: 2 }
    ],
    current_months: 14,
    optimized_months: 9,
    current_interest: 31200,
    optimized_interest: 21000,
    interest_saved: 10200,
    message: "By prioritizing your highest-interest debt first, you will save ₹10,200 in interest and become debt-free 5 months earlier!"
  };

  // Zero-debt experience
  if (plan.is_debt_free || (!plan.priority || plan.priority.length === 0)) {
    return (
      <div id="debt-plan" className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border border-emerald-200 shadow-finwise p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
          <PartyPopper className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
          You're Debt-Free! 🎉
        </h3>
        <p className="text-sm text-slate-600 max-w-lg mx-auto mb-6 leading-relaxed">
          You carry zero high-interest liabilities. Your next best financial focus is strengthening your 6-month emergency fund and investing your cash surplus for long-term compound wealth.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100/80 text-emerald-900 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Zero Debt Burden Status</span>
        </div>
      </div>
    );
  }

  const monthsSaved = Math.max(0, plan.current_months - plan.optimized_months);

  return (
    <div id="debt-plan" className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Algorithmic Optimization
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
            Your Smart Debt Strategy
          </h3>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-sm">
          <Flame className="w-4 h-4 text-amber-400" />
          <span>Strategy: {plan.strategy}</span>
        </div>
      </div>

      {/* Top Value Cards: Interest Saved & Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        
        {/* Interest Saved Hero Card */}
        <div className="md:col-span-1 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-lg shadow-emerald-700/20 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              Total Interest Saved
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 mb-2">
              {formatINR(plan.interest_saved)}
            </div>
            <p className="text-xs text-emerald-100 leading-relaxed">
              Money kept in your pocket rather than paid in finance charges to lenders.
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-emerald-500/50 flex items-center gap-2 text-xs font-semibold text-emerald-100">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Mathematically optimal payoff order</span>
          </div>
        </div>

        {/* Debt-Free Timeline Comparison Card */}
        <div className="md:col-span-2 bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Debt-Free Timeline Acceleration
            </span>
            <h4 className="text-lg font-bold text-slate-900 mt-1 mb-4">
              Become completely debt-free {monthsSaved} months faster!
            </h4>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200/80">
                <span className="text-xs font-semibold text-slate-400">Current Pace</span>
                <div className="text-2xl font-extrabold text-slate-700 mt-0.5">
                  {formatMonths(plan.current_months)}
                </div>
                <span className="text-[11px] text-slate-500">Total Interest: {formatINR(plan.current_interest)}</span>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-xs font-bold text-emerald-700">FinWise Avalanche</span>
                <div className="text-2xl font-extrabold text-emerald-800 mt-0.5">
                  {formatMonths(plan.optimized_months)}
                </div>
                <span className="text-[11px] text-emerald-700 font-semibold">Total Interest: {formatINR(plan.optimized_interest)}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600 font-medium">
            💡 {plan.message}
          </div>
        </div>

      </div>

      {/* Priority Debt Cascade List */}
      <div>
        <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <span>Target Payoff Cascade Order</span>
          <span className="text-xs text-slate-400 font-normal">(Highest APR first)</span>
        </h4>

        <div className="space-y-3">
          {plan.priority.map((debt, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                debt.priority === 1
                  ? "bg-rose-50/40 border-rose-200 shadow-sm"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-8 h-8 rounded-xl font-extrabold text-xs flex items-center justify-center flex-shrink-0 ${
                    debt.priority === 1
                      ? "bg-rose-500 text-white"
                      : "bg-slate-300 text-slate-700"
                  }`}
                >
                  #{debt.priority}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{debt.name}</span>
                    {debt.priority === 1 && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 border border-rose-200">
                        Attack First (Priority #1)
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Outstanding: <strong className="text-slate-800">{formatINR(debt.balance)}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 sm:text-right">
                <div>
                  <span className="text-[11px] text-slate-400 block font-semibold uppercase">APR Interest</span>
                  <span className={`text-sm font-extrabold ${debt.priority === 1 ? "text-rose-600" : "text-slate-800"}`}>
                    {debt.interest}% APR
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-semibold uppercase">Min Payment</span>
                  <span className="text-sm font-bold text-slate-800">
                    {formatINR(debt.min_payment)}/mo
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
