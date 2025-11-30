import React, { useState } from "react";
import "./Dashboard.css"; // <-- add this

function Dashboard({ balance, onLogout, onHistory, onBalanceChange,addHistory }) {
  const [amount, setAmount] = useState("");

  const deposit = () => {
    const newBal = balance + Number(amount);
    onBalanceChange(newBal);
    addHistory({
      type:"Deposit",
      amount:Number(amount),
      time:new Date().toLocaleString()
    });  // ✅ update balance
    alert(`Deposited ₹${amount}`);
    setAmount(""); // clear input
  };

  const withdraw = () => {
    if (Number(amount) > balance) {
      alert("Insufficient Balance");
      return;
    }
    const newBal = balance - Number(amount);
    onBalanceChange(newBal);
    addHistory({
      type: "Withdraw",
      amount: Number(amount),
      time: new Date().toLocaleString()
    });
  
    
    // ✅ update balance
    alert(`Withdrawn ₹${amount}`);
    setAmount("");
  };

  return React.createElement(
    "div",
    { className: "dashboard-container" },

    React.createElement(
      "div",
      { className: "dashboard-card" },

      React.createElement("h2", null, "Dashboard"),
      React.createElement("h3", null, `Balance: ₹${balance}`),

      React.createElement("input", {
        className: "dashboard-input",
        type: "number",
        placeholder: "Enter amount",
        value: amount,
        onChange: (e) => setAmount(e.target.value)
      }),

      React.createElement(
        "button",
        { className: "db-btn", onClick: deposit },
        "Deposit"
      ),

      React.createElement(
        "button",
        { className: "db-btn", style: { marginTop: "10px" }, onClick: withdraw },
        "Withdraw"
      ),

      React.createElement(
        "button",
        { className: "db-btn history-btn", onClick: onHistory },
        "View History"
      ),

      React.createElement(
        "button",
        { className: "db-btn logout-btn", onClick: onLogout },
        "Logout"
      )
    )
  );
}

export default Dashboard;
