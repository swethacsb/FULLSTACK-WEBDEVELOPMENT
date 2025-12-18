import React, { useState } from "react";

const AttendanceTracker = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "Alice", isPresent: false },
    { id: 2, name: "Bob", isPresent: true },
    { id: 3, name: "Charlie", isPresent: false },
  ]);

  const toggleStatus = (id) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id
          ? { ...student, isPresent: !student.isPresent }
          : student
      )
    );
  };

  const presentCount = students.filter((s) => s.isPresent).length;
  const absentCount = students.length - presentCount;

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>📋 Class Attendance Tracker</h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td style={tdStyle}>{student.name}</td>

              <td
                style={{
                  ...tdStyle,
                  color: student.isPresent ? "green" : "red",
                  fontWeight: "bold",
                }}
              >
                {student.isPresent ? "Present" : "Absent"}
              </td>

              <td style={tdStyle}>
                <button
                  onClick={() => toggleStatus(student.id)}
                  style={{
                    padding: "6px 12px",
                    cursor: "pointer",
                    backgroundColor: student.isPresent ? "#dc3545" : "#28a745",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                  }}
                >
                  {student.isPresent ? "Mark Absent" : "Mark Present"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "20px" }}>
        <strong>Total Students:</strong> {students.length} <br />
        <strong>Present:</strong> {presentCount} <br />
        <strong>Absent:</strong> {absentCount}
      </div>
    </div>
  );
};

const thStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  backgroundColor: "#f2f2f2",
};

const tdStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  textAlign: "center",
};

export default AttendanceTracker;
