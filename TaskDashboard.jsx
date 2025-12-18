import React, { useState } from "react";

const TaskDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page refresh

    if (!taskInput.trim()) return;

    setTasks((prevTasks) => [
      ...prevTasks,
      {
        id: Date.now(),
        title: taskInput,
      },
    ]);

    setTaskInput("");
  };

  // Remove task
  const removeTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <div style={styles.container}>
      <h2>📝 Task Dashboard</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Enter task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>
          Add Task
        </button>
      </form>

      {/* TASK LIST */}
      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul style={styles.list}>
          {tasks.map((task) => (
            <li key={task.id} style={styles.listItem}>
              {task.title}
              <button
                onClick={() => removeTask(task.id)}
                style={styles.deleteButton}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// Styles
const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontFamily: "Arial",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  addButton: {
    padding: "8px 12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px",
    borderBottom: "1px solid #ddd",
  },
  deleteButton: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
};

export default TaskDashboard;
