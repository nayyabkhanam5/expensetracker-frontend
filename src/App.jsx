import { useState, useEffect } from 'react';
import {
  getAllExpenses,
  getStats,
  createExpense,
  updateExpense,
  deleteExpense,
} from './api/expenseApi';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import FilterBar from './components/FilterBar';
import StatsPanel from './components/StatsPanel';

const initialFilters = {
  category: '',
  search: '',
  minAmount: '',
  maxAmount: '',
};

function App() {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  async function fetchExpenses() {
    setLoading(true);
    setError(null);
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value !== '')
      );
      const result = await getAllExpenses(cleanFilters);
      if (result.success) {
        setExpenses(result.data);
      } else {
        setError(result.message || 'Failed to fetch expenses.');
      }
    } catch (err) {
      setError('Could not connect to the server.');
    } finally {
      setLoading(false);
    }
  }

  async function fetchStats() {
    try {
      const result = await getStats();
      if (result.success) {
        setStats(result.data);
      }
    } catch (err) {
      console.error('Failed to fetch stats.');
    }
  }

  useEffect(() => {
    fetchExpenses();
  }, [filters]);

  useEffect(() => {
    fetchStats();
  }, []);

  async function handleCreate(data) {
    const result = await createExpense(data);
    if (result.success) {
      fetchExpenses();
      fetchStats();
    } else {
      setError(result.message || 'Failed to create expense.');
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Are you sure you want to delete this expense?');
    if (!confirmed) return;

    const result = await deleteExpense(id);
    if (result.success) {
      fetchExpenses();
      fetchStats();
    } else {
      setError(result.message || 'Failed to delete expense.');
    }
  }

  async function handleUpdate(id, data) {
    const result = await updateExpense(id, data);
    if (result.success) {
      fetchExpenses();
      fetchStats();
    } else {
      setError(result.message || 'Failed to update expense.');
    }
  }

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 transition-colors">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Expense Tracker</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-2 rounded text-sm"
          >
           {darkMode ? '🌙 Dark Mode ' : '☀️ Light Mode '}
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
            {error}
          </p>
        )}

        <StatsPanel stats={stats} />
        <ExpenseForm onCreate={handleCreate} />
        <FilterBar filters={filters} onFilterChange={handleFilterChange} />

        {loading ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-4">Loading...</p>
        ) : (
          <ExpenseList expenses={expenses} onDelete={handleDelete} onUpdate={handleUpdate} />
        )}
      </div>
    </div>
  );
}

export default App;