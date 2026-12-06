import { Bar, BarChart, CartesianGrid, LabelList, Tooltip, XAxis, YAxis } from 'recharts';
import { capitalize, formatMoney } from '../format';

// SVG presentation attributes can't read CSS variables, so these mirror the tokens in index.css.
const BAR_COLOR = '#1f6f50';
const INK = '#1d2a24';
const INK_MUTED = '#5c6b64';
const GRID = '#d6ddd8';
const ROW_HEIGHT = 40;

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
    <section className="spending-chart" aria-labelledby="spending-heading">
      <h2 id="spending-heading">Spending by category</h2>
      {data.length === 0 ? (
        <p className="empty-state">No spending yet. Add an expense to see where your money goes.</p>
      ) : (
        <BarChart
          data={data}
          layout="vertical"
          responsive
          style={{ width: '100%', height: data.length * ROW_HEIGHT + 32 }}
          margin={{ top: 0, right: 64, bottom: 0, left: 0 }}
        >
          <CartesianGrid horizontal={false} stroke={GRID} />
          <XAxis
            type="number"
            tickFormatter={formatMoney}
            tick={{ fill: INK_MUTED, fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="category"
            width={108}
            tickFormatter={capitalize}
            tick={{ fill: INK, fontSize: 14 }}
            axisLine={{ stroke: GRID }}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(15, 61, 46, 0.06)' }}
            formatter={(value) => [formatMoney(value), 'Spent']}
            labelFormatter={capitalize}
            contentStyle={{ borderRadius: 10, border: `1px solid ${GRID}`, fontSize: 14 }}
          />
          <Bar dataKey="amount" fill={BAR_COLOR} maxBarSize={22} radius={[0, 4, 4, 0]}>
            <LabelList dataKey="amount" position="right" formatter={formatMoney} fill={INK} fontSize={13} fontWeight={600} />
          </Bar>
        </BarChart>
      )}
    </section>
  );
}

export default SpendingChart
