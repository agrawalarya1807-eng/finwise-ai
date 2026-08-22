import React, { useState, useEffect } from 'react';
import { Sliders, Sparkles, RotateCcw, Zap, TrendingUp } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export default function Simulator({ onSimulate, currentProfile }) {
  const [spendingCut, setSpendingCut] = useState(5000);
  const [extraDebtPay, setExtraDebtPay] = useState(5000);
  const [extraSavings, setExtraSavings] = useState(0);

  // Trigger simulation on slider change
  useEffect(() => {
    onSimulate({
      reduce_lifestyle_spending: spendingCut,
      extra_debt_payment: extraDebtPay,
      additional_savings: extraSavings
    });
  }, [spendingCut, extraDebtPay, extraSavings]);

  const applyPresetRiya = () => {
    setSpendingCut(5000);
    setExtraDebtPay(5000);
    setExtraSavings(0);
  };

  const applyPresetBalanced = () => {
    setSpendingCut(4000);
    setExtraDebtPay(2000);
    setExtraSavings(2000);
  };

  const resetSliders = () => {
    setSpendingCut(0);
    setExtraDebtPay(0);
    setExtraSavings(0);
  };

  return (
    <div id="simulator" className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      
      {/* Header & Quick Presets */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1 border border-emerald-200">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive What-If Engine</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            What If You Changed Your Habits?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Test hypothetical decisions and see how your score, interest, and savings transform in real-time.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={applyPresetRiya}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 transition active:scale-95"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>Riya's Fast-Track (-₹5k, +₹5k Debt)</span>
          </button>

          <button
            onClick={resetSliders}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-medium hover:bg-slate-100 transition"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 3 Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Slider 1: Reduce Lifestyle Spending */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-200 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">
              Reduce Lifestyle Spending
            </span>
            <span className="text-base font-extrabold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-lg">
              {formatINR(spendingCut)}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mb-4">
            Trim dining out, non-essential shopping & subscriptions
          </p>

          <input
            type="range"
            min="0"
            max="15000"
            step="500"
            value={spendingCut}
            onChange={(e) => setSpendingCut(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
          />

          <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-2">
            <span>₹0</span>
            <span>₹7,500</span>
            <span>₹15,000</span>
          </div>
        </div>

        {/* Slider 2: Extra Debt Payment */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-200 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">
              Extra Monthly Debt Payment
            </span>
            <span className="text-base font-extrabold text-rose-700 bg-rose-100/80 px-2.5 py-0.5 rounded-lg">
              {formatINR(extraDebtPay)}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mb-4">
            Accelerate Avalanche repayment onto 36% Credit Card
          </p>

          <input
            type="range"
            min="0"
            max="20000"
            step="1000"
            value={extraDebtPay}
            onChange={(e) => setExtraDebtPay(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
          />

          <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-2">
            <span>₹0</span>
            <span>₹10,000</span>
            <span>₹20,000</span>
          </div>
        </div>

        {/* Slider 3: Additional Monthly Savings */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-200 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">
              Additional Monthly Savings
            </span>
            <span className="text-base font-extrabold text-sky-700 bg-sky-100/80 px-2.5 py-0.5 rounded-lg">
              {formatINR(extraSavings)}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mb-4">
            Direct excess cash into liquid emergency buffer / SIPs
          </p>

          <input
            type="range"
            min="0"
            max="20000"
            step="1000"
            value={extraSavings}
            onChange={(e) => setExtraSavings(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
          />

          <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-2">
            <span>₹0</span>
            <span>₹10,000</span>
            <span>₹20,000</span>
          </div>
        </div>

      </div>

    </div>
  );
}
