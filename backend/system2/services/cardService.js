const { hashPIN } = require("../utils/crypto");

let cards = {
    "4123456789012345": {
        pinHash: hashPIN("1234"),
        balance: 5000
    }
};

function getCard(cardNumber) {
    return cards[cardNumber];
}

function updateBalance(cardNumber, amountChange) {
    cards[cardNumber].balance += amountChange;
}

module.exports = {
    getCard,
    updateBalance
};
