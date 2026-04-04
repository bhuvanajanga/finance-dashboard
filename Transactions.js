import { useState } from "react";

export default function Transactions({ data }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = data.filter(
    (t) =>
      t.category.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || t.type === filter)
  );

  return (
    <div>
      <h2>Transactions</h2>

      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}