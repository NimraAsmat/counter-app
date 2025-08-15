import React, { useState } from "react";
import Counter from "./Counter";
import "./App.css";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [milestones, setMilestones] = useState(
    JSON.parse(localStorage.getItem("milestones")) || []
  );
  const [currentMilestone, setCurrentMilestone] = useState(null); 
  // Increment with milestone check
  const handleIncrement = () => {
    const newCount = count + step;
    setCount(newCount);

    if (newCount % 10 === 0 && newCount !== 0) {
      const milestoneData = {
        milestone: `Reached ${newCount}`,
        date: new Date().toLocaleString(),
      };

      const updatedMilestones = [...milestones, milestoneData];
      setMilestones(updatedMilestones);
      localStorage.setItem("milestones", JSON.stringify(updatedMilestones));

      // Trigger toast in Counter
      setCurrentMilestone(newCount);
    }
  };

  // Decrement
  const handleDecrement = () => setCount((prev) => prev - step);

  // Show milestone history
  const toggleMilestoneHistory = () => setShowHistory(true);

  // Clear milestone history
  const clearHistory = () => {
    localStorage.removeItem("milestones");
    setMilestones([]);
    alert("✅ Milestone history cleared!");
  };

  // Welcome Screen
  if (showWelcome) {
    return (
      <div className="welcome-screen">
        <h1>
          Welcome to <span className="namal-text">Namal</span> React Counter App
        </h1>
        <button className="start-btn" onClick={() => setShowWelcome(false)}>
          Begin
        </button>
      </div>
    );
  }

  // History Screen
  if (showHistory) {
    return (
      <div className="history-screen">
        <h1>
          Milestone History{" "}
          {milestones.length > 0 && (
            <button className="clear-btn" onClick={clearHistory}>
              🗑 Clear
            </button>
          )}
        </h1>
        {milestones.length > 0 ? (
          <div className="history-container">
            <ul>
              {milestones.map((m, index) => (
                <li key={index}>
                  {m.milestone} - <small>{m.date}</small>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p>No milestones yet!</p>
        )}
        <button className="back-btn" onClick={() => setShowHistory(false)}>
          Back
        </button>
      </div>
    );
  }

  // Main App Screen
  return (
    <div className="app-container">
      <h1>React Counter App</h1>

      <div className="step-input-container">
        <label htmlFor="step" className="step-label">
          Step Size:
        </label>
        <input
          id="step"
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          min="1"
          className="step-input"
        />
      </div>

      <Counter
        count={count}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        milestone={currentMilestone} 
        setMilestone={setCurrentMilestone} 
      />

      <button className="milestone-btn" onClick={toggleMilestoneHistory}>
        View Milestone History
      </button>
    </div>
  );
}

export default App;

