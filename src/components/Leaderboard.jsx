import { useState } from "react";

const METRICS = [
  { key: "average", label: "Average Marks", format: (v) => v.toFixed(1) },
  { key: "attendance", label: "Attendance", format: (v) => `${v}%` },
  {
    key: "assignmentPercent",
    label: "Assignments",
    format: (v) => `${v.toFixed(0)}%`,
  },
];

const MEDALS = ["🥇", "🥈", "🥉"];

// Additional feature: Performance Leaderboard
function Leaderboard({ students, onSelectStudent }) {
  const [metricKey, setMetricKey] = useState("average");
  const [topN, setTopN] = useState(5);

  const metric = METRICS.find((m) => m.key === metricKey);

  const ranked = [...students]
    .sort((a, b) => b[metricKey] - a[metricKey])
    .slice(0, topN);

  const best = ranked.length > 0 ? ranked[0][metricKey] : 0;

  return (
    <div className="table-section">
      <h2>Performance Leaderboard</h2>

      <div className="filter-container">
        <select value={metricKey} onChange={(e) => setMetricKey(e.target.value)}>
          {METRICS.map((m) => (
            <option key={m.key} value={m.key}>
              Rank by {m.label}
            </option>
          ))}
        </select>

        <select value={topN} onChange={(e) => setTopN(Number(e.target.value))}>
          <option value={3}>Top 3</option>
          <option value={5}>Top 5</option>
          <option value={10}>Top 10</option>
        </select>
      </div>

      <ol className="leaderboard">
        {ranked.map((student, index) => (
          <li
            key={student.id}
            className="leaderboard-item"
            onClick={() => onSelectStudent(student)}
          >
            <span className="rank">{MEDALS[index] || `#${index + 1}`}</span>
            <div className="leader-info">
              <div className="leader-row">
                <b>{student.name}</b>
                <span>
                  {student.class} · {metric.format(student[metricKey])}
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${best > 0 ? (student[metricKey] / best) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Leaderboard;
