import React, { useState } from 'react';

const categoryMeta = {
  food: { icon: '🍕', bg: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' },
  transport: { icon: '🚗', bg: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300' },
  shopping: { icon: '🛍️', bg: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300' },
  utilities: { icon: '💡', bg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300' },
  health: { icon: '🩺', bg: 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300' },
  other: { icon: '🏷️', bg: 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300' },
};

function formatDate(dateString) {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function ExpenseItem({ expense, onDelete, onUpdate }) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingAmount, setIsEditingAmount] = useState(false);
  const [titleDraft, setTitleDraft] = useState(expense.title);
  const [amountDraft, setAmountDraft] = useState(expense.amount);

  const meta = categoryMeta[expense.category] || categoryMeta.other;

  function saveTitle() {
    setIsEditingTitle(false);
    if (titleDraft.trim() && titleDraft !== expense.title) {
      onUpdate(expense._id || expense.id, { title: titleDraft.trim() });
    } else {
      setTitleDraft(expense.title);
    }
  }

  function saveAmount() {
    setIsEditingAmount(false);
    const numericAmount = Number(amountDraft);
    if (numericAmount > 0 && numericAmount !== expense.amount) {
      onUpdate(expense._id || expense.id, { amount: numericAmount });
    } else {
      setAmountDraft(expense.amount);
    }
  }

  return (
    <div className="group bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-4 border border-slate-200/60 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-3">
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        {/* Category Avatar */}
        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0 ${meta.bg}`}>
          {meta.icon}
        </div>

        {/* Title and Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {isEditingTitle ? (
              <input
                type="text"
                value={titleDraft}
                autoFocus
                onChange={(e) => setTitleDraft(e.target.value)}
                onBlur={saveTitle}
                onKeyDown={(e) => e.key === 'Enter' && saveTitle()}
                className="font-bold text-slate-900 dark:text-white border border-violet-400 rounded-lg px-2 py-0.5 text-sm bg-white dark:bg-slate-700 focus:outline-none"
              />
            ) : (
              <h4
                onClick={() => setIsEditingTitle(true)}
                className="font-bold text-slate-900 dark:text-white cursor-pointer hover:text-violet-600 dark:hover:text-violet-400 text-sm truncate flex items-center gap-1.5"
                title="Click to edit title"
              >
                {expense.title}
                <span className="opacity-0 group-hover:opacity-100 text-[10px] text-slate-400 transition-opacity">✏️</span>
              </h4>
            )}
            <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold shrink-0 ${meta.bg}`}>
              {expense.category}
            </span>
          </div>

          <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span>📅 {formatDate(expense.date)}</span>
            {expense.description && (
              <>
                <span>•</span>
                <span className="truncate italic text-slate-400 dark:text-slate-500 max-w-[200px]">
                  {expense.description}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Amount and Delete Action */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="text-right">
          {isEditingAmount ? (
            <input
              type="number"
              value={amountDraft}
              autoFocus
              onChange={(e) => setAmountDraft(e.target.value)}
              onBlur={saveAmount}
              onKeyDown={(e) => e.key === 'Enter' && saveAmount()}
              className="text-base font-extrabold text-slate-900 dark:text-white border border-violet-400 rounded-lg px-2 py-0.5 text-right w-24 bg-white dark:bg-slate-700 focus:outline-none"
            />
          ) : (
            <p
              onClick={() => setIsEditingAmount(true)}
              className="text-base font-extrabold text-slate-900 dark:text-white cursor-pointer hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              title="Click to edit amount"
            >
              PKR {expense.amount.toLocaleString()}
            </p>
          )}
        </div>

        <button
          onClick={() => onDelete(expense._id || expense.id)}
          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
          title="Delete expense"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;