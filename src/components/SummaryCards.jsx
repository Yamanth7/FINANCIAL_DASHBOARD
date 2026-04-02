import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const balance = income - expenses;

  const formatAmount = (amt) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Math.abs(amt));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-zinc-500 text-sm">Total Balance</p>
            <p className={`text-4xl font-semibold mt-2 ${balance >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {formatAmount(balance)}
            </p>
          </div>
          <Wallet className="text-emerald-500" size={32} />
        </div>
      </div>

      <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-zinc-500 text-sm">Total Income</p>
            <p className="text-4xl font-semibold mt-2 text-emerald-400">{formatAmount(income)}</p>
          </div>
          <TrendingUp className="text-emerald-500" size={32} />
        </div>
      </div>

      <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-zinc-500 text-sm">Total Expenses</p>
            <p className="text-4xl font-semibold mt-2 text-red-400">{formatAmount(expenses)}</p>
          </div>
          <TrendingDown className="text-red-500" size={32} />
        </div>
      </div>
    </div>
  );
}