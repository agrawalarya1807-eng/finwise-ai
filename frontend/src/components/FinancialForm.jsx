import React, { useState } from 'react';
import { 
  Wallet, 
  PiggyBank, 
  CreditCard, 
  Landmark, 
  ArrowRight, 
  RotateCcw, 
  Zap, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { RIYA_DEMO_PROFILE, BLANK_PROFILE } from '../data/demoData';

export default function FinancialForm({ onAnalyze, isLoading }) {
  const [formData, setFormData] = useState(RIYA_DEMO_PROFILE);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    const numVal = value === "" ? "" : Number(value);
    setFormData(prev => ({ ...prev, [field]: numVal }));
    
    // Clear error for field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleUseDemo = () => {
    setFormData(RIYA_DEMO_PROFILE);
    setErrors({});
  };

  const handleReset = () => {
    setFormData(BLANK_PROFILE);
    setErrors({});
  };

  const validate = () => {
    const errs = {};
    if (!formData.income || Number(formData.income) <= 0) {
      errs.income = "Monthly income must be greater than zero.";
    }
    if (Number(formData.essential_expenses) < 0) {
      errs.essential_expenses = "Cannot be negative.";
    }
    if (Number(formData.lifestyle_expenses) < 0) {
      errs.lifestyle_expenses = "Cannot be negative.";
    }
    if (Number(formData.current_savings) < 0) {
      errs.current_savings = "Cannot be negative.";
    }
    if (Number(formData.credit_card_debt) < 0) {
      errs.credit_card_debt = "Cannot be negative.";
    }
    if (Number(formData.loan_balance) < 0) {
      errs.loan_balance = "Cannot be negative.";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAnalyze(formData);
  };

  return (
    <section id="financial-form" className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Quick Fill Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              Input Profile
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Let's understand your finances
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Enter your monthly numbers below or load a demo profile to see FinWise in action.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleUseDemo}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-semibold border border-emerald-200 transition active:scale-95 shadow-sm"
            >
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>Use Demo Profile (Riya)</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-medium transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* The Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1: Monthly Cash Flow */}
            <div className="bg-slate-50/70 p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Monthly Cash Flow</h3>
                  <p className="text-xs text-slate-500">Income, essentials, and lifestyle spending</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Monthly Take-Home Income (₹) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                    <input
                      type="number"
                      min="0"
                      step="100"
                      value={formData.income}
                      onChange={(e) => handleChange("income", e.target.value)}
                      placeholder="e.g. 80000"
                      className={`w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border ${errors.income ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-200'} text-sm text-slate-900 font-medium focus:outline-none focus:ring-2 transition`}
                    />
                  </div>
                  {errors.income && <p className="text-xs text-rose-600 mt-1">{errors.income}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Essential Expenses (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                      <input
                        type="number"
                        min="0"
                        value={formData.essential_expenses}
                        onChange={(e) => handleChange("essential_expenses", e.target.value)}
                        placeholder="e.g. 30000"
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Rent, groceries, utilities</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Lifestyle Expenses (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                      <input
                        type="number"
                        min="0"
                        value={formData.lifestyle_expenses}
                        onChange={(e) => handleChange("lifestyle_expenses", e.target.value)}
                        placeholder="e.g. 18000"
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Dining, shopping, subs</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Monthly Savings (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                    <input
                      type="number"
                      min="0"
                      value={formData.monthly_savings}
                      onChange={(e) => handleChange("monthly_savings", e.target.value)}
                      placeholder="e.g. 8000"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Recurring monthly savings or SIPs</p>
                </div>
              </div>
            </div>

            {/* Card 2: Liquid Savings & Emergency Fund */}
            <div className="bg-slate-50/70 p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <PiggyBank className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Savings & Emergency Buffer</h3>
                  <p className="text-xs text-slate-500">Current liquid savings balance</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Current Liquid Savings (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                    <input
                      type="number"
                      min="0"
                      value={formData.current_savings}
                      onChange={(e) => handleChange("current_savings", e.target.value)}
                      placeholder="e.g. 90000"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Savings accounts, liquid mutual funds, sweep FDs</p>
                </div>

                <div className="p-4 bg-teal-50/60 rounded-xl border border-teal-100/80 text-xs text-teal-800">
                  <span className="font-semibold">💡 Why this matters:</span> Your emergency runway is measured by how many months of essential expenses your liquid savings can sustain during sudden disruptions.
                </div>
              </div>
            </div>

            {/* Card 3: Credit Card Exposure */}
            <div className="bg-slate-50/70 p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Credit Card Debt & Utilization</h3>
                  <p className="text-xs text-slate-500">Revolving credit balance and APR</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Outstanding Balance (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                      <input
                        type="number"
                        min="0"
                        value={formData.credit_card_debt}
                        onChange={(e) => handleChange("credit_card_debt", e.target.value)}
                        placeholder="e.g. 60000"
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Total Credit Limit (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                      <input
                        type="number"
                        min="0"
                        value={formData.credit_limit}
                        onChange={(e) => handleChange("credit_limit", e.target.value)}
                        placeholder="e.g. 100000"
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Credit Card APR (%)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={formData.credit_card_interest}
                      onChange={(e) => handleChange("credit_card_interest", e.target.value)}
                      placeholder="e.g. 36"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                    />
                    <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 text-sm font-medium">%</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Typical Indian credit card APR is 36%–42% per year</p>
                </div>
              </div>
            </div>

            {/* Card 4: Loans & EMIs */}
            <div className="bg-slate-50/70 p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
                  <Landmark className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Loans & Monthly EMI</h3>
                  <p className="text-xs text-slate-500">Personal loans, auto loans, or education loans</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Loan Outstanding (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                      <input
                        type="number"
                        min="0"
                        value={formData.loan_balance}
                        onChange={(e) => handleChange("loan_balance", e.target.value)}
                        placeholder="e.g. 120000"
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Loan APR (%)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.5"
                        value={formData.loan_interest}
                        onChange={(e) => handleChange("loan_interest", e.target.value)}
                        placeholder="e.g. 14"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                      />
                      <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 text-sm font-medium">%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Monthly Loan EMI (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm font-medium">₹</span>
                    <input
                      type="number"
                      min="0"
                      value={formData.emi}
                      onChange={(e) => handleChange("emi", e.target.value)}
                      placeholder="e.g. 12000"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Total monthly EMI installment for loans</p>
                </div>
              </div>
            </div>

          </div>

          {/* Submit Action Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-base font-bold px-10 py-4 rounded-2xl shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all active:scale-95 disabled:opacity-50"
            >
              <span>{isLoading ? "Analyzing Financial Health..." : "Analyze My Finances"}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}
