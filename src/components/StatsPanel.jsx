function StatsPanel({ stats }) {
  if (!stats) {
    return null;
  }

  const { totalExpenses, totalAmount, byCategory } = stats;
  const categories = Object.entries(byCategory || {});

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <h2 className="font-bold text-gray-900 dark:text-gray-100 mb-3">Summary</h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Expenses</p>
          <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{totalExpenses}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Amount</p>
          <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            PKR {totalAmount.toLocaleString()}
          </p>
        </div>
      </div>

      {categories.length > 0 && (
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">By Category</p>
          <div className="space-y-2">
            {categories.map(([category, data]) => (
              <div
                key={category}
                className="flex justify-between items-center text-sm"
              >
                <span className="capitalize text-gray-700 dark:text-gray-300">
                  {category} ({data.count})
                </span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  PKR {data.total.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default StatsPanel;