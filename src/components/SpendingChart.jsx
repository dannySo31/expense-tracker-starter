import { Bar, BarChart, CartesianGrid, LabelList, Tooltip, XAxis, YAxis } from 'recharts';

const BAR_COLOR = '#257de0';
const ROW_HEIGHT = 36;

const formatMoney = (value) => `$${Number(value).toLocaleString()}`;
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function SpendingChart({ transactions }) {
  const totals = {};
  for (const t of transactions) {
    if (t.type !== 'expense') continue;
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  }

  const data = Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="empty-chart">No expenses yet.</p>
      ) : (
        <BarChart
          data={data}
          layout="vertical"
          responsive
          style={{ width: '100%', height: data.length * ROW_HEIGHT + 40 }}
          margin={{ top: 4, right: 56, bottom: 4, left: 4 }}
        >
          <CartesianGrid horizontal={false} stroke="#eee" />
          <XAxis
            type="number"
            tickFormatter={formatMoney}
            tick={{ fill: '#888', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="category"
            width="auto"
            tickFormatter={capitalize}
            tick={{ fill: '#333', fontSize: 13 }}
            axisLine={{ stroke: '#ccc' }}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: '#f5f5f5' }}
            formatter={(value) => [formatMoney(value), 'Spent']}
            labelFormatter={capitalize}
          />
          <Bar dataKey="amount" fill={BAR_COLOR} maxBarSize={24} radius={[0, 4, 4, 0]}>
            <LabelList dataKey="amount" position="right" formatter={formatMoney} fill="#333" fontSize={12} />
          </Bar>
        </BarChart>
      )}
    </div>
  );
}

export default SpendingChart
