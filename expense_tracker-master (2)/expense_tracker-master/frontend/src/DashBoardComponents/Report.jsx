// // import React from "react";

// // function Report() {
// //     return (
// //         <>
// //             <div className="col-span-6 bg-white bg-opacity-75 rounded-md p-4">
// //                 <h1>DashBoard</h1>
// //                 </div>
// //         </>
// //     )
// // }

// // export default Report;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

// const COLORS = ["#4ade80", "#f87171"];

// function Report() {
//     const [expenses, setExpenses] = useState([]);
//     const [incomes, setIncomes] = useState([]);

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const expenseRes = await axios.get("http://localhost:5000/api/expenses");
//                 setExpenses(expenseRes.data.expenses || []);
//                 const incomeRes = await axios.get("http://localhost:5000/api/incomes");
//                 setIncomes(incomeRes.data.incomes || []);
//             } catch (err) {
//                 console.error("Error fetching report data", err);
//             }
//         };
//         fetchData();
//     }, []);

//     const totalIncome = incomes.reduce((acc, income) => acc + parseFloat(income.amount || 0), 0);
//     const totalExpense = expenses.reduce((acc, expense) => acc + parseFloat(expense.amount || 0), 0);

//     const chartData = [
//         { name: "Income", value: totalIncome },
//         { name: "Expense", value: totalExpense },
//     ];

//     const barData = [...incomes, ...expenses].map(item => ({
//         name: item.title,
//         amount: parseFloat(item.amount),
//         type: incomes.includes(item) ? "Income" : "Expense"
//     }));

//     return (
//         <div className="col-span-6 bg-white bg-opacity-75 rounded-md p-6 shadow-md">
//             <h1 className="text-3xl font-semibold mb-4 text-purple-800">Dashboard Report</h1>

//             <div className="mb-6 text-lg">
//                 <p className="text-green-600 font-semibold">Total Income: ₹ {totalIncome.toFixed(2)}</p>
//                 <p className="text-red-600 font-semibold">Total Expenses: ₹ {totalExpense.toFixed(2)}</p>
//                 <p className="text-blue-700 font-semibold">Net Savings: ₹ {(totalIncome - totalExpense).toFixed(2)}</p>
//             </div>

//             <div className="flex flex-wrap gap-8">
//                 <div className="w-full md:w-1/2">
//                     <h2 className="text-xl font-medium text-center mb-2">Income vs Expenses</h2>
//                     <ResponsiveContainer width="100%" height={300}>
//                         <PieChart>
//                             <Pie
//                                 data={chartData}
//                                 cx="50%"
//                                 cy="50%"
//                                 labelLine={false}
//                                 label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                                 outerRadius={100}
//                                 fill="#8884d8"
//                                 dataKey="value"
//                             >
//                                 {chartData.map((entry, index) => (
//                                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                                 ))}
//                             </Pie>
//                             <Tooltip />
//                             <Legend />
//                         </PieChart>
//                     </ResponsiveContainer>
//                 </div>

//                 <div className="w-full md:w-1/2">
//                     <h2 className="text-xl font-medium text-center mb-2">All Transactions</h2>
//                     <ResponsiveContainer width="100%" height={300}>
//                         <BarChart
//                             data={barData}
//                             margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//                         >
//                             <CartesianGrid strokeDasharray="3 3" />
//                             <XAxis dataKey="name" />
//                             <YAxis />
//                             <Tooltip />
//                             <Legend />
//                             <Bar dataKey="amount" fill="#6366f1" />
//                         </BarChart>
//                     </ResponsiveContainer>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Report;
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#22c55e", "#ef4444"]; // Tailwind green-500 & red-500

function Report() {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const expenseRes = await axios.get("http://localhost:5000/api/expenses");
        setExpenses(expenseRes.data.expenses || []);
        const incomeRes = await axios.get("http://localhost:5000/api/incomes");
        setIncomes(incomeRes.data.incomes || []);
      } catch (err) {
        console.error("Error fetching report data", err);
      }
    };
    fetchData();
  }, []);

  const totalIncome = incomes.reduce((acc, income) => acc + parseFloat(income.amount || 0), 0);
  const totalExpense = expenses.reduce((acc, expense) => acc + parseFloat(expense.amount || 0), 0);

  const chartData = [
    { name: "Income", value: totalIncome },
    { name: "Expense", value: totalExpense },
  ];

  const barData = [...incomes, ...expenses].map((item) => ({
    name: item.title || "Untitled",
    amount: parseFloat(item.amount),
    type: incomes.includes(item) ? "Income" : "Expense",
  }));

  return (
    <div className="col-span-6 p-6 rounded-xl bg-gradient-to-br from-white via-purple-50 to-white shadow-lg">
      <h1 className="text-4xl font-bold text-center text-purple-800 mb-8">Finance Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-lg shadow-md p-5 text-center hover:shadow-lg transition-all">
          <h3 className="text-sm uppercase text-gray-500">Total Income</h3>
          <p className="text-2xl text-green-600 font-bold mt-2">₹ {totalIncome.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-5 text-center hover:shadow-lg transition-all">
          <h3 className="text-sm uppercase text-gray-500">Total Expenses</h3>
          <p className="text-2xl text-red-600 font-bold mt-2">₹ {totalExpense.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-5 text-center hover:shadow-lg transition-all">
          <h3 className="text-sm uppercase text-gray-500">Net Savings</h3>
          <p className="text-2xl text-blue-600 font-bold mt-2">
            ₹ {(totalIncome - totalExpense).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-center mb-4">Income vs Expenses</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-center mb-4">All Transactions</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Report;
