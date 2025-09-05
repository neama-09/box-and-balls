import React, { useState } from "react";

function App() {
  const [initial, setInitial] = useState("");
  const [boxes, setBoxes] = useState({
    A: 0, 
    B: 0, 
    C: 0, 
    D: 0, 
  });
  const initializeBoxes = () => {
    if (initial === "" || initial <= 0) {
      alert("Please enter a valid positive number.");
      return;
    }
    const x = parseInt(initial);
    setBoxes({
      A: x,
      B: 2 * x,
      C: 4 * x,
      D: 8 * x,
    });
  };

  const choice1 = () => {
    setBoxes((prev) => ({
      A: prev.A * 2,
      B: prev.B * 2,
      C: prev.C * 2,
      D: prev.D * 2,
    }));
  };


  const choice2 = () => {
    setBoxes((prev) => {
      const total = prev.A + prev.B + prev.C;
      return {
        A: 0,
        B: 0,
        C: 0,
        D: prev.D + total,
      };
    });
  };


  const choice3 = () => {
    setBoxes((prev) => ({
      A: 0,
      B: prev.B + prev.A,
      C: 0,
      D: prev.D + prev.C,
    }));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>🎮 Ball Box Game Checker</h2>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="number"
          value={initial}
          onChange={(e) => setInitial(e.target.value)}
          placeholder="Enter initial value"
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button
          onClick={initializeBoxes}
          style={{ padding: "8px 15px", cursor: "pointer" }}
        >
          Set Initial Values
        </button>
      </div>
      <div style={{ marginBottom: "20px" }}>
        <button onClick={choice1} style={{ margin: "5px", padding: "8px 15px" }}>
          Choice 1: Double Balls
        </button>
        <button onClick={choice2} style={{ margin: "5px", padding: "8px 15px" }}>
          Choice 2: Empty & Push
        </button>
        <button onClick={choice3} style={{ margin: "5px", padding: "8px 15px" }}>
          Choice 3: Odd → Even
        </button>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <div style={{ background: "violet", padding: "20px", borderRadius: "10px" }}>
          <h3>Box A</h3>
          <p>{boxes.A} balls</p>
        </div>
        <div style={{ background: "orange", padding: "20px", borderRadius: "10px" }}>
          <h3>Box B</h3>
          <p>{boxes.B} balls</p>
        </div>
        <div style={{ background: "lightgreen", padding: "20px", borderRadius: "10px" }}>
          <h3>Box C</h3>
          <p>{boxes.C} balls</p>
        </div>
        <div style={{ background: "lightgray", padding: "20px", borderRadius: "10px" }}>
          <h3>Box D</h3>
          <p>{boxes.D} balls</p>
        </div>
      </div>
    </div>
  );
}

export default App;
