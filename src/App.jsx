import { useState, useEffect } from 'react';
import { Plus, Eye, Edit3 } from 'lucide-react';
import SummaryCards from './components/SummaryCards';
import BalanceTrendChart from './components/BalanceTrendChart';
import SpendingBreakdownChart from './components/SpendingBreakdownChart';
import TransactionsTable from './components/TransactionsTable';
import Insights from './components/Insights';
import RoleSwitcher from './components/RoleSwitcher';
import AddTransactionModal from './components/AddTransactionModal';
import { initialTransactions } from './data/mockData';

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState('admin'); // 'admin' or 'viewer'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
  });

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('financeTransactions');
    if (saved) setTransactions(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('financeTransactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">₹</span>
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Finance Dashboard</h1>
              <p className="text-zinc-500 text-sm">Track your money smarter</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <RoleSwitcher role={role} setRole={setRole} />
            
            {role === 'admin' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 rounded-2xl font-medium transition-colors"
              >
                <Plus size={18} />
                Add Transaction
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <SummaryCards transactions={transactions} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <BalanceTrendChart transactions={transactions} />
          <SpendingBreakdownChart transactions={transactions} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
          <div className="lg:col-span-8">
            <TransactionsTable
              transactions={transactions}
              setTransactions={setTransactions}
              filters={filters}
              setFilters={setFilters}
              role={role}
            />
          </div>
          <div className="lg:col-span-4">
            <Insights transactions={transactions} />
          </div>
        </div>
      </div>

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addTransaction}
      />
    </div>
  );
}

export default App;