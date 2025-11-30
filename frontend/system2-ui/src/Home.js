import React from "react";

function Home({ onLoginClick, onRegisterClick }) {
  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #7928CA, #FF0080)",
    animation: "bgAnimation 6s infinite alternate",
    color: "white",
    textAlign: "center",
    flexDirection: "column",
  };

  const btnStyle = {
    padding: "12px 25px",
    margin: "10px",
    fontSize: "18px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };

  return React.createElement(
    "div",
    { style: containerStyle },

    React.createElement("h1", null, "✨ Welcome to Smart ATM"),

    React.createElement(
      "button",
      {
        style: { ...btnStyle, background: "#00c853" },
        onClick: onLoginClick,
      },
      "Login"
    ),

    React.createElement(
      "button",
      {
        style: { ...btnStyle, background: "#2962ff" },
        onClick: onRegisterClick,
      },
      "Register"
    )
  );
}

export default Home;
