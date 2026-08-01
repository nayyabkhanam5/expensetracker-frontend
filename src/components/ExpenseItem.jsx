import { useState } from 'react';

const categoryColors = {
  food: "bg-green-100 text-green-800",
  transport: "bg-blue-100 text-blue-800",
  shopping: "bg-purple-100 text-purple-800",
  utilities: "bg-yellow-100 text-yellow-800",
  health: "bg-red-100 text-red-800",
  other: "bg-gray-100 text-gray-800",
};

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function ExpenseItem({ expense, onDelete, onUpdate }) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingAmount, setIsEditingAmount] = useState(false);
  const [titleDraft, setTitleDraft] = useState(expense.title);
  const [amountDraft, setAmountDraft] = useState(expense.amount);

  const badgeColor = categoryColors[expense.category] || categoryColors.other;

  function saveTitle() {
    setIsEditingTitle(false);
    if (titleDraft.trim() && titleDraft !== expense.title) {
      onUpdate(expense.id, { title: titleDraft.trim() });
    } else {
      setTitleDraft(expense.title);
    }
  }

  function saveAmount() {
    setIsEditingAmount(false);
    const numericAmount = Number(amountDraft);
    if (numericAmount > 0 && numericAmount !== expense.amount) {
      onUpdate(expense.id, { amount: numericAmount });
    } else {
      setAmountDraft(expense.amount);
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 flex justify-between items-start">
      <div className="flex-1">
        <div className="flex items-start gap-2 mb-1 flex-wrap">
          {isEditingTitle ? (
            <input
              type="text"
              value={titleDraft}
              autoFocus
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={saveTitle}
              onKeyDown={(e) => e.key === 'Enter' && saveTitle()}
              className="font-bold text-gray-900 dark:text-gray-100 border border-blue-400 rounded px-1"
            />
          ) : (
            <h3
              onClick={() => setIsEditingTitle(true)}
              className="font-bold text-gray-900 dark:text-gray-100 cursor-pointer hover:underline break-words"
              title="Click to edit"
            >
              {expense.title}
            </h3>
          )}
          <span className={`text-xs px-2 py-1 rounded-full shrink-0 ${badgeColor}`}>
            {expense.category}
          </span>
        </div>

        {isEditingAmount ? (
          <input
            type="number"
            value={amountDraft}
            autoFocus
            onChange={(e) => setAmountDraft(e.target.value)}
            onBlur={saveAmount}
            onKeyDown={(e) => e.key === 'Enter' && saveAmount()}
            className="text-lg font-semibold text-gray-800 dark:text-gray-200 border border-blue-400 rounded px-1 w-28"
          />
        ) : (
          <p
            onClick={() => setIsEditingAmount(true)}
            className="text-lg font-semibold text-gray-800 dark:text-gray-200 cursor-pointer hover:underline w-fit"
            title="Click to edit"
          >
            PKR {expense.amount.toLocaleString()}
          </p>
        )}

        <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(expense.date)}</p>
        {expense.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{expense.description}</p>
        )}
      </div>
      <button
        onClick={() => onDelete(expense.id)}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
      >
        Delete
      </button>
    </div>
  );
}

export default ExpenseItem;