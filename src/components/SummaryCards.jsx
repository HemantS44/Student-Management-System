
function SummaryCards({ totalStudents, avgAttendance, avgMarks, atRiskStudents }) {
  return (
    <div className="summary-container">

      <div className="summary-card">
        <h3>Total Students</h3>
        <h2>{totalStudents}</h2>
        <p>Students enrolled</p>
      </div>

      <div className="summary-card">
        <h3>Average Attendance</h3>
        <h2>{avgAttendance}%</h2>
        <p>Overall attendance</p>
      </div>

      <div className="summary-card">
        <h3>Average Marks</h3>
        <h2>{avgMarks}%</h2>
        <p>Academic performance</p>
      </div>

      <div className="summary-card">
        <h3>At-Risk Students</h3>
        <h2>{atRiskStudents}</h2>
        <p>Require attention</p>
      </div>

    </div>
  );
}

export default SummaryCards;
