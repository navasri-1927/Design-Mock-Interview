import React from "react";
import "./App.css";

function App() {
  return (
    <div className="main-container">
      <div className="left-card">
        <h3>Your Result</h3>

        <div className="score-circle">
          <h1>76</h1>
          <p>of 100</p>
        </div>

        <h2>Great</h2>
        <p className="description">
          You scored higher than 65% of the people who have taken these tests.
        </p>
      </div>

      <div className="right-card">
        <h3>Summary</h3>

        <div className="summary-box reaction">
          <span>⚡ Reaction</span>
          <p><b>80</b> / 100</p>
        </div>

        <div className="summary-box memory">
          <span>🧠 Memory</span>
          <p><b>92</b> / 100</p>
        </div>

        <div className="summary-box verbal">
          <span>💬 Verbal</span>
          <p><b>61</b> / 100</p>
        </div>

        <div className="summary-box visual">
          <span>👁️ Visual</span>
          <p><b>73</b> / 100</p>
        </div>

        <button className="continue-btn">Continue</button>
      </div>
    </div>
  );
}

export default App;
