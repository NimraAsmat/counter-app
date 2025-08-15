import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";

function Counter({ count, onIncrement, onDecrement, milestone, setMilestone }) {
  const [message, setMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (count > 0) setMessage("Keep going!");
    else if (count < 0) setMessage("Careful! You’re in negative.");
    else setMessage("Reset to zero.");
  }, [count]);

  // Handle toast and confetti
  useEffect(() => {
    if (milestone) {
      setShowToast(true);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });

      const timer = setTimeout(() => {
        setShowToast(false);
        setMilestone(null); // reset milestone after toast
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [milestone, setMilestone]);

  return (
    <div
      className="counter-container"
      style={{ animation: count < 0 ? "shake 0.3s" : "none" }}
    >
      <h2
        style={{
          color: count > 0 ? "green" : count < 0 ? "red" : "navy",
          transition: "color 0.3s ease-in-out",
        }}
      >
        Counter Value: {count}
      </h2>
      <p style={{ color: "#fff", fontWeight: "bold" }}>{message}</p>
      <div className="btn-group">
        <button className="btn increment" onClick={onIncrement}>
          Increment
        </button>
        <button className="btn decrement" onClick={onDecrement}>
          Decrement
        </button>
      </div>

      {/* Toast Popup */}
      {showToast && (
        <div className="toast">🎊 Congratulations! You reached {milestone}!</div>
      )}
    </div>
  );
}

export default Counter;







