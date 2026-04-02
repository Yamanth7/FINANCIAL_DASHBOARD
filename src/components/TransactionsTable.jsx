import { useMemo } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';

export default function TransactionsTable({ transactions, setTransactions, filters, setFilters, role }) {
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        const matchesSearch = t.description.toLowerCase().includes(filters.search.toLowerCase());
        const matchesType = filters.type === 'all' || t.type === filters.type;
        const matchesCategory = filters.category === 'all' || t.category === filters.category;
        return matchesSearch && matchesType && matchesCategory;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, filters]);

  const deleteTransaction = (id) => {
    if (role !== 'admin') return;
    if (confirm('Delete this transaction?')) {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const formatAmount = (amt) => {
    const abs = Math.abs(amt);
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(abs);
  };

  return (
    <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between items-start md:items-center">
        <h2 className="text-xl font-semibold">Recent Transactions</h2>
        
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Search transactions..."
              className="bg-zinc-800 border border-zinc-700 pl-10 py-2.5 rounded-2xl w-64 focus:outline-none focus:border-emerald-600"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>

          <select
            className="bg-zinc-800 border border-zinc-700 px-4 py-2.5 rounded-2xl focus:outline-none"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            className="bg-zinc-800 border border-zinc-700 px-4 py-2.5 rounded-2xl focus:outline-none"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="all">All Categories</option>
            <option value="Salary">Salary</option>
            <option value="Freelance">Freelance</option>
            <option value="Food">Food</option>
            <option value="Housing">Housing</option>
            <option value="Utilities">Utilities</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 text-sm">
              <th className="text-left py-4 px-2">Date</th>
              <th className="text-left py-4 px-2">Description</th>
              <th className="text-left py-4 px-2">Category</th>
              <th className="text-right py-4 px-2">Amount</th>
              {role === 'admin' && <th className="w-10"></th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-12 text-zinc-500">
                  No transactions found
                </td>
              </tr>
            ) : (
              filteredTransactions.map((t) => (
                <tr key={t.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                  <td className="py-4 px-2 text-sm text-zinc-400">{new Date(t.date).toLocaleDateString('en-IN')}</td>
                  <td className="py-4 px-2 font-medium">{t.description}</td>
                  <td className="py-4 px-2">
                    <span className="px-3 py-1 bg-zinc-800 text-xs rounded-full">{t.category}</span>
                  </td>
                  <td className={`py-4 px-2 text-right font-semibold ${t.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {t.type === 'income' ? '+' : ''}{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(t.amount)}
                  </td>
                  {role === 'admin' && (
                    <td>
                      <button
                        onClick={() => deleteTransaction(t.id)}
                        className="text-red-500 hover:text-red-600 p-1"
                      >
                        ✕
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}