import { useState, useRef } from "react";
import "./ImageManager.css";

const INITIAL_IMAGES = [
  { id: 1, name: "Physics_Diagram_Ch3.png",  tag: "Physics",  size: "1.2 MB", date: "2024-06-01", preview: "https://placehold.co/200x140/1a1e2a/6c8fff?text=Physics" },
  { id: 2, name: "Bio_Cell_Structure.jpg",   tag: "Biology",  size: "890 KB", date: "2024-06-01", preview: "https://placehold.co/200x140/1a1e2a/4ecca3?text=Biology" },
  { id: 3, name: "Math_Quiz_Sheet.png",      tag: "Math",     size: "540 KB", date: "2024-05-30", preview: "https://placehold.co/200x140/1a1e2a/ffd166?text=Math" },
  { id: 4, name: "History_Map_WW2.jpg",      tag: "History",  size: "2.1 MB", date: "2024-05-29", preview: "https://placehold.co/200x140/1a1e2a/ff6c9d?text=History" },
  { id: 5, name: "Chemistry_Periodic.png",   tag: "Chemistry",size: "1.8 MB", date: "2024-05-28", preview: "https://placehold.co/200x140/1a1e2a/6c8fff?text=Chem" },
  { id: 6, name: "Geo_Plate_Tectonics.jpg",  tag: "Geography",size: "3.4 MB", date: "2024-05-27", preview: "https://placehold.co/200x140/1a1e2a/4ecca3?text=Geo" },
];

const TAG_COLORS = {
  Physics: "badge-blue", Biology: "badge-green", Math: "badge-yellow",
  History: "badge-pink", Chemistry: "badge-blue", Geography: "badge-green",
};

export default function ImageManager() {
  const [images, setImages]       = useState(INITIAL_IMAGES);
  const [search, setSearch]       = useState("");
  const [filterTag, setFilterTag] = useState("All");
  const [view, setView]           = useState("grid"); // grid | list
  const [selected, setSelected]   = useState([]);
  const [dragging, setDragging]   = useState(false);
  const inputRef = useRef();

  const allTags = ["All", ...new Set(INITIAL_IMAGES.map((i) => i.tag))];

  const filtered = images.filter((img) => {
    const matchSearch = img.name.toLowerCase().includes(search.toLowerCase());
    const matchTag    = filterTag === "All" || img.tag === filterTag;
    return matchSearch && matchTag;
  });

  const handleFiles = (files) => {
    const newImgs = Array.from(files).map((f, idx) => ({
      id: Date.now() + idx,
      name: f.name,
      tag: "Uncategorized",
      size: (f.size / 1024).toFixed(0) + " KB",
      date: new Date().toISOString().split("T")[0],
      preview: URL.createObjectURL(f),
    }));
    setImages((prev) => [...newImgs, ...prev]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const deleteSelected = () => {
    setImages((prev) => prev.filter((img) => !selected.includes(img.id)));
    setSelected([]);
  };

  return (
    <div className="image-manager">
      <div className="page-header">
        <h1>Image Manager</h1>
        <p>Upload, organise, and attach images to assignments.</p>
      </div>

      {/* Upload Zone */}
      <div
        className={`upload-zone ${dragging ? "dragging" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <input
          ref={inputRef} type="file" accept="image/*" multiple hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
        <span className="upload-icon">📤</span>
        <p className="upload-text">Drag & drop images here, or <span>browse</span></p>
        <p className="upload-hint">Supports PNG, JPG, GIF, WebP</p>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <input
          className="search-input" placeholder="🔍  Search images…"
          value={search} onChange={(e) => setSearch(e.target.value)}
        />
        <div className="tag-filters">
          {allTags.map((t) => (
            <button
              key={t}
              className={`tag-btn ${filterTag === t ? "active" : ""}`}
              onClick={() => setFilterTag(t)}
            >{t}</button>
          ))}
        </div>
        <div className="view-toggle">
          <button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")}>⊞</button>
          <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>☰</button>
        </div>
        {selected.length > 0 && (
          <button className="btn btn-ghost delete-btn" onClick={deleteSelected}>
            🗑 Delete ({selected.length})
          </button>
        )}
      </div>

      {/* Image Grid / List */}
      {view === "grid" ? (
        <div className="image-grid">
          {filtered.map((img) => (
            <div
              key={img.id}
              className={`image-card ${selected.includes(img.id) ? "selected" : ""}`}
              onClick={() => toggleSelect(img.id)}
            >
              <div className="image-thumb">
                <img src={img.preview} alt={img.name} />
                {selected.includes(img.id) && <div className="check-overlay">✓</div>}
              </div>
              <div className="image-info">
                <p className="image-name" title={img.name}>{img.name}</p>
                <div className="image-meta">
                  <span className={`badge ${TAG_COLORS[img.tag] || "badge-blue"}`}>{img.tag}</span>
                  <span className="image-size">{img.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <table className="image-table">
          <thead>
            <tr><th></th><th>Name</th><th>Tag</th><th>Size</th><th>Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((img) => (
              <tr key={img.id} className={selected.includes(img.id) ? "selected" : ""}>
                <td>
                  <input
                    type="checkbox" checked={selected.includes(img.id)}
                    onChange={() => toggleSelect(img.id)}
                  />
                </td>
                <td className="table-name">
                  <img src={img.preview} alt="" className="table-thumb" />
                  {img.name}
                </td>
                <td><span className={`badge ${TAG_COLORS[img.tag] || "badge-blue"}`}>{img.tag}</span></td>
                <td>{img.size}</td>
                <td>{img.date}</td>
                <td>
                  <button className="btn btn-ghost btn-sm" onClick={() => setImages(images.filter(i => i.id !== img.id))}>
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No images found. Try uploading some!</p>
        </div>
      )}
    </div>
  );
}
