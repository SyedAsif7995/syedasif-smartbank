import "./History.css";

function History({ history, onBack }) {
  return (
    <div className="history-container">
      <h2 className="history-title">Transaction History</h2>

      {history.length === 0 ? (
        <p className="no-data">No transactions yet.</p>
      ) : (
        <div className="history-list">
          {history.map((item, index) => (
            <div
              key={index}
              className={`history-card ${
                item.type === "Deposit" ? "deposit" : "withdraw"
              }`}
            >
              <p className="type">
                <strong>{item.type}</strong> - ₹{item.amount}
              </p>
              <p className="time">{item.time}</p>
            </div>
          ))}
        </div>
      )}

      <button className="back-btn" onClick={onBack}>
        ⬅ Back
      </button>
    </div>
  );
}

export default History;
