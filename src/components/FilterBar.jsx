import React from 'react';

function FilterBar({ filters, onFilterChange }) {
  const hasActiveFilters = Boolean(
    filters.category || filters.search || filters.minAmount || filters.maxAmount
  );

  function clearFilters() {
    onFilterChange('category', '');
    onFilterChange('search', '');
    onFilterChange('minAmount', '');
    onFilterChange('maxAmount', '');
  }

  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-3xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm space-y-3">
      <div className="flex justify-between items-center text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
        <span className="flex items-center gap-1.5">
          <span>🔍</span> Filter & Search Transactions
        </span>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1"
          >
            <span>✕</span> Reset Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
        {/* Search Bar */}
        <div className="relative sm:col-span-5">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search by title..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
          />
        </div>

        {/* Category Select */}
        <div className="sm:col-span-3">
          <select
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition cursor-pointer"
          >
            <option value="">All Categories</option>
            <option value="food">🍕 Food</option>
            <option value="transport">🚗 Transport</option>
            <option value="shopping">🛍️ Shopping</option>
            <option value="utilities">💡 Utilities</option>
            <option value="health">🩺 Health</option>
            <option value="other">🏷️ Other</option>
          </select>
        </div>

        {/* Min Price */}
        <div className="sm:col-span-2">
          <input
            type="number"
            placeholder="Min PKR"
            value={filters.minAmount}
            onChange={(e) => onFilterChange('minAmount', e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
          />
        </div>

        {/* Max Price */}
        <div className="sm:col-span-2">
          <input
            type="number"
            placeholder="Max PKR"
            value={filters.maxAmount}
            onChange={(e) => onFilterChange('maxAmount', e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
          />
        </div>
      </div>
    </div>
  );
}

export default FilterBar;