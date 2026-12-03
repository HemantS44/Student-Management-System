import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ATTENDANCE_THRESHOLD } from "../utils/studentUtils";

function AttendancePieChart({ students }) {
  const above = students.filter(
    (s) => s.attendance >= ATTENDANCE_THRESHOLD
  ).length;
  const below = students.length - above;

  const data = [
    { name: `${ATTENDANCE_THRESHOLD}% or Above`, value: above },
    { name: `Below ${ATTENDANCE_THRESHOLD}%`, value: below },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div className="chart-card">
      <h2>Attendance Overview</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AttendancePieChart;
