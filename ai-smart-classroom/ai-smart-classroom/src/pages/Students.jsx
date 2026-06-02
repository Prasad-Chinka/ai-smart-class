import { useState } from "react";
import "./Students.css";

const STUDENTS = [
  { id: 1, name: "Aarav Singh",    grade: "10A", email: "aarav@school.edu",  submissions: 14, score: 88 },
  { id: 2, name: "Priya Sharma",   grade: "10A", email: "priya@school.edu",  submissions: 16, score: 94 },
  { id: 3, name: "Rohan Mehta",    grade: "10B", email: "rohan@school.edu",  submissions: 11, score: 76 },
  { id: 4, name: "Sneha Patil",    grade: "10B", email: "sneha@school.edu",  submissions: 15, score: 91 },
  { id: 5, name: "Karan Joshi",    grade: "10A", email: "karan@school.edu",  submissions: 9,  score: 68 },
  { id: 6, name: "Ananya Reddy",   grade: "10C", email: "ananya@school.edu", submissions: 17, score: 97 },
];

export default function Students() {
  const [search, setSearch] = useState("");
  const filtered = STUDENTS.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.grade.toLowerCase().includes(search.toLowerCase())
  );

  const scoreColor = (s) => s >= 90 ? "var(--accent-green)" : s >= 75 ? "var(--accent)" : "var(--accent-yellow)";

  return (
    <div className="students">
      <div className="page-header">
        <h1>Students</h1>
        <p>View and manage enrolled students and their progress.</p>
      </div>

      <div className="toolbar" style={{ marginBottom: 20 }}>
        <input
          className="search-input" style={{ maxWidth: 300 }}
          placeholder="🔍  Search students…"
          value={search} onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-primary" style={{ marginLeft: "auto" }}>+ Add Student</button>
      </div>

      <div className="students-grid">
        {filtered.map((s) => (
          <div className="student-card card" key={s.id}>
            <div className="student-avatar">{s.name.split(" ").map(n => n[0]).join("")}</div>
            <p className="student-name">{s.name}</p>
            <p className="student-email">{s.email}</p>
            <div className="student-meta">
              <span className="badge badge-blue">{s.grade}</span>
              <span className="student-stat">{s.submissions} assignments</span>
            </div>
            <div className="score-bar-wrap">
              <div className="score-label">
                <span>Avg. Score</span>
                <span style={{ color: scoreColor(s.score), fontWeight: 700 }}>{s.score}%</span>
              </div>
              <div className="score-bar-bg">
                <div className="score-bar-fill" style={{ width: `${s.score}%`, background: scoreColor(s.score) }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
