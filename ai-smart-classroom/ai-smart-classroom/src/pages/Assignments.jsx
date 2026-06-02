import { useState } from "react";
import "./Assignments.css";

const INITIAL = [
  { id: 1, title: "Physics Lab Report", subject: "Physics", due: "2024-06-10", status: "Active",   attachments: 3, submissions: 18 },
  { id: 2, title: "Biology Cell Diagram", subject: "Biology", due: "2024-06-08", status: "Active",   attachments: 2, submissions: 21 },
  { id: 3, title: "Math Quiz #5",         subject: "Math",    due: "2024-06-05", status: "Graded",   attachments: 1, submissions: 25 },
  { id: 4, title: "History Essay WW2",    subject: "History", due: "2024-06-12", status: "Draft",    attachments: 4, submissions: 0 },
];

const STATUS_BADGE = { Active: "badge-blue", Graded: "badge-green", Draft: "badge-yellow" };

export default function Assignments() {
  const [assignments, setAssignments] = useState(INITIAL);
  const [showForm, setShowForm]       = useState(false);
  const [form, setForm]               = useState({ title: "", subject: "", due: "", status: "Draft" });

  const handleCreate = () => {
    if (!form.title || !form.subject) return;
    setAssignments([
      { id: Date.now(), ...form, attachments: 0, submissions: 0 },
      ...assignments,
    ]);
    setForm({ title: "", subject: "", due: "", status: "Draft" });
    setShowForm(false);
  };

  return (
    <div className="assignments">
      <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h1>Assignments</h1>
          <p>Create and manage assignments with image attachments.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          + New Assignment
        </button>
      </div>

      {showForm && (
        <div className="card create-form">
          <h2>New Assignment</h2>
          <div className="form-grid">
            <div className="field">
              <label>Title</label>
              <input placeholder="Assignment title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="field">
              <label>Subject</label>
              <input placeholder="e.g. Physics" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div className="field">
              <label>Due Date</label>
              <input type="date" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} />
            </div>
            <div className="field">
              <label>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option>Draft</option>
                <option>Active</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleCreate}>Create</button>
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="assignment-list">
        {assignments.map((a) => (
          <div className="assignment-row card" key={a.id}>
            <div className="asgn-left">
              <div className="asgn-icon">{a.subject[0]}</div>
              <div>
                <p className="asgn-title">{a.title}</p>
                <p className="asgn-subject">{a.subject} • Due {a.due || "—"}</p>
              </div>
            </div>
            <div className="asgn-right">
              <span className={`badge ${STATUS_BADGE[a.status]}`}>{a.status}</span>
              <span className="asgn-stat">🖼 {a.attachments} images</span>
              <span className="asgn-stat">👥 {a.submissions} submitted</span>
              <button className="btn btn-ghost btn-sm">View</button>
              <button className="btn btn-ghost btn-sm">📎 Attach</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
