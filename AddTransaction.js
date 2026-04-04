import { useState } from "react";

export default function AddTransaction({ addTransaction }) {
  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const submit = (e) => {
    e.preventDefault();
    addTransaction({
      ...form,
      id: Date.now(),
      amount: Number(form.amount),
    });
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Date" onChange={(e) => setForm({ ...form, date: e.target.value })} />
      <input placeholder="Amount" onChange={(e) => setForm({ ...form, amount: e.target.value })} />
      <input placeholder="Category" onChange={(e) => setForm({ ...form, category: e.target.value })} />

      <select onChange={(e) => setForm({ ...form, type: e.target.value })}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button>Add</button>
    </form>
  );
}