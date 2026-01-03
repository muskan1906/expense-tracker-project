// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { RiMessage3Line } from "react-icons/ri";
// import { MdDelete } from "react-icons/md";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function Incomes() {
//     const [formData, setFormData] = useState({
//         title: "",
//         amount: "",
//         date: "",
//         description: "",
//     });

//     const [incomes, setIncomes] = useState([]);

//     // Toast Notifications
//     const successNotify = (message) => {
//         toast.success(message, {
//             position: "top-right",
//             autoClose: 2000,
//             hideProgressBar: false,
//             closeOnClick: true,
//             pauseOnHover: true,
//             draggable: true,
//             className: "bg-emerald-300 text-white shadow-lg rounded-lg",
//             progressClassName: "bg-green-700",
//         });
//     };

//     const errorNotify = (message) => {
//         toast.error(message, {
//             position: "top-left",
//             autoClose: 2000,
//             hideProgressBar: false,
//             closeOnClick: true,
//             pauseOnHover: true,
//             draggable: true,
//             className: "bg-red-600 text-white shadow-lg rounded-lg",
//             progressClassName: "bg-red-900",
//         });
//     };

//     // Fetch incomes on component mount
//     useEffect(() => {
//         const fetchIncomes = async () => {
//             try {
//                 const res = await axios.get("http://localhost:5000/api/incomes");
//                 setIncomes(res.data.incomes || []);
//             } catch (err) {
//                 errorNotify("Failed to fetch incomes");
//             }
//         };
//         fetchIncomes();
//     }, []);

//     // Handle form input changes
//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     // Handle form submission to add income
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.post("http://localhost:5000/api/incomes", formData);
//             setFormData({ title: "", amount: "", date: "", description: "" });
//             successNotify("Income added successfully");
//             setIncomes((prev) => [...prev, res.data.income]); // Add the new income to the state
//         } catch (err) {
//             errorNotify("Failed to add income");
//         }
//     };

//     // Handle deleting an income
//     const handleDelete = async (incomeId) => {
//         try {
//             const response = await axios.delete(`http://localhost:5000/api/incomes/${incomeId}`);
//             if (response.data.success) {
//                 setIncomes((prevIncomes) => prevIncomes.filter((income) => income._id !== incomeId));
//                 successNotify("Income deleted successfully");
//             } else {
//                 errorNotify(response.data.error || "Failed to delete income");
//             }
//         } catch (err) {
//             errorNotify("An error occurred while deleting income");
//         }
//     };

//     return (
//         <>
//             <div className="col-span-6 p-4 pt-0 flex flex-col gap-6 bg-gradient-to-r from-teal-400 to-blue-600 rounded-xl">
//                 <h1 className="text-4xl font-bold text-white text-center py-4 shadow-md bg-slate-700 rounded-lg mb-6">
//                     Total Income: ₹{incomes.reduce((total, inc) => total + parseFloat(inc.amount || 0), 0)}
//                 </h1>
//                 <div className="flex flex-wrap gap-6 justify-between">
//                     <form className="flex flex-col w-full md:w-1/2 gap-5 bg-white p-6 rounded-lg shadow-lg" onSubmit={handleSubmit}>
//                         <h2 className="text-2xl text-slate-600 font-semibold mb-4">Add New Income</h2>
//                         <input
//                             type="text"
//                             placeholder="Salary Title"
//                             className="border-2 border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             name="title"
//                             value={formData.title}
//                             onChange={handleChange}
//                             required
//                         />
//                         <input
//                             type="number"
//                             placeholder="Salary Amount"
//                             className="border-2 border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             name="amount"
//                             value={formData.amount}
//                             onChange={handleChange}
//                             required
//                         />
//                         <input
//                             type="date"
//                             className="border-2 border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             name="date"
//                             value={formData.date}
//                             onChange={handleChange}
//                             required
//                         />
//                         <textarea
//                             placeholder="Add a Reference"
//                             className="border-2 border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             name="description"
//                             value={formData.description}
//                             onChange={handleChange}
//                         ></textarea>
//                         <button
//                             className="text-lg font-semibold bg-purple-500 text-white py-2 rounded-lg shadow-md hover:bg-purple-600 transition-all"
//                             type="submit"
//                         >
//                             Add Income
//                         </button>
//                     </form>

