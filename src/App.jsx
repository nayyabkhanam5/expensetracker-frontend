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
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'reports'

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
      setError('Could not connect to the backend server.');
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
      setIsFormOpen(false);
    } else {
      setError(result.message || 'Failed to create expense.');
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Are you sure you want to delete this expense transaction?');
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

  function exportCSV() {
    window.open('http://localhost:3000/api/expenses/export', '_blank');
  }

  const totalSpent = stats?.totalAmount || 0;
  const itemCount = stats?.totalExpenses || 0;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors pb-16">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 px-4 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black shadow-md shadow-violet-500/25">
              💳
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                ExpenseTracker
              </h1>
              <p className="text-[10px] text-violet-600 dark:text-violet-400 font-semibold tracking-wide uppercase">
                Fintech Edition
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportCSV}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              title="Download CSV Report"
            >
              📥 Export CSV
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              title="Toggle Theme"
            >
              {darkMode ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Error Banner */}
        {error && (
          <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 rounded-2xl p-4 text-xs text-rose-600 dark:text-rose-400 flex items-center justify-between">
            <span>⚠️ {error}</span>
            <button onClick={() => setError(null)} className="font-bold underline ml-2">
              Dismiss
            </button>
          </div>
        )}

        {/* Purple Hero Card (Matching the Reference Image Design) */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-900 text-white p-6 sm:p-8 shadow-xl shadow-purple-900/20">
          {/* Subtle Glow Circle */}
          <div className="absolute -right-12 -top-12 w-52 h-52 bg-purple-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-52 h-52 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-sm font-bold border border-white/30">
                  👤
                </div>
                <span className="text-xs font-semibold text-purple-200">
                  Nayyab's Expense Wallet
                </span>
              </div>
              <span className="text-[11px] font-semibold bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-purple-200 tracking-wide uppercase">
                Total Expenses Balance
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  PKR {totalSpent.toLocaleString()}
                </h2>
                <span className="text-xs font-medium text-emerald-300 bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                  {itemCount} recorded
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3 border-t border-white/15">
              <p className="text-xs text-purple-200">
                Manage your expenses & track category insights
              </p>
              <button
                onClick={() => setIsFormOpen(!isFormOpen)}
                className="bg-white text-violet-900 hover:bg-purple-50 font-bold px-4 py-2 rounded-2xl text-xs shadow-md active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
              >
                <span>{isFormOpen ? '✕ Close' : '⚡ + Add Expense'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal / Slide-down Form */}
        {isFormOpen && (
          <ExpenseForm onCreate={handleCreate} onClose={() => setIsFormOpen(false)} />
        )}

        {/* Tab Selection Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              All Transactions ({expenses.length})
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                activeTab === 'reports'
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              📊 Analytics & Report
            </button>
          </div>

          {!isFormOpen && (
            <button
              onClick={() => setIsFormOpen(true)}
              className="text-xs text-violet-600 dark:text-violet-400 font-bold hover:underline hidden sm:block"
            >
              + Quick Add
            </button>
          )}
        </div>

        {/* Content based on Active Tab */}
        {activeTab === 'reports' ? (
          <StatsPanel stats={stats} />
        ) : (
          <div className="space-y-6">
            <StatsPanel stats={stats} />
            <FilterBar filters={filters} onFilterChange={handleFilterChange} />

            {loading ? (
              <div className="text-center py-12 space-y-2">
                <div className="w-8 h-8 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Loading transactions...
                </p>
              </div>
            ) : (
              <ExpenseList expenses={expenses} onDelete={handleDelete} onUpdate={handleUpdate} />
            )}
          </div>
        )}
      </main>

      {/* Floating Action Button (FAB) for Mobile / Quick Access */}
      {!isFormOpen && (
        <button
          onClick={() => setIsFormOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-black text-2xl shadow-xl shadow-violet-600/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
          title="Add Expense"
        >
          +
        </button>
      )}
    </div>
  );
}

export default App;