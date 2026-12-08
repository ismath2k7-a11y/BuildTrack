"use client";

import { useState, useEffect } from "react";

export default function Budget() {

  const [budget, setBudget] = useState(1000000);
  const [spent, setSpent] = useState(350000);
  const [expense, setExpense] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchBudget() {
    try {
      const response = await fetch("/api/budget");

      if (!response.ok) {
        throw new Error("Failed to load budget");
      }

      const data = await response.json();

      setBudget(data.budget);
      setSpent(data.spent);

      setError("");

    } catch (error) {
      setError("Unable to load budget. Please try again.");

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBudget();
  }, []);

  function addExpense() {
    const amount = Number(expense);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Enter a valid expense");
      return;
    }

    if (spent + amount > budget) {
      alert("Expense exceeds remaining budget");
      return;
    }

    setSpent(spent + amount);
    setExpense("");
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Budget Management
      </h1>

      {loading && <p>Loading budget...</p>}

      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (

        <>
          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-xl shadow">
              <p>Allocated Budget</p>
              <h2 className="text-2xl font-bold">
                ₹{budget.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p>Total Expenses</p>
              <h2 className="text-2xl font-bold text-red-600">
                ₹{spent.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p>Remaining Budget</p>
              <h2 className="text-2xl font-bold text-green-600">
                ₹{(budget - spent).toLocaleString("en-IN")}
              </h2>
            </div>

          </div>

          <div className="bg-white p-6 rounded-xl shadow mt-8">

            <h2 className="text-xl font-bold mb-4">
              Add Expense
            </h2>

            <input
              type="number"
              min="1"
              value={expense}
              onChange={e => setExpense(e.target.value)}
              placeholder="Enter expense amount"
              className="border p-3 rounded w-full mb-4"
            />

            <button
              onClick={addExpense}
              className="bg-blue-600 text-white px-6 py-3 rounded"
            >
              Add Expense
            </button>

          </div>
        </>
      )}

    </div>
  );
}