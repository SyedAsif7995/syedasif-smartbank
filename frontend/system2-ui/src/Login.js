import React, { useState } from "react";
import "./Login.css"; // <--- ADD THIS

function Login({ onLogin, onBack }) {
  const [cardNumber, setCardNumber] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5002/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardNumber, pin })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      onLogin(data.balance);
    } catch (err) {
      setError("Server Down");
    }
  };

  return React.createElement(
    "div",
    { className: "login-wrapper" },

    React.createElement(
      "div",
      { className: "login-box" },

      React.createElement("h2", null, "ATM Login"),

      React.createElement("input", {
        className: "login-input",
        placeholder: "Card Number",
        value: cardNumber,
        onChange: (e) => setCardNumber(e.target.value)
      }),

      React.createElement("input", {
        className: "login-input",
        placeholder: "PIN",
        type: "password",
        value: pin,
        onChange: (e) => setPin(e.target.value)
      }),

      React.createElement(
        "button",
        { className: "login-btn", onClick: handleSubmit },
        "Login"
      ),

      error
        ? React.createElement(
            "p",
            { className: "error-text error-shake" },
            error
          )
        : null,

      React.createElement(
        "button",
        { className: "login-btn back-btn", onClick: onBack },
        "⬅ Back"
      )
    )
  );
}

export default Login;
