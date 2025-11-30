const crypto = require("crypto");

function hashPIN(pin) {
    return crypto.createHash("sha256").update(pin).digest("hex");
}

module.exports = { hashPIN };
