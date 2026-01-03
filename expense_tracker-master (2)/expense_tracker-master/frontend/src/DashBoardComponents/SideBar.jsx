// import React, { useState } from "react";
// import { FaUserCircle } from "react-icons/fa";


// function SideBar({openDash, openExpense, openIncomes, openTransaction, closeDash, closeTransaction, closeExpense, closeIncomes}) {

//     const handleTransaction=()=>{
//         closeDash();
//         closeExpense();
//         closeIncomes();
//         openTransaction();
        
//     }
//     const handleDash=()=>{
//         closeTransaction();
//         closeExpense();
//         closeIncomes();
//         openDash();
//     }
//     const handleExpense=()=>{
//         closeDash();
//         closeTransaction();
//         closeIncomes();
//         openExpense();
//     }
//     const handleIncomes=()=>{
//         closeDash();
//         closeExpense();
//         closeTransaction();
//         openIncomes();
//     }
    
//     return (
//         <>
//             <div className="flex flex-col gap-4 box-border text-white font-semibold col-span-2 bg-gradient-to-b from-slate-500 to-slate-800 rounded-md bg-opacity-95 p-4">
//                 <a href=""><FaUserCircle className="text-8xl text-orange-400 hover:"/></a>
//                 <a href="#report" className="hover:bg-slate-400 bg-opacity-10 rounded-md hover:ease-linear duration-150 p-1" onClick={handleDash} id="dash">DashBoard</a>
//                 {/* <a href="#transactions" className="hover:bg-slate-400 bg-opacity-10 rounded-md hover:ease-linear duration-150 p-1" onClick={handleTransaction}>Transactions</a> */}
//                 <a href="#expenses" className="hover:bg-slate-400 bg-opacity-10 rounded-md hover:ease-linear duration-150 p-1" onClick={handleExpense}>Expenses</a>
//                 <a href="#incomes" className="hover:bg-slate-400 bg-opacity-10 rounded-md hover:ease-linear duration-150 p-1" onClick={handleIncomes}>Incomes</a>
//             </div>
//         </>
//     )
// }

// export default SideBar
import React, { useState } from "react";
import { FaUserCircle } from "react-icons/fa";

function SideBar({
  openDash,
  openExpense,
  openIncomes,
  openTransaction,
  closeDash,
  closeTransaction,
  closeExpense,
  closeIncomes,
}) {
  const [activeLink, setActiveLink] = useState("dashboard");

  const handleTransaction = () => {
    setActiveLink("transaction");
    closeDash();
    closeExpense();
    closeIncomes();
    openTransaction();
  };

  const handleDash = () => {
    setActiveLink("dashboard");
    closeTransaction();
    closeExpense();
    closeIncomes();
    openDash();
  };

  const handleExpense = () => {
    setActiveLink("expense");
    closeDash();
    closeTransaction();
    closeIncomes();
    openExpense();
  };

  const handleIncomes = () => {
    setActiveLink("incomes");
    closeExpense();
    closeTransaction();
    closeDash();
    openIncomes();
  };

  return (
    <div className="flex flex-col gap-6 box-border text-white font-semibold col-span-2 bg-gradient-to-b from-slate-500 to-slate-800 rounded-md bg-opacity-95 p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
      {/* User Profile Avatar */}
      <div className="flex justify-center mb-8">
        <FaUserCircle className="text-8xl text-orange-400 hover:scale-105 transition-all duration-200 cursor-pointer" />
      </div>

      {/* Navigation Links */}
      <a
        href="#dashboard"
        className={`${
          activeLink === "dashboard" ? "bg-slate-600" : "hover:bg-slate-400"
        } hover:bg-opacity-20 rounded-md p-3 text-xl text-center transition-all duration-300 ease-in-out hover:text-orange-400`}
        onClick={handleDash}
      >
        Dashboard
      </a>

      <a
        href="#expenses"
        className={`${
          activeLink === "expense" ? "bg-slate-600" : "hover:bg-slate-400"
        } hover:bg-opacity-20 rounded-md p-3 text-xl text-center transition-all duration-300 ease-in-out hover:text-orange-400`}
        onClick={handleExpense}
      >
        Expenses
      </a>

      <a
        href="#incomes"
        className={`${
          activeLink === "incomes" ? "bg-slate-600" : "hover:bg-slate-400"
        } hover:bg-opacity-20 rounded-md p-3 text-xl text-center transition-all duration-300 ease-in-out hover:text-orange-400`}
        onClick={handleIncomes}
      >
        Incomes
      </a>

      {/* <a
        href="#transactions"
        className={`${
          activeLink === "transaction" ? "bg-slate-600" : "hover:bg-slate-400"
        } hover:bg-opacity-20 rounded-md p-3 text-xl text-center transition-all duration-300 ease-in-out hover:text-orange-400`}
        onClick={handleTransaction}
      >
        Transactions
      </a> */}
    </div>
  );
}

export default SideBar;