//                     <div className="w-full md:w-1/2">
//                         {incomes.length === 0 ? (
//                             <div className="flex justify-center items-center text-2xl text-red-600 font-semibold">
//                                 No Incomes Added Yet
//                             </div>
//                         ) : (
//                             <div className="space-y-4 overflow-y-auto h-[75vh] p-4 bg-white shadow-lg rounded-lg">
//                                 {incomes.map((income) => (
//                                     <div className="flex justify-between bg-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-all" key={income._id}>
//                                         <div>
//                                             <h3 className="text-xl text-gray-800 font-semibold">{income.title}</h3>
//                                             <div className="flex gap-6 text-gray-600 text-sm">
//                                                 <span>₹ {income.amount}</span>
//                                                 <span>{new Date(income.date).toLocaleDateString()}</span>
//                                                 {income.description && (
//                                                     <div className="flex items-center gap-2 text-gray-500">
//                                                         <RiMessage3Line />
//                                                         {income.description}
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         </div>
//                                         <button onClick={() => handleDelete(income._id)} className="text-red-600 hover:text-red-800">
//                                             <MdDelete className="text-2xl" />
//                                         </button>
//                                     </div>
//                                 ))}
//                             </div>
//                         )}
//                     </div>
//                 </div>
//                 <ToastContainer />
//             </div>
//         </>
//     );
// }

// export default Incomes;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { RiMessage3Line } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Incomes() {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    date: "",
    description: "",
  });

  const [incomes, setIncomes] = useState([]);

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
    const fetchIncomes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/incomes");
        setIncomes(res.data.incomes || []);
      } catch (err) {
        errorNotify("Failed to fetch incomes");
      }
    };
    fetchIncomes();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/incomes", formData);
      setFormData({ title: "", amount: "", date: "", description: "" });
      setIncomes((prev) => [...prev, res.data.income]);
      successNotify("Income added successfully");
    } catch (err) {
      errorNotify("Failed to add income");
    }
  };

  const handleDelete = async (incomeId) => {
    try {
      await axios.delete(`http://localhost:5000/api/incomes/${incomeId}`);
      setIncomes((prevIncomes) => prevIncomes.filter((income) => income._id !== incomeId));
      successNotify("Income deleted successfully");
    } catch (err) {
      errorNotify("Failed to delete income");
    }
  };

  return (
    <div className="col-span-6 p-6">
      <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-600 to-teal-500 text-white py-4 rounded-xl mb-6 shadow-lg">
        Total Income: ₹
        {incomes.reduce((total, inc) => total + parseFloat(inc.amount || 0), 0).toFixed(2)}
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Add Income Form */}
        <form
          onSubmit={handleSubmit}
          className="md:w-1/2 bg-white p-6 rounded-xl shadow-lg flex flex-col gap-4 border border-gray-200"
        >
          <h2 className="text-xl font-semibold text-purple-600 mb-2">Add New Income</h2>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Income Title"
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
            Add Income
          </button>
        </form>

        {/* Display Income List */}
        <div className="md:w-1/2">
          <h2 className="text-xl font-semibold text-purple-600 mb-4">Your Incomes</h2>
          {incomes.length === 0 ? (
            <div className="text-center text-red-500 text-lg font-medium">No Incomes Added Yet</div>
          ) : (
            <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
              {incomes.map((income) => (
                <div
                  key={income._id}
                  className="bg-white shadow-md rounded-lg p-4 flex justify-between items-start border-l-4 border-purple-500"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{income.title}</h3>
                    <p className="text-gray-600 text-sm">
                      ₹ {income.amount} • {new Date(income.date).toLocaleDateString()}
                    </p>
                    {income.description && (
                      <p className="flex items-center text-gray-500 mt-1 text-sm">
                        <RiMessage3Line className="mr-1" />
                        {income.description}
                      </p>
                    )}
                  </div>
                  <button onClick={() => handleDelete(income._id)}>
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

export default Incomes;
