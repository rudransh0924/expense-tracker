import { useState, useEffect } from "react";
import "./App.css";

const categories = ["Food", "Transport", "Entertainment", "Other"];

function ExpenseForm({ onAdd, newExpense, setNewExpense }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newExpense.title || !newExpense.amount || !newExpense.category) return;

    onAdd({
      ...newExpense,
      id: Date.now(),
      amount: Number(newExpense.amount),
    });

    setNewExpense({ title: "", amount: "", category: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <input
        type="text"
        placeholder="Title"
        value={newExpense.title}
        onChange={(e) =>
          setNewExpense({ ...newExpense, title: e.target.value })
        }
        required
      />

      <input
        type="number"
        placeholder="Amount"
        value={newExpense.amount}
        onChange={(e) =>
          setNewExpense({ ...newExpense, amount: e.target.value })
        }
        min="0"
        step="0.01"
        required
      />

      <select
        value={newExpense.category}
        onChange={(e) =>
          setNewExpense({ ...newExpense, category: e.target.value })
        }
        required
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <button type="submit">Add Expense</button>
    </form>
  );
}

function ExpenseItem({ expense, onDelete }) {
  return (
    <div className={`expense-item ${expense.category.toLowerCase()}`}>
      <span>{expense.title}</span>
      <span>₹{expense.amount.toFixed(2)}</span>
      <span>{expense.category}</span>
      <button onClick={() => onDelete(expense.id)}>Delete</button>
    </div>
  );
}

function ExpenseList({ expenses, filter, onDelete }) {
  const filteredExpenses =
    filter === "" ? expenses : expenses.filter((e) => e.category === filter);

  if (filteredExpenses.length === 0) {
    return <p>No expenses to show.</p>;
  }

  return (
    <div className="expense-list">
      {filteredExpenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
      ))}
    </div>
  );
}

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("");
  const [newExpense, setNewExpense] = useState({
    title: "",
    amount: "",
    category: "",
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="app">
      <h1>Personal Expense Tracker</h1>

      <ExpenseForm
        onAdd={addExpense}
        newExpense={newExpense}
        setNewExpense={setNewExpense}
      />

      <div className="filter">
        <label>Filter by Category: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <ExpenseList
        expenses={expenses}
        filter={filter}
        onDelete={deleteExpense}
      />

      <div className="total">
        <h2>Total Spent: ₹{total.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default App;
