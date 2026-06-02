import "./Dashboard.css";

const STATS = [
  { label: "Total Students", value: "124", delta: "+4 this week", color: "var(--accent)" },
  { label: "Assignments",    value: "18",  delta: "3 due today",   color: "var(--accent-yellow)" },
  { label: "Images Stored",  value: "342", delta: "+12 uploaded",  color: "var(--accent-green)" },
  { label: "AI Sessions",    value: "56",  delta: "This month",    color: "var(--accent-pink)" },
];

const RECENT_ACTIVITY = [
  { icon: "🖼", text: "12 images uploaded to 'Physics Chapter 3'", time: "2m ago" },
  { icon: "📋", text: "Assignment 'Math Quiz #5' graded by AI",     time: "18m ago" },
  { icon: "👤", text: "New student Priya Sharma enrolled",           time: "1h ago" },
  { icon: "✦",  text: "AI Assistant answered 8 student queries",    time: "3h ago" },
  { icon: "🖼", text: "Assignment 'Bio Diagrams' images attached",  time: "5h ago" },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening in your classroom.</p>
      </div>

      <div className="stats-grid">
        {STATS.map((s) => (
          <div className="stat-card card" key={s.label}>
            <p className="stat-label">{s.label}</p>
            <p className="stat-value" style={{ color: s.color }}>{s.value}</p>
            <p className="stat-delta">{s.delta}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-bottom">
        <div className="card activity-card">
          <h2>Recent Activity</h2>
          <ul className="activity-list">
            {RECENT_ACTIVITY.map((a, i) => (
              <li className="activity-item" key={i}>
                <span className="activity-icon">{a.icon}</span>
                <span className="activity-text">{a.text}</span>
                <span className="activity-time">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card quick-actions-card">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <button className="qa-btn">📤 Upload Images</button>
            <button className="qa-btn">📋 New Assignment</button>
            <button className="qa-btn">👤 Add Student</button>
            <button className="qa-btn">✦ Ask AI</button>
          </div>
        </div>
      </div>
    </div>
  );
}
