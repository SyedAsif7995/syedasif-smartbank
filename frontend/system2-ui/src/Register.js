import React, { useState } from "react";
import "./Register.css"; // <--- Add this

function Register({ onRegisterSuccess, onBack }) {
  const [cardNumber, setCardNumber] = useState("");
  const [pin, setPin] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = async () => {
    const res = await fetch("http://localhost:5002/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardNumber, pin }),
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg({ text: data.message, type: "error" });
      return;
    }

    setMsg({ text: "Registration Successful!", type: "success" });
    onRegisterSuccess();
  };

  return React.createElement(
    "div",
    { className: "register-wrapper" },

    React.createElement(
      "div",
      { className: "register-box" },

      React.createElement("h2", null, "Register"),

      React.createElement("input", {
        className: "register-input",
        placeholder: "New Card Number",
        value: cardNumber,
        onChange: (e) => setCardNumber(e.target.value)
      }),

      React.createElement("input", {
        className: "register-input",
        placeholder: "Choose PIN",
        type: "password",
        value: pin,
        onChange: (e) => setPin(e.target.value)
      }),

      React.createElement(
        "button",
        { className: "register-btn", onClick: handleRegister },
        "Register"
      ),

      msg
        ? React.createElement(
            "p",
            { className: msg.type === "success" ? "success-text" : "error-text" },
            msg.text
          )
        : null,

      React.createElement(
        "button",
        { className: "register-btn back-btn", onClick: onBack },
        "⬅ Back"
      )
    )
  );
}

export default Register;
