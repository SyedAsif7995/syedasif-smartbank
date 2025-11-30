import React, { useState } from "react";
import Dashboard from "./Dashboard";
import History from "./History";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";

function App() {
  const [page, setPage] = useState("home");
  const [balance, setBalance] = useState(0);
  const [history, setHistory] = useState([]);

  return (
    page === "home" ?
      React.createElement(Home, {
        onLoginClick: () => setPage("login"),
        onRegisterClick: () => setPage("register")
      })

    : page === "login" ?
      React.createElement(Login, {
        onLogin: (bal) => {
          setBalance(bal);
          setPage("dashboard");
        },
        onBack: () => setPage("home")
      })

    : page === "register" ?
      React.createElement(Register, {
        onRegisterSuccess: () => setPage("login"),
        onBack: () => setPage("home")
      })

    : page === "history" ?
      React.createElement(History, {
       history,                         // ✅ Pass history here
        onBack: () => setPage("dashboard")
      })

    : React.createElement(Dashboard, {
        balance,
        onBalanceChange: (newBal) => setBalance(newBal),
        onLogout: () => setPage("home"),
        onHistory: () => setPage("history"),
        addHistory: (entry) => setHistory([...history, entry])
      })
  );
}

export default App;
