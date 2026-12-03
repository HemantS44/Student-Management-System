import { useState, useEffect } from "react";
import studentData from "./data/students.json";
import { enrichStudent } from "./utils/studentUtils";

import SummaryCards from "./components/SummaryCards";
import StudentTable from "./components/StudentTable";
import StudentDetails from "./components/StudentDetails";
import StudentBarChart from "./components/StudentBarChart";
import AttendancePieChart from "./components/AttendancePieChart";
import PerformanceLineChart from "./components/PerformanceLineChart";
import Leaderboard from "./components/Leaderboard";

import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Load the JSON dataset and add computed fields (average, status, risk reasons)
  useEffect(() => {
    setStudents(studentData.map(enrichStudent));
  }, []);

  // ---- Dashboard statistics (all derived from the data) ----
  const totalStudents = students.length;

  const avgAttendance =
    totalStudents > 0
      ? students.reduce((sum, s) => sum + s.attendance, 0) / totalStudents
      : 0;

  const avgMarks =
    totalStudents > 0
      ? students.reduce((sum, s) => sum + s.average, 0) / totalStudents
      : 0;

  const atRiskCount = students.filter((s) => s.status === "At Risk").length;

  return (
    <div className="dashboard">
      <h1>Smart Campus Analytics Dashboard</h1>
      <p className="subtitle">
        Student Attendance and Academic Performance Overview
      </p>

      <SummaryCards
        totalStudents={totalStudents}
        avgAttendance={avgAttendance.toFixed(1)}
        avgMarks={avgMarks.toFixed(1)}
        atRiskStudents={atRiskCount}
      />

      <div className="charts-container">
        <StudentBarChart students={students} />
        <AttendancePieChart students={students} />
      </div>

      <PerformanceLineChart students={students} />

      <Leaderboard students={students} onSelectStudent={setSelectedStudent} />

      <StudentTable
        students={students}
        selectedId={selectedStudent?.id}
        onSelectStudent={setSelectedStudent}
      />

      <StudentDetails
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
}

export default App;
