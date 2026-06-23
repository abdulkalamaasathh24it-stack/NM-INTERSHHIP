import React, { useState } from "react";
import "./App.css";

function App() {
  const studentsData = [
    { id: 1, name: "John", batch: "Batch A" },
    { id: 2, name: "Alice", batch: "Batch A" },
    { id: 3, name: "Robert", batch: "Batch B" },
    { id: 4, name: "Emma", batch: "Batch B" },
  ];

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [selectedBatch, setSelectedBatch] = useState("All");

  const [attendance, setAttendance] = useState({});

  const markAttendance = (studentId, status) => {
    const key = `${selectedDate}_${studentId}`;

    setAttendance({
      ...attendance,
      [key]: status,
    });
  };

  const filteredStudents =
    selectedBatch === "All"
      ? studentsData
      : studentsData.filter((student) => student.batch === selectedBatch);

  const calculatePercentage = (studentId) => {
    let total = 0;
    let present = 0;

    Object.keys(attendance).forEach((key) => {
      if (key.endsWith(`_${studentId}`)) {
        total++;
        if (attendance[key] === "Present") {
          present++;
        }
      }
    });

    return total === 0 ? 0 : ((present / total) * 100).toFixed(0);
  };

  return (
    <div className="container">
      <h1>Trainer Session Attendance Dashboard</h1>

      <div className="filters">
        <div>
          <label>Select Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div>
          <label>Select Batch</label>
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Batch A">Batch A</option>
            <option value="Batch B">Batch B</option>
          </select>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Batch</th>
            <th>Attendance</th>
            <th>Percentage</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => {
            const key = `${selectedDate}_${student.id}`;

            return (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.batch}</td>

                <td>
                  <button
                    className={`present ${
                      attendance[key] === "Present" ? "active" : ""
                    }`}
                    onClick={() =>
                      markAttendance(student.id, "Present")
                    }
                  >
                    Present
                  </button>

                  <button
                    className={`absent ${
                      attendance[key] === "Absent" ? "active" : ""
                    }`}
                    onClick={() =>
                      markAttendance(student.id, "Absent")
                    }
                  >
                    Absent
                  </button>
                </td>

                <td>{calculatePercentage(student.id)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="summary">
        <h3>Attendance Summary ({selectedDate})</h3>

        {filteredStudents.map((student) => {
          const key = `${selectedDate}_${student.id}`;

          return (
            <p key={student.id}>
              {student.name} :
              <strong>
                {" "}
                {attendance[key] || "Not Marked"}
              </strong>
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default App;