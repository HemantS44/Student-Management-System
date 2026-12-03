# Smart Campus Analytics Dashboard (Lab 8)

An interactive dashboard built with **React + Vite** and **Recharts** that analyses student attendance, academic performance and assignment completion from a predefined JSON dataset (`src/data/students.json`, 20 students). No backend is used.

## How to run

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Implemented features

| # | Requirement | Where |
|---|-------------|-------|
| 1 | **Dashboard summary cards** – total students, average attendance, average marks, at-risk count | `SummaryCards.jsx`, calculated in `App.jsx` with `reduce()` / `filter()` |
| 2 | **Student records table** | `StudentTable.jsx` |
| 3 | **Search & filter** – search by name/ID, filter by class and status, sort by name / ID / attendance / average marks (asc/desc), clear filters | `StudentTable.jsx` |
| 4 | **Charts (Recharts)** – bar (subject-wise average marks), pie (attendance ≥ 75% vs < 75%), line (average marks vs attendance per student) | `StudentBarChart.jsx`, `AttendancePieChart.jsx`, `PerformanceLineChart.jsx` |
| 5 | **At-risk identification** – attendance < 75% **or** average marks < 40%; flagged in the table, summary card, and details panel with the reasons | `utils/studentUtils.js` |
| 6 | **Student details** – click any row to see ID, class, attendance, average, subject-wise marks, assignment progress bar and risk reasons | `StudentDetails.jsx` |
| 7 | **Additional feature: Performance Leaderboard** – rank students by average marks, attendance or assignment completion (Top 3 / 5 / 10); click an entry to open its details | `Leaderboard.jsx` |

## React concepts used

- Functional & reusable components, data passed through **props**
- **useState** for students, selected student, search/filter/sort and leaderboard options
- **useEffect** to load the JSON dataset (and to scroll the details panel into view)
- **useRef** for the details panel scroll
- Event handling (`onChange`, `onClick`) and conditional rendering (details panel, empty-table message, risk reasons)
- Array methods: `map()`, `filter()`, `reduce()`, `sort()`

## No hardcoded values

All statistics and charts are generated from the JSON data. Class/status filter options and chart subjects are also read from the data. The at-risk thresholds (75% / 40%) are defined once in `utils/studentUtils.js`.

**Note on status:** a student's displayed status is recomputed from the at-risk rule rather than copied from the JSON `status` field, so the table, filters, charts and summary cards always agree.

## Project structure

```
src/
├── App.jsx
├── App.css
├── data/students.json
├── utils/studentUtils.js
└── components/
    ├── SummaryCards.jsx
    ├── StudentTable.jsx
    ├── StudentDetails.jsx
    ├── StudentBarChart.jsx
    ├── AttendancePieChart.jsx
    ├── PerformanceLineChart.jsx
    └── Leaderboard.jsx
```

## Future extension

The same app can be connected to a MERN backend by replacing the JSON import in `App.jsx` with a REST API call.
