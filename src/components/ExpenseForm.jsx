import { useState } from 'react';

const initialFormState = {
  title: '',
  amount: '',
  category: 'food',
  date: new Date().toISOString().split('T')[0],
  description: '',
};

function ExpenseForm({ onCreate }) {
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
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 space-y-3"
    >
      <h2 className="font-bold text-gray-900 dark:text-gray-100">Add Expense</h2>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
          {error}
        </p>
      )}

      <input
        type="text"
        placeholder="Title"
        value={formData.title}
        onChange={(e) => handleChange('title', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm w-full"
      />

      <input
        type="number"
        placeholder="Amount"
        min="1"
        value={formData.amount}
        onChange={(e) => handleChange('amount', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm w-full"
      />

      <select
        value={formData.category}
        onChange={(e) => handleChange('category', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm w-full"
      >
        <option value="food">Food</option>
        <option value="transport">Transport</option>
        <option value="shopping">Shopping</option>
        <option value="utilities">Utilities</option>
        <option value="health">Health</option>
        <option value="other">Other</option>
      </select>

      <input
        type="date"
        value={formData.date}
        onChange={(e) => handleChange('date', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm w-full"
      />

      <textarea
        placeholder="Description (optional)"
        value={formData.description}
        onChange={(e) => handleChange('description', e.target.value)}
        className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded px-3 py-2 text-sm w-full"
        rows="2"
      />

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm w-full"
      >
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;