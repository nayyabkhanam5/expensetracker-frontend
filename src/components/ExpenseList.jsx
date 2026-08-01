import ExpenseItem from './ExpenseItem';

function ExpenseList({ expenses, onDelete, onUpdate }) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No expenses found. Add one to get started!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default ExpenseList;