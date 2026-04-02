import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const handleAddExpense = () => {
    if (name === "" || type === "" || amount === "") {
      alert("Please fill all data");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: name,
      type: type,
      amount: amount,
      date: new Date(),
    };

    setExpenses([...expenses, newExpense]);

    // clear inputs
    setName("");
    setType("");
    setAmount("");
  };

  return (
    <div className="min-h-screen bg-pink-100 p-6">
      <h1 className="text-3xl font-bold underline text-center mb-6">
        Expenses
      </h1>

      {/* Input Section */}
      <div className="bg-white p-4 rounded-lg shadow-md flex flex-col gap-3 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Expense name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select type</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          onClick={handleAddExpense}
          className="bg-pink-400 text-white p-2 rounded hover:bg-pink-500"
        >
          Add Expense
        </button>
      </div>

      {/* Display Section */}
      <div className="mt-6 max-w-md mx-auto">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="bg-white p-4 rounded-lg shadow-md mb-3"
          >
            <p><strong>Name:</strong> {expense.name}</p>
            <p><strong>Type:</strong> {expense.type}</p>
            <p><strong>Amount:</strong> {expense.amount}</p>
            <p><strong>Date:</strong> {expense.date.toString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;