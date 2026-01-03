// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { RiMessage3Line } from "react-icons/ri";
// import { MdDelete } from "react-icons/md";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function Expenses() {
//   const [formData, setFormData] = useState({
//     title: "",
//     amount: "",
//     date: "",
//     description: "",
//   });

//   const [expenses, setExpenses] = useState([]);

//   const successNotify = (message) => {
//     toast.success(message, {
//       position: "top-right",
//       autoClose: 2000,
//       className: "bg-emerald-500 text-white rounded-md shadow-md",
//     });
//   };

//   const errorNotify = (message) => {
//     toast.error(message, {
//       position: "top-right",
//       autoClose: 2000,
//       className: "bg-red-500 text-white rounded-md shadow-md",
//     });
//   };

//   useEffect(() => {
//     const fetchExpenses = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/expenses");
//         setExpenses(res.data.expenses || []);
//       } catch (err) {
//         errorNotify("Failed to fetch expenses");
//       }
//     };
//     fetchExpenses();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/expenses", formData);
//       setFormData({ title: "", amount: "", date: "", description: "" });
//       setExpenses((prev) => [...prev, res.data.expense]);
//       successNotify("Expense added successfully");
//     } catch (err) {
//       errorNotify("Failed to add expense");
//     }
//   };

//   const handleDelete = async (expenseId) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/expenses/${expenseId}`);
//       setExpenses((prevExpenses) => prevExpenses.filter((expense) => expense._id !== expenseId));
//       successNotify("Expense deleted successfully");
//     } catch (err) {
//       errorNotify("Failed to delete expense");
//     }
//   };

//   return (
//     <div className="col-span-6 p-6">
//       <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl mb-6 shadow-lg">
//         Total Expenses: ₹
//         {expenses.reduce((total, exp) => total + parseFloat(exp.amount || 0), 0).toFixed(2)}
//       </h1>

//       <div className="flex flex-col md:flex-row gap-8">
//         {/* Add Expense Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="md:w-1/2 bg-white p-6 rounded-xl shadow-lg flex flex-col gap-4 border border-gray-200"
//         >
//           <h2 className="text-xl font-semibold text-purple-600 mb-2">Add New Expense</h2>
//           <input
//             type="text"
//             name="title"
//             value={formData.title}
//             onChange={handleChange}
//             placeholder="Expense Title"
//             required
//             className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
//           />
//           <input
//             type="number"
//             name="amount"
//             value={formData.amount}
//             onChange={handleChange}
//             placeholder="Amount (₹)"
//             required
//             className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
//           />
//           <input
//             type="date"
//             name="date"
//             value={formData.date}
//             onChange={handleChange}
//             required
//             className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
//           />
//           <textarea
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//             placeholder="Description (optional)"
//             rows="3"
//             className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
//           ></textarea>
//           <button
//             type="submit"
//             className="bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition font-medium"
//           >
//             Add Expense
//           </button>
//         </form>

//         {/* Display Expense List */}
//         <div className="md:w-1/2">
//           <h2 className="text-xl font-semibold text-purple-600 mb-4">Your Expenses</h2>
//           {expenses.length === 0 ? (
//             <div className="text-center text-red-500 text-lg font-medium">No Expenses Added Yet</div>
//           ) : (
//             <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
//               {expenses.map((expense) => (
//                 <div
//                   key={expense._id}
//                   className="bg-white shadow-md rounded-lg p-4 flex justify-between items-start border-l-4 border-purple-500"
//                 >
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-800">{expense.title}</h3>
//                     <p className="text-gray-600 text-sm">
//                       ₹ {expense.amount} • {new Date(expense.date).toLocaleDateString()}
//                     </p>
//                     {expense.description && (
//                       <p className="flex items-center text-gray-500 mt-1 text-sm">
//                         <RiMessage3Line className="mr-1" />
//                         {expense.description}
//                       </p>
//                     )}
//                   </div>
//                   <button onClick={() => handleDelete(expense._id)}>
//                     <MdDelete className="text-red-500 hover:text-red-700 text-2xl" />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       <ToastContainer />
//     </div>
//   );
// }

// export default Expenses;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { RiMessage3Line } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Expenses() {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    date: "",
    description: "",
  });

  const [expenses, setExpenses] = useState([]);

  const successNotify = (message) => {
    toast.success(message, {
      position: "top-right",
      autoClose: 2000,
      className: "bg-emerald-500 text-white rounded-md shadow-md",
    });
  };

  const errorNotify = (message) => {
    toast.error(message, {
      position: "top-right",
      autoClose: 2000,
      className: "bg-red-500 text-white rounded-md shadow-md",
    });
  };

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/expenses");
        setExpenses(res.data.expenses || []);
      } catch (err) {
        errorNotify("Failed to fetch expenses");
      }
    };
    fetchExpenses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/expenses", formData);
      setFormData({ title: "", amount: "", date: "", description: "" });
      setExpenses((prev) => [...prev, res.data.expense]);
      successNotify("Expense added successfully");
    } catch (err) {
      errorNotify("Failed to add expense");
    }
  };

  const handleDelete = async (expenseId) => {
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${expenseId}`);
      setExpenses((prevExpenses) => prevExpenses.filter((expense) => expense._id !== expenseId));
      successNotify("Expense deleted successfully");
    } catch (err) {
      errorNotify("Failed to delete expense");
    }
  };

  return (
    <div className="col-span-6 p-6">
      <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl mb-6 shadow-lg">
        Total Expenses: ₹
        {expenses.reduce((total, exp) => total + parseFloat(exp.amount || 0), 0).toFixed(2)}
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Add Expense Form */}
        <form
          onSubmit={handleSubmit}
          className="md:w-1/2 bg-white p-6 rounded-xl shadow-lg flex flex-col gap-4 border border-gray-200"
        >
          <h2 className="text-xl font-semibold text-purple-600 mb-2">Add New Expense</h2>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Expense Title"
            required
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Amount (₹)"
            required
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description (optional)"
            rows="3"
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
          ></textarea>
          <button
            type="submit"
            className="bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition font-medium"
          >
            Add Expense
          </button>
        </form>

        {/* Display Expense List */}
        <div className="md:w-1/2">
          <h2 className="text-xl font-semibold text-purple-600 mb-4">Your Expenses</h2>
          {expenses.length === 0 ? (
            <div className="text-center text-red-500 text-lg font-medium">No Expenses Added Yet</div>
          ) : (
            <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
              {expenses.map((expense) => (
                <div
                  key={expense._id}
                  className="bg-white shadow-md rounded-lg p-4 flex justify-between items-start border-l-4 border-pink-500"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{expense.title}</h3>
                    <p className="text-gray-600 text-sm">
                      ₹ {expense.amount} • {new Date(expense.date).toLocaleDateString()}
                    </p>
                    {expense.description && (
                      <p className="flex items-center text-gray-500 mt-1 text-sm">
                        <RiMessage3Line className="mr-1" />
                        {expense.description}
                      </p>
                    )}
                  </div>
                  <button onClick={() => handleDelete(expense._id)}>
                    <MdDelete className="text-red-500 hover:text-red-700 text-2xl" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

export default Expenses;
