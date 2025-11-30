const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());          // FIX 1: Allow requests from frontend
app.use(express.json());

// TEMP CARD DATABASE
const cards = {};         // FIX 2: Must define cards object

// IMPORT UTILS
const { hashPIN } = require("./utils/crypto");
const { getCard, updateBalance } = require("./services/cardService");
const { logTransaction } = require("./services/transactionService");

// ===========================
// REGISTER API
// ===========================
app.post("/register", (req, res) => {
    const { cardNumber, pin } = req.body;

    if (!cardNumber || !pin)
        return res.status(400).json({ message: "Card number & PIN required" });

    if (cards[cardNumber])
        return res.status(400).json({ message: "Card already exists" });

    cards[cardNumber] = {
        pinHash: hashPIN(pin),
        balance: 5000   // initial balance for new user
    };

    return res.json({ message: "User Registered Successfully" });
});


// ===========================
// LOGIN API
// ===========================
app.post("/login", (req, res) => {
    const { cardNumber, pin } = req.body;

    const user = cards[cardNumber];
    if (!user)
        return res.status(400).json({ message: "Card does not exist" });

    if (user.pinHash !== hashPIN(pin))
        return res.status(401).json({ message: "Invalid PIN" });

    return res.json({
        message: "Login Successful",
        balance: user.balance
    });
});


// ===========================
// PROCESS (Withdraw / Deposit)
// ===========================
app.post("/process", (req, res) => {
    const { cardNumber, pin, amount, type } = req.body;

    const user = cards[cardNumber];
    if (!user)
        return res.status(400).json({ status: "fail", reason: "Invalid card" });

    if (hashPIN(pin) !== user.pinHash)
        return res.status(401).json({ status: "fail", reason: "Invalid PIN" });

    if (type === "withdraw" && user.balance < amount)
        return res.status(400).json({ status: "fail", reason: "Insufficient balance" });

    user.balance += type === "withdraw" ? -amount : amount;

    logTransaction({
        cardNumber,
        type,
        amount,
        status: "success"
    });

    return res.json({ status: "success", newBalance: user.balance });
});

app.post("/deposit", (req, res) => {
  const { amount } = req.body;
  balance = balance + Number(amount);
  res.json({ message: "Deposit successful", balance });
});

app.post("/withdraw", (req, res) => {
  const { amount } = req.body;
  if (amount > balance) {
    return res.status(400).json({ message: "Insufficient funds" });
  }
  balance = balance - Number(amount);
  res.json({ message: "Withdrawal successful", balance });
});

// ===========================
// START SERVER
// ===========================
app.listen(5002, () => console.log("System 2 running on port 5002"));
