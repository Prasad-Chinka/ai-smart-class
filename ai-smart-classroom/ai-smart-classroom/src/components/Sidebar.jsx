import "./Sidebar.css";

const NAV = [
  { id: "dashboard",   icon: "⊞", label: "Dashboard" },
  { id: "images",      icon: "🖼", label: "Image Manager" },
  { id: "assignments", icon: "📋", label: "Assignments" },
  { id: "students",    icon: "👥", label: "Students" },
  { id: "ai",          icon: "✦",  label: "AI Assistant" },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">✦</span>
        <span className="logo-text">SmartClass</span>
      </div>
      <nav className="sidebar-nav">
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">T</div>
          <div className="user-info">
            <p className="user-name">Teacher</p>
            <p className="user-role">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
