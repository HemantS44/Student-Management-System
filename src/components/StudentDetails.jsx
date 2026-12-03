import { useEffect, useRef } from "react";

function StudentDetails({ student, onClose }) {
  const cardRef = useRef(null);

  // Scroll the details card into view whenever a new student is selected
  useEffect(() => {
    if (student && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [student]);

  if (!student) {
    return null;
  }

  const { completed, total } = student.assignments;

  return (
    <div className="details-card" ref={cardRef}>
      <div className="details-header">
        <h2>Student Details</h2>
        <button onClick={onClose}>Close</button>
      </div>

      <h3>
        {student.name}{" "}
        <span className={student.status === "At Risk" ? "risk" : "good"}>
          {student.status}
        </span>
      </h3>

      {student.riskReasons.length > 0 && (
        <ul className="risk-reasons">
          {student.riskReasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      )}

      <p>
        <b>Student ID:</b> {student.id}
      </p>
      <p>
        <b>Class:</b> {student.class}
      </p>
      <p>
        <b>Attendance:</b> {student.attendance}%
      </p>
      <p>
        <b>Average Marks:</b> {student.average.toFixed(1)}
      </p>

      <h3>Subject-wise Marks</h3>
      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(student.marks).map(([subject, marks]) => (
            <tr key={subject}>
              <td>{subject}</td>
              <td className={marks < 40 ? "low-value" : ""}>{marks}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Assignment Completion</h3>
      <p>
        Completed: {completed} / {total} ({student.assignmentPercent.toFixed(0)}
        %)
      </p>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${student.assignmentPercent}%` }}
        />
      </div>
    </div>
  );
}

export default StudentDetails;
