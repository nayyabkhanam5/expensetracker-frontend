import React, { useState } from 'react';

const initialFormState = {
  title: '',
  amount: '',
  category: 'food',
  date: new Date().toISOString().split('T')[0],
  description: '',
};

const categories = [
  { value: 'food', label: 'Food', icon: '🍕' },
  { value: 'transport', label: 'Transport', icon: '🚗' },
  { value: 'shopping', label: 'Shopping', icon: '🛍️' },
  { value: 'utilities', label: 'Utilities', icon: '💡' },
  { value: 'health', label: 'Health', icon: '🩺' },
  { value: 'other', label: 'Other', icon: '🏷️' },
];

function ExpenseForm({ onCreate, onClose }) {
  const [formData, setFormData] = useState(initialFormState);
  const [error, setError] = useState('');

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.title.trim() || !formData.amount) {
      setError('Title and amount are required.');
      return;
    }

    setError('');
    onCreate({
      ...formData,
      amount: Number(formData.amount),
    });
    setFormData(initialFormState);
    if (onClose) onClose();
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/60 dark:border-slate-700/60 shadow-xl space-y-5 transition-all">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700/50">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400">✨</span>
            New Expense Entry
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Enter transaction details below</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            ✕
          </button>
        )}
      </div>

      {error && (
        <div className="text-xs text-rose-600 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 rounded-xl p-3 flex items-center gap-2">
          <span>⚠️</span> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Category Pill Buttons */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
            Category
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {categories.map((cat) => {
              const isSelected = formData.category === cat.value;
              return (
                <button
                  type="button"
                  key={cat.value}
                  onClick={() => handleChange('category', cat.value)}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-2xl border text-xs transition-all ${
                    isSelected
                      ? 'bg-violet-600 text-white border-violet-600 font-bold shadow-md shadow-violet-500/25 scale-[1.02]'
                      : 'bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="text-lg mb-0.5">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Grocery Shopping"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Amount (PKR) <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              placeholder="0.00"
              min="1"
              value={formData.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Description <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              placeholder="Add details or notes..."
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
            />
          </div>
        </div>

        <div className="pt-2 flex gap-3">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm shadow-md shadow-violet-500/25 active:scale-[0.99] transition-all"
          >
            Add Transaction 💳
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;