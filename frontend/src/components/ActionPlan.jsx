import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ArrowRight, 
  Flame, 
  PiggyBank, 
  TrendingDown, 
  ShieldCheck,
  Target
} from 'lucide-react';
import { formatINR } from '../utils/formatters';

export default function ActionPlan({ recommendations, profile, debtPlan }) {
  const [completedItems, setCompletedItems] = useState({});

  const p = profile || { essential_expenses: 30000 };
  const target6Mo = (p.essential_expenses || 30000) * 6;

  const defaultActions = [
    {
      id: "1",
      rank: 1,
      title: "Attack High-Interest Credit Card Debt",
      description: "Redirect ₹5,000/month toward your 36% APR credit card balance using the Debt Avalanche.",
      impact: "Debt-free ~5 months earlier & save ₹10,200+ in interest",
      icon: Flame,
      color: "bg-rose-500 text-white"
    },
    {
      id: "2",
      rank: 2,
      title: "Optimize Discretionary Spending",
      description: "Trim lifestyle dining and recurring subscriptions by ₹3,000–₹5,000/month.",
      impact: "Frees up ₹48,000–₹60,000 in annual discretionary capital",
      icon: TrendingDown,
      color: "bg-amber-500 text-white"
    },
    {
      id: "3",
      rank: 3,
      title: "Strengthen 6-Month Emergency Runway",
      description: `Target liquid reserves of ${formatINR(target6Mo)} (6 months of essential expenses).`,
      impact: "Protects against sudden job disruptions or emergency medical costs",
      icon: PiggyBank,
      color: "bg-emerald-500 text-white"
    }
  ];

  const toggleCheck = (id) => {
    setCompletedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(completedItems).filter(Boolean).length;
  const progressPct = Math.round((completedCount / defaultActions.length) * 100);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Actionable Prescriptions
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
            Your Next Best Moves
          </h3>
        </div>

        {/* Progress pill */}
        <div className="flex items-center gap-2.5">
          <div className="text-xs font-semibold text-slate-500">
            Progress: <strong className="text-slate-900">{completedCount}/{defaultActions.length} Completed</strong>
          </div>
          <div className="w-24 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Ranked Action List */}
      <div className="space-y-4">
        {defaultActions.map((action) => {
          const isDone = !!completedItems[action.id];
          const Icon = action.icon;

          return (
            <div
              key={action.id}
              onClick={() => toggleCheck(action.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isDone
                  ? "bg-slate-50 border-slate-200 opacity-60"
                  : "bg-white border-slate-200 hover:border-emerald-300 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-4">
                <button className="mt-0.5 text-slate-400 hover:text-emerald-600 transition flex-shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 fill-emerald-100" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-300" />
                  )}
                </button>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-slate-400">
                      STEP {action.rank}
                    </span>
                    <h4 className={`text-sm font-bold ${isDone ? "line-through text-slate-500" : "text-slate-900"}`}>
                      {action.title}
                    </h4>
                  </div>
                  
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {action.description}
                  </p>
                </div>
              </div>

              {/* Impact Tag */}
              <div className="sm:text-right flex-shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                  <Target className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Impact: {action.impact}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
