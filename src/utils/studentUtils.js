// Shared helpers: every statistic in the dashboard is derived from the JSON data.

export const ATTENDANCE_THRESHOLD = 80; // % - below this is at risk
export const MARKS_THRESHOLD = 40; // % - average below this is at risk

export function getAverageMarks(student) {
  const marks = Object.values(student.marks);
  if (marks.length === 0) return 0;
  return marks.reduce((sum, m) => sum + m, 0) / marks.length;
}

export function getAssignmentPercent(student) {
  const { completed, total } = student.assignments;
  return total > 0 ? (completed / total) * 100 : 0;
}

export function getRiskReasons(student, average = getAverageMarks(student)) {
  const reasons = [];
  if (student.attendance < ATTENDANCE_THRESHOLD) {
    reasons.push(`Attendance below ${ATTENDANCE_THRESHOLD}%`);
  }
  if (average < MARKS_THRESHOLD) {
    reasons.push(`Average marks below ${MARKS_THRESHOLD}%`);
  }
  return reasons;
}

// Adds computed fields to a raw student record.
// `status` is recalculated from the at-risk rule so the table, filters,
// charts and summary cards always agree with each other.
export function enrichStudent(student) {
  const average = getAverageMarks(student);
  const riskReasons = getRiskReasons(student, average);
  return {
    ...student,
    average,
    assignmentPercent: getAssignmentPercent(student),
    riskReasons,
    recordedStatus: student.status,
    status: riskReasons.length > 0 ? "At Risk" : "Good Standing",
  };
}
