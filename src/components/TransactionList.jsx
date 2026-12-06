import { useState } from 'react'
import { capitalize, formatDate, formatMoney } from '../format'

function TransactionList({ transactions, categories, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const handleDelete = (t) => {
    if (window.confirm(`Delete "${t.description}"?`)) {
      onDelete(t.id);
    }
  };

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }

  let emptyMessage = null;
  if (transactions.length === 0) emptyMessage = "No transactions yet. Add one above to get started.";
  else if (filteredTransactions.length === 0) emptyMessage = "No transactions match these filters.";

  return (
    <section className="transactions" aria-labelledby="transactions-heading">
      <div className="transactions-header">
        <h2 id="transactions-heading">Transactions</h2>
        <div className="filters">
          <select aria-label="Filter by type" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select aria-label="Filter by category" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{capitalize(cat)}</option>
            ))}
          </select>
        </div>
      </div>

      {emptyMessage ? (
        <p className="empty-state">{emptyMessage}</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th className="col-date">Date</th>
                <th>Description</th>
                <th className="col-category">Category</th>
                <th className="col-amount">Amount</th>
                <th><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(t => (
                <tr key={t.id}>
                  <td className="col-date"><time dateTime={t.date}>{formatDate(t.date)}</time></td>
                  <td className="col-desc">
                    {t.description}
                    <span className="row-meta">
                      {formatDate(t.date)}
                      <span className="category-tag">{capitalize(t.category)}</span>
                    </span>
                  </td>
                  <td className="col-category"><span className="category-tag">{capitalize(t.category)}</span></td>
                  <td className={`col-amount ${t.type === "income" ? "income-amount" : "expense-amount"}`}>
                    {t.type === "income" ? "+" : "−"}{formatMoney(t.amount)}
                  </td>
                  <td className="col-actions">
                    <button
                      className="delete-btn"
                      aria-label={`Delete ${t.description}`}
                      onClick={() => handleDelete(t)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionList
