import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function StudentBarChart({ students }) {
  // Subjects are read from the data itself
  const subjects = students.length > 0 ? Object.keys(students[0].marks) : [];

  const data = subjects.map((subject) => {
    const total = students.reduce((sum, s) => sum + s.marks[subject], 0);
    return {
      subject,
      average: Number((total / students.length).toFixed(1)),
    };
  });

  return (
    <div className="chart-card">
      <h2>Subject-wise Average Marks</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="subject" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Bar dataKey="average" name="Average Marks" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StudentBarChart;
