export default function Insights({ transactions }) {
  const expenses = transactions.filter(t => t.type === 'expense');
  
  const highestCategory = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    return acc;
  }, {});

  const topCategory = Object.entries(highestCategory).sort((a, b) => b[1] - a[1])[0];

  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 h-full">
      <h2 className="text-xl font-semibold mb-6">Smart Insights</h2>
      
      <div className="space-y-6">
        {topCategory && (
          <div>
            <p className="text-zinc-500 text-sm">Highest spending category</p>
            <p className="text-3xl font-semibold mt-1">{topCategory[0]}</p>
            <p className="text-emerald-400">₹{topCategory[1].toLocaleString('en-IN')}</p>
          </div>
        )}

        <div>
          <p className="text-zinc-500 text-sm">This month overview</p>
          <div className="mt-3 space-y-2">
            <div className="flex justify-between">
              <span>Income</span>
              <span className="text-emerald-400">₹{income.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span>Expenses</span>
              <span className="text-red-400">₹{totalExpenses.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800 text-sm text-zinc-400">
          Tip: Consider reviewing your Food and Housing expenses — they make up a large portion of your spending.
        </div>
      </div>
    </div>
  );
}