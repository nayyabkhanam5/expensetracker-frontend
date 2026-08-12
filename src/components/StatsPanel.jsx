import React from 'react';

const categoryMeta = {
  food: { label: 'Food & Dining', icon: '🍔', color: '#10B981', bg: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' },
  transport: { label: 'Transport', icon: '🚗', color: '#3B82F6', bg: 'bg-blue-500', text: 'text-blue-600 dark:text-blue-400' },
  shopping: { label: 'Shopping', icon: '🛍️', color: '#8B5CF6', bg: 'bg-purple-500', text: 'text-purple-600 dark:text-purple-400' },
  utilities: { label: 'Utilities & Bills', icon: '💡', color: '#F59E0B', bg: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400' },
  health: { label: 'Health & Medical', icon: '🩺', color: '#F43F5E', bg: 'bg-rose-500', text: 'text-rose-600 dark:text-rose-400' },
  other: { label: 'Other', icon: '🏷️', color: '#64748B', bg: 'bg-slate-500', text: 'text-slate-600 dark:text-slate-400' },
};

function StatsPanel({ stats }) {
  if (!stats) return null;

  const { totalExpenses, totalAmount, byCategory, highestExpense, lowestExpense } = stats;
  const categories = Object.entries(byCategory || {});

  // Calculate SVG Donut chart segments
  let cumulativePercent = 0;
  const donutSegments = categories.map(([category, data]) => {
    const percent = totalAmount > 0 ? (data.total / totalAmount) * 100 : 0;
    const startAngle = (cumulativePercent / 100) * 360;
    cumulativePercent += percent;
    const meta = categoryMeta[category] || categoryMeta.other;
    return {
      category,
      label: meta.label,
      icon: meta.icon,
      count: data.count,
      total: data.total,
      percent: percent.toFixed(1),
      color: meta.color,
      bgColor: meta.bg,
      startAngle,
    };
  });

  return (
    <div className="space-y-6">
      {/* Quick Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span className="p-1 rounded-lg bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400">📊</span>
            Total Spent
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            PKR {totalAmount.toLocaleString()}
          </p>
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span className="p-1 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">🧾</span>
            Transactions
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {totalExpenses} <span className="text-xs font-normal text-slate-400">items</span>
          </p>
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span className="p-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400">📈</span>
            Highest Expense
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
            {highestExpense ? `${highestExpense.title}` : 'None'}
          </p>
          {highestExpense && (
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              PKR {highestExpense.amount.toLocaleString()}
            </p>
          )}
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span className="p-1 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">📉</span>
            Lowest Expense
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
            {lowestExpense ? `${lowestExpense.title}` : 'None'}
          </p>
          {lowestExpense && (
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              PKR {lowestExpense.amount.toLocaleString()}
            </p>
          )}
        </div>
      </div>

      {/* Donut & Breakdown Card */}
      {categories.length > 0 && (
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Expenses Breakdown</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Category spending distribution</p>
            </div>
            <span className="px-3 py-1 bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-xs font-semibold rounded-full">
              {categories.length} Categories
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-around gap-6">
            {/* Donut SVG Chart */}
            <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-100 dark:text-slate-700"
                  strokeWidth="3.8"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {donutSegments.map((seg, i) => {
                  const dashArray = `${seg.percent} ${100 - seg.percent}`;
                  const offset = donutSegments
                    .slice(0, i)
                    .reduce((acc, curr) => acc + Number(curr.percent), 0);
                  return (
                    <circle
                      key={seg.category}
                      stroke={seg.color}
                      strokeWidth="4"
                      strokeDasharray={dashArray}
                      strokeDashoffset={`-${offset}`}
                      fill="none"
                      cx="18"
                      cy="18"
                      r="15.9155"
                      className="transition-all duration-500 hover:opacity-80"
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xs text-slate-400 font-medium">Total Spent</span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  PKR {totalAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Category Progress Bars List */}
            <div className="w-full space-y-3.5 flex-1">
              {donutSegments.map((seg) => (
                <div key={seg.category} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{seg.icon}</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200 capitalize">
                        {seg.category}
                      </span>
                      <span className="text-slate-400">({seg.count})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        PKR {seg.total.toLocaleString()}
                      </span>
                      <span className="text-slate-500 font-medium text-[11px] w-9 text-right">
                        {seg.percent}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700/60 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${seg.bgColor}`}
                      style={{ width: `${Math.max(Number(seg.percent), 2)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StatsPanel;