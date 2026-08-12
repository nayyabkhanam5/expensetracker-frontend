import React from 'react';
import ExpenseItem from './ExpenseItem';

function ExpenseList({ expenses, onDelete, onUpdate }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-3xl p-8 border border-slate-200/60 dark:border-slate-700/60 shadow-sm text-center space-y-2">
        <div className="text-4xl">💸</div>
        <h4 className="text-base font-bold text-slate-800 dark:text-white">No Expenses Found</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          No transactions match your current search or filters. Try resetting filters or adding a new expense!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense._id || expense.id}
          expense={expense}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default ExpenseList;