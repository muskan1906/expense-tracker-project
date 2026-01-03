// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function Transactions() {
//   const [type, setType] = useState("income");
//   const [amount, setAmount] = useState("");
//   const [description, setDescription] = useState("");
//   const [transactions, setTransactions] = useState([]);
//   const [error, setError] = useState("");

//   const fetchTransactions = async () => {
//     try {
//       const res = await axios.get("/api/transactions");
//       setTransactions(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const addTransaction = async (e) => {
//     e.preventDefault();

//     if (!amount || !description || isNaN(amount)) {
//       setError("Please enter a valid amount and description");
//       return;
//     }

//     const newTransaction = {
//       type,
//       amount: parseFloat(amount),
//       description,
//       date: new Date().toISOString().split("T")[0],
//     };

//     try {
//       await axios.post("/api/transactions", newTransaction);
//       setAmount("");
//       setDescription("");
//       setError("");
//       fetchTransactions(); // refresh list
//     } catch (err) {
//       console.error(err);
//       setError("Failed to add transaction");
//     }
//   };

//   useEffect(() => {
//     fetchTransactions();
//   }, []);

//   return (
//     <div className="col-span-6 bg-white bg-opacity-75 rounded-md p-6" id="transactions">
//       <h1 className="text-xl font-semibold mb-4">Add Transaction</h1>
//       <form className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6" onSubmit={addTransaction}>
//         <select
//           value={type}
//           onChange={(e) => setType(e.target.value)}
//           className="border rounded-md p-2"
//         >
//           <option value="income">Income</option>
//           <option value="expense">Expense</option>
//         </select>
//         <input
//           type="number"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           placeholder="Amount"
//           className="border rounded-md p-2"
//         />
//         <input
//           type="text"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           placeholder="Description"
//           className="border rounded-md p-2"
//         />
//         <button
//           type="submit"
//           className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
//         >
//           Add
//         </button>
//       </form>

//       {error && <p className="text-red-600 mb-4">{error}</p>}

//       <h2 className="text-lg font-medium mb-3">Recent Transactions</h2>
//       <div className="grid gap-4 max-h-96 overflow-y-auto pr-2">
//         {transactions.length === 0 ? (
//           <p>No transactions available.</p>
//         ) : (
//           transactions.map((txn, index) => (
//             <div
//               key={index}
//               className="border rounded-md p-4 flex justify-between items-center shadow-sm"
//             >
//               <div>
//                 <h3 className="font-semibold">{txn.description}</h3>
//                 <p className="text-sm text-gray-500">{txn.date}</p>
//               </div>
//               <div
//                 className={`text-right font-medium ${
//                   txn.type === "income" ? "text-green-600" : "text-red-600"
//                 }`}
//               >
//                 {txn.type === "income" ? "+" : "-"} ₹{txn.amount}
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// export default Transactions;
import React, { useEffect, useState } from "react";
import axios from "axios";

function Transactions() {
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      const res = await axios.get("/api/transactions");
      setTransactions(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const addTransaction = async (e) => {
    e.preventDefault();

    if (!amount || !description || isNaN(amount)) {
      setError("Please enter a valid amount and description");
      return;
    }

    const newTransaction = {
      type,
      amount: parseFloat(amount),
      description,
      date: new Date().toISOString().split("T")[0],
    };

    try {
      await axios.post("/api/transactions", newTransaction);
      setAmount("");
      setDescription("");
      setError("");
      fetchTransactions(); // refresh list
    } catch (err) {
      console.error(err);
      setError("Failed to add transaction");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="col-span-6 bg-white bg-opacity-90 rounded-lg p-8 shadow-lg" id="transactions">
      <h1 className="text-2xl font-semibold text-center mb-6 text-gray-800">Add Transaction</h1>
      <form
        className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8"
        onSubmit={addTransaction}
      >
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          className="border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        >
          Add
        </button>
      </form>

      {error && (
        <p className="text-red-600 font-semibold text-lg mb-6 text-center">{error}</p>
      )}

      <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Transactions</h2>
      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {transactions.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No transactions available.</p>
        ) : (
          transactions.map((txn, index) => (
            <div
              key={index}
              className={`bg-white shadow-lg rounded-md p-4 flex justify-between items-center ${
                txn.type === "income" ? "border-l-4 border-green-500" : "border-l-4 border-red-500"
              }`}
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-700">{txn.description}</h3>
                <p className="text-sm text-gray-500">{txn.date}</p>
              </div>
              <div
                className={`text-right font-medium ${
                  txn.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {txn.type === "income" ? "+" : "-"} ₹{txn.amount}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Transactions;
