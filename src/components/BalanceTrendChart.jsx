import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function BalanceTrendChart({ transactions }) {
  // Simple running balance (last 7 days for demo)
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let balance = 0;
  const data = sorted.slice(-10).map(t => {
    balance += t.amount;
    return {
      date: new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      balance: balance,
    };
  });

  return (
    <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
      <h2 className="text-xl font-semibold mb-6">Balance Trend</h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="date" stroke="#71717a" />
            <YAxis stroke="#71717a" />
            <Tooltip />
            <Line type="monotone" dataKey="balance" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}