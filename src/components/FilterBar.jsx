function FilterBar({ filters, onFilterChange }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 flex flex-wrap gap-3">
      <select
        value={filters.category}
        onChange={(e) => onFilterChange('category', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm"
      >
        <option value="">All Categories</option>
        <option value="food">Food</option>
        <option value="transport">Transport</option>
        <option value="shopping">Shopping</option>
        <option value="utilities">Utilities</option>
        <option value="health">Health</option>
        <option value="other">Other</option>
      </select>

      <input
        type="text"
        placeholder="Search by title..."
        value={filters.search}
        onChange={(e) => onFilterChange('search', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm flex-1 min-w-[150px]"
      />

      <input
        type="number"
        placeholder="Min amount"
        value={filters.minAmount}
        onChange={(e) => onFilterChange('minAmount', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm w-32"
      />

      <input
        type="number"
        placeholder="Max amount"
        value={filters.maxAmount}
        onChange={(e) => onFilterChange('maxAmount', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm w-32"
      />
    </div>
  );
}

export default FilterBar;