import { formatMoney } from '../format'

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;
  const overspent = totalExpenses > totalIncome;

  let spentShare = 0;
  if (totalIncome > 0) spentShare = Math.min(totalExpenses / totalIncome, 1);
  else if (totalExpenses > 0) spentShare = 1;
  const spentPercent = Math.round(spentShare * 100);

  let meterLabel = "Nothing spent yet";
  if (overspent) meterLabel = "Spent more than came in";
  else if (totalExpenses > 0) meterLabel = `Spent ${spentPercent}% of money in`;

  return (
    <section className="summary" aria-labelledby="balance-label">
      <p className="summary-label" id="balance-label">Balance</p>
      <p className={`summary-balance${balance < 0 ? " is-negative" : ""}`}>{formatMoney(balance)}</p>

      <div className={`spend-meter${overspent ? " is-over" : ""}`} aria-hidden="true">
        <div className="spend-meter-fill" style={{ width: `${spentShare * 100}%` }} />
      </div>

      <dl className="summary-flows">
        <div>
          <dt>Money out</dt>
          <dd>{formatMoney(totalExpenses)}</dd>
        </div>
        <div>
          <dt>Money in</dt>
          <dd>{formatMoney(totalIncome)}</dd>
        </div>
      </dl>
      <p className="summary-note">{meterLabel}</p>
    </section>
  );
}

export default Summary
