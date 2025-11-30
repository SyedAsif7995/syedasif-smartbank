const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());

app.post("/transaction", async (req, res) => {
    const { cardNumber, pin, amount, type } = req.body;

    // Basic validation
    if (!cardNumber || !pin || !amount || !type)
        return res.status(400).json({ error: "Missing fields" });

    if (amount <= 0) return res.status(400).json({ error: "Amount must be > 0" });

    if (!["withdraw", "topup"].includes(type))
        return res.status(400).json({ error: "Type must be withdraw/topup" });

    // Routing rule
    if (!cardNumber.startsWith("4"))
        return res.status(400).json({ error: "Card range not supported" });

    try {
        const response = await axios.post("http://localhost:5002/process", {
            cardNumber,
            pin,
            amount,
            type,
        });

        return res.json(response.data);
    } catch (err) {
        return res.status(500).json({ error: "System 2 error" });
    }
});

app.listen(5001, () => console.log("System 1 running on port 5001"));
