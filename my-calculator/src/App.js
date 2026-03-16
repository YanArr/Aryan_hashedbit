import { useState } from "react";

export default function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const handleOperation = (op) => {
    const a = Number(num1);
    const b = Number(num2);
    switch (op) {
      case "+": setResult(a + b); break;
      case "-": setResult(a - b); break;
      case "*": setResult(a * b); break;
      case "%": b === 0 ? setResult("Error") : setResult(a % b); break;
      default: setResult("Invalid");
    }
  };

  const handleClear = () => {
    setNum1("");
    setNum2("");
    setResult("");
  };

  return (
    <div style={{
      backgroundColor: "#f0f4ff",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        padding: "30px",
        width: "300px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        textAlign: "center",
      }}>

        {/* Title */}
        <h2 style={{ color: "#333", marginBottom: "20px", fontSize: "24px" }}>
          🧮 Calculator
        </h2>

        {/* Result Box */}
        <div style={{
          backgroundColor: "#eef2ff",
          border: "2px solid #c7d2fe",
          borderRadius: "10px",
          padding: "14px",
          fontSize: "28px",
          fontWeight: "bold",
          color: "#4338ca",
          marginBottom: "20px",
          minHeight: "56px",
        }}>
          {result !== "" ? result : "0"}
        </div>

        {/* Input 1 */}
        <input
          type="number"
          placeholder="First number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "2px solid #c7d2fe",
            marginBottom: "12px",
            boxSizing: "border-box",
            outline: "none",
          }}
        />

        {/* Input 2 */}
        <input
          type="number"
          placeholder="Second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "2px solid #c7d2fe",
            marginBottom: "20px",
            boxSizing: "border-box",
            outline: "none",
          }}
        />

        {/* Operation Buttons */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "12px",
        }}>
          <button onClick={() => handleOperation("+")} style={btnStyle("#22c55e")}>➕ Add</button>
          <button onClick={() => handleOperation("-")} style={btnStyle("#ef4444")}>➖ Subtract</button>
          <button onClick={() => handleOperation("*")} style={btnStyle("#3b82f6")}>✖️ Multiply</button>
          <button onClick={() => handleOperation("%")} style={btnStyle("#f59e0b")}>➗ Modulo</button>
        </div>

        {/* Clear Button */}
        <button
          onClick={handleClear}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#e5e7eb",
            color: "#374151",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🗑️ Clear
        </button>

      </div>
    </div>
  );
}

function btnStyle(color) {
  return {
    backgroundColor: color,
    color: "white",
    border: "none",
    borderRadius: "10px",
    padding: "14px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  };
}