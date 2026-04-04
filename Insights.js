export default function Insights({ data }) {
  const expenses = data.filter((t) => t.type === "expense");
  const total = expenses.reduce((a, b) => a + b.amount, 0);

  return (
    <div className="insights">
      <h3>💡 Insights</h3>
      <p>Total Expenses: ₹{total}</p>
      <p>Keep your spending under control!</p>
    </div>
  );
}