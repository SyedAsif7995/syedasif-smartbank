let transactions = [];   // stored only in System 2

function logTransaction(tx) {
    transactions.push({
        id: transactions.length + 1,
        timestamp: new Date(),
        ...tx
    });
}

function getAllTransactions() {
    return transactions;
}

function getTransactionsByCard(cardNumber) {
    return transactions.filter(t => t.cardNumber === cardNumber);
}

module.exports = {
    logTransaction,
    getAllTransactions,
    getTransactionsByCard
};
