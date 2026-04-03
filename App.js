import { useState, useEffect } from "react";
import RoleSwitcher from "./components/RoleSwitcher";
import SummaryCards from "./components/SummaryCards";
import Transactions from "./components/Transactions";
import AddTransaction from "./components/AddTransaction";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import "./styles/main.css";

// ✅ Default Data
const defaultData = [
  { id: 1, date: "2026-03-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2026-03-02", amount: 200, category: "Food", type: "expense" },
  { id: 3, date: "2026-03-03", amount: 1500, category: "Freelance", type: "income" },
  { id: 4, date: "2026-03-04", amount: 800, category: "Shopping", type: "expense" },
  { id: 5, date: "2026-03-05", amount: 300, category: "Transport", type: "expense" },
  { id: 6, date: "2026-03-06", amount: 1000, category: "Bonus", type: "income" },
  { id: 7, date: "2026-03-07", amount: 400, category: "Groceries", type: "expense" },
  { id: 8, date: "2026-03-08", amount: 250, category: "Entertainment", type: "expense" },
  { id: 9, date: "2026-03-09", amount: 2000, category: "Project", type: "income" },
  { id: 10, date: "2026-03-10", amount: 600, category: "Bills", type: "expense" }
];

function App() {
  const [role, setRole] = useState("viewer");

  // 🌙 Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  // 📊 Data State
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : defaultData;
  });

  // 💾 Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  // ➕ Add Transaction
  const addTransaction = (tx) => {
    setData([...data, tx]);
  };

  // 🔄 Reset Data
  const resetData = () => {
    localStorage.removeItem("transactions");
    setData(defaultData);
  };

  return (
    // ✅ Dark mode class applied here
    <div className={darkMode ? "app dark" : "app"}>
      
      <h1>Finance Dashboard</h1>

      {/* 🌙 Toggle Button */}
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      <RoleSwitcher role={role} setRole={setRole} />

      {/* 🔄 Reset Button */}
      <button onClick={resetData}>Reset Data</button>

      <SummaryCards data={data} />

      {/* 👤 Admin Feature */}
      {role === "admin" && (
        <AddTransaction addTransaction={addTransaction} />
      )}

      <Transactions data={data} />

      <Charts data={data} />

      <Insights data={data} />

    </div>
  );
}

export default App;