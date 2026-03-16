import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    const updatedTasks = [...tasks, task.trim()].sort();
    setTasks(updatedTasks);
    setTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f0f4ff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Arial, sans-serif" }}>
      <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "30px", width: "360px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
        
        <h2 style={{ textAlign: "center", color: "#4338ca", marginBottom: "24px" }}>📝 Todo List</h2>

        {/* Input Row */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a task..."
            style={{
              flex: 1, padding: "10px", fontSize: "15px",
              borderRadius: "8px", border: "2px solid #c7d2fe", outline: "none"
            }}
          />
          <button
            onClick={addTask}
            style={{
              padding: "10px 16px", backgroundColor: "#4338ca", color: "#fff",
              border: "none", borderRadius: "8px", fontSize: "15px",
              fontWeight: "bold", cursor: "pointer"
            }}
          >
            Add
          </button>
        </div>

        {/* Task List */}
        {tasks.length === 0 ? (
          <p style={{ textAlign: "center", color: "#9ca3af" }}>No tasks yet. Add one above!</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {tasks.map((t, index) => (
              <li key={index} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                backgroundColor: "#eef2ff", borderRadius: "8px", padding: "10px 14px",
                marginBottom: "10px"
              }}>
                <span style={{ fontSize: "15px", color: "#1e1b4b" }}>✅ {t}</span>
                <button
                  onClick={() => deleteTask(index)}
                  style={{
                    backgroundColor: "#ef4444", color: "#fff", border: "none",
                    borderRadius: "6px", padding: "6px 10px", cursor: "pointer",
                    fontSize: "13px", fontWeight: "bold"
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TodoApp;
