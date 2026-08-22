import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { TrendingUp, Sparkles } from 'lucide-react';
import { formatCompactINR, formatINR } from '../utils/formatters';

export default function ProjectionChart({ projectionData }) {
  const defaultPoints = [
    { label: "Now", current_net_worth: -90000, optimized_net_worth: -90000, current_savings: 90000, optimized_savings: 90000 },
    { label: "3 Mo", current_net_worth: -45000, optimized_net_worth: -10000, current_savings: 114000, optimized_savings: 129000 },
    { label: "6 Mo", current_net_worth: 2000, optimized_net_worth: 75000, current_savings: 138000, optimized_savings: 168000 },
    { label: "9 Mo", current_net_worth: 51000, optimized_net_worth: 160000, current_savings: 162000, optimized_savings: 207000 },
    { label: "12 Mo", current_net_worth: 102000, optimized_net_worth: 245000, current_savings: 186000, optimized_savings: 246000 },
  ];

  const points = (projectionData && projectionData.points) || defaultPoints;
  const summaryText = (projectionData && projectionData.summary_text) || "Small changes today create compounding differences over time.";

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3.5 rounded-2xl shadow-xl text-xs border border-slate-700">
          <p className="font-bold text-slate-300 mb-1.5">{label} Milestone</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-emerald-400 font-bold">FinWise Plan:</span>
              <span className="font-extrabold">{formatINR(payload[0]?.value)}</span>
            </div>
            {payload[1] && (
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-400 font-medium">Current Path:</span>
                <span className="font-semibold">{formatINR(payload[1]?.value)}</span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            12-Month Net Worth Outlook
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
            Your Financial Trajectory
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Net Financial Position (Liquid Savings minus Remaining Liabilities) over time.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-slate-400 rounded-full" />
            <span>Current Path</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
            <span className="w-3 h-1 bg-emerald-500 rounded-full" />
            <span>FinWise Plan</span>
          </div>
        </div>
      </div>

      {/* Line Chart */}
      <div className="h-72 sm:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis 
              dataKey="label" 
              stroke="#94a3b8" 
              fontSize={12} 
              tickLine={false}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => formatCompactINR(val)}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* FinWise Plan Line */}
            <Line
              type="monotone"
              dataKey="optimized_net_worth"
              name="FinWise Plan"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#ffffff' }}
              activeDot={{ r: 6, fill: '#10b981' }}
            />

            {/* Current Path Line */}
            <Line
              type="monotone"
              dataKey="current_net_worth"
              name="Current Path"
              stroke="#94a3b8"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ r: 3, fill: '#94a3b8' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Subtitle Banner */}
      <div className="mt-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/70 flex items-start gap-2.5 text-xs text-emerald-900 font-medium">
        <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Insight: </span>
          {summaryText}
        </div>
      </div>

    </div>
  );
}
