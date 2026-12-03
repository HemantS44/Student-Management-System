import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function PerformanceLineChart({ students }) {
  const data = students.map((s) => ({
    name: s.name,
    "Average Marks": Number(s.average.toFixed(1)),
    Attendance: s.attendance,
  }));

  return (
    <div className="chart-card">
      <h2>Student Performance: Marks vs Attendance</h2>

      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            angle={-35}
            textAnchor="end"
            height={100}
            interval={0}
          />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend verticalAlign="top" />
          <Line
            type="monotone"
            dataKey="Average Marks"
            stroke="#16a34a"
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="Attendance"
            stroke="#6366f1"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceLineChart;
