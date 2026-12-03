import { useState } from "react";
import { ATTENDANCE_THRESHOLD, MARKS_THRESHOLD } from "../utils/studentUtils";

const SORT_OPTIONS = [
  { key: "name", label: "Name" },
  { key: "id", label: "ID" },
  { key: "attendance", label: "Attendance" },
  { key: "average", label: "Average Marks" },
];

function StudentTable({ students, selectedId, onSelectStudent }) {
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [sortKey, setSortKey] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");

  // Filter options come from the data, not hardcoded
  const classes = [...new Set(students.map((s) => s.class))].sort();
  const statuses = [...new Set(students.map((s) => s.status))].sort();

  const query = search.trim().toLowerCase();

  const filteredStudents = students
    .filter(
      (s) =>
        s.name.toLowerCase().includes(query) || String(s.id).includes(query)
    )
    .filter((s) => selectedClass === "All" || s.class === selectedClass)
    .filter((s) => selectedStatus === "All" || s.status === selectedStatus)
    .sort((a, b) => {
      const result =
        sortKey === "name"
          ? a.name.localeCompare(b.name)
          : a[sortKey] - b[sortKey];
      return sortOrder === "asc" ? result : -result;
    });

  const clearFilters = () => {
    setSearch("");
    setSelectedClass("All");
    setSelectedStatus("All");
  };

  return (
    <div className="table-section">
      <h2>Student Records</h2>

      <input
        type="text"
        placeholder="Search by student name or ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="filter-container">
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="All">All Classes</option>
          {classes.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
          {SORT_OPTIONS.map((o) => (
            <option key={o.key} value={o.key}>
              Sort by {o.label}
            </option>
          ))}
        </select>

        <button
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        >
          {sortOrder === "asc" ? "Ascending ↑" : "Descending ↓"}
        </button>

        <button className="secondary-btn" onClick={clearFilters}>
          Clear Filters
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Attendance</th>
              <th>Average Marks</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr
                key={student.id}
                onClick={() => onSelectStudent(student)}
                className={
                  student.id === selectedId ? "row-selected" : "row-clickable"
                }
              >
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.class}</td>
                <td className={student.attendance < ATTENDANCE_THRESHOLD ? "low-value" : ""}>
                  {student.attendance}%
                </td>
                <td className={student.average < MARKS_THRESHOLD ? "low-value" : ""}>
                  {student.average.toFixed(1)}
                </td>
                <td>
                  <span
                    className={student.status === "At Risk" ? "risk" : "good"}
                  >
                    {student.status}
                  </span>
                </td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="6">No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="record-count">
        Showing {filteredStudents.length} of {students.length} students — click
        a row to view details
      </p>
    </div>
  );
}

export default StudentTable;
