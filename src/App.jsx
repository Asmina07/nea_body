import { useState } from "react";
import "./App.css";
import NotificationIcon from './assets/container.png';

import SearchIcon from './assets/a.png';
import HelpIcon from './assets/b.png';
import inboxIcon from './assets/d.png';
import draftsIcon from './assets/f.png';
import sentIcon from './assets/e.png';
import archiveIcon from './assets/icon.png';
import settingsIcon from './assets/icon2.png'; 
import logoutIcon from './assets/icon3.png';

const INTERNAL_DEPTS = [
  { id: "hr", name: "Human Resource", desc: "Ensures Labor law" },
  { id: "legal", name: "Legal Affairs", desc: "Policy verification unit" },
  { id: "recruit", name: "Recruitment Dept.", desc: "Hiring the right" },
];

const EXTERNAL_DEPTS = [
  { id: "gen", name: "Generation Directorate", desc: "" },
  { id: "trans", name: "Transmission Directorate", desc: "" },
  { id: "fin", name: "Finance Directorate", desc: "" },
  { id: "pm", name: "Project Management dir.", desc: "" },
];

export default function NEACircularManagement() {
  const [activeNav, setActiveNav] = useState("drafts");
  const [circularTitle, setCircularTitle] = useState("");
  const [category, setCategory] = useState("Administrative Policy");
  const [priority, setPriority] = useState("urgent");
  const [selectedInternal, setSelectedInternal] = useState("hr");
  const [selectedExternal, setSelectedExternal] = useState(["fin"]);
  const [bodyText, setBodyText] = useState("");
  const [files] = useState([
    { id: 1, name: "Policy_Framework_2024.pdf", size: "1.2 MB", status: "ok" },
    { id: 2, name: "Raw_Data_Logs.csv", size: "", status: "error", error: "Only PDF, JPG, or PNG allowed." },
  ]);

  const toggleExternal = (id) => {
    setSelectedExternal((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const wordCount = bodyText.trim() ? bodyText.trim().split(/\s+/).length : 0;

  return (
    <div className="nea-app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">NEA</div>
          <div className="logo-text">
            <div className="name">NEA</div>
            <div className="sub">Circular Ledger</div>
          </div>
        </div>

        <button className="send-btn">
          <span>+</span> Send New Circular
        </button>
<nav className="nav-section">
  {[
    { id: "inbox", icon: inboxIcon, label: "Inbox" },
    { id: "drafts", icon: draftsIcon, label: "Drafts" },
    { id: "sent", icon: sentIcon, label: "Sent" },
    { id: "archive", icon: archiveIcon, label: "Archive" },
  ].map((item) => (
    <button
      key={item.id}
      className={`nav-item${activeNav === item.id ? " active" : ""}`}
      onClick={() => setActiveNav(item.id)}
    >
      <img src={item.icon} alt={item.label} className="nav-icon" />
      {item.label}
    </button>
  ))}
</nav>

        <div className="sidebar-footer">
  {[
    { id: "settings", icon: settingsIcon, label: "Settings" },
    { id: "logout", icon: logoutIcon, label: "Logout" },
  ].map((item) => (
    <button
      key={item.id}
      className="nav-item"
      onClick={() => setActiveNav(item.id)}
    >
      <img src={item.icon} alt={item.label} className="nav-icon" />
      {item.label}
    </button>
  ))}
</div>
      </aside>

      {/* MAIN */}
      <div className="main-content">
        {/* TOPBAR */}
        <header className="topbar">
          <span className="topbar-title">NEA Circular Management</span>
          <div className="topbar-right">
           <div className="search-bar">
  <img src={SearchIcon} alt="search" className="icon-img" />
  Search archives...
</div>

<button className="icon-btn">
  <img src={NotificationIcon} alt="notification" className="icon-img" />
</button>

<button className="icon-btn">
  <img src={HelpIcon} alt="help" className="icon-img" />
</button>

            <div className="avatar">U</div>
          </div>
        </header>

        {/* BODY */}
        <div className="page-body">
          <div className="compose-panel">
            <div>
              <div className="official-badge">Official Communication</div>
              <h1 className="page-heading">Compose Circular</h1>
            </div>

            {/* Title + Meta */}
            <div className="card">
              <div className="field-label">Circular Title / Subject</div>
              <input
                className="text-input"
                placeholder="Enter a concise subject line..."
                value={circularTitle}
                onChange={(e) => setCircularTitle(e.target.value)}
              />
              <div className="fields-row">
                <div className="field-group">
                  <div className="field-label">Category</div>
                  <select className="select-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option>Administrative Policy</option>
                    <option>Technical Directive</option>
                    <option>Financial Notice</option>
                    <option>HR Circular</option>
                  </select>
                </div>
                <div className="field-group">
                  <div className="field-label">Priority Level</div>
                  <div className="priority-group">
                    {["routine", "urgent", "confidential"].map((p) => (
                      <button
                        key={p}
                        className={`priority-btn ${p}${priority === p ? " active" : ""}`}
                        onClick={() => setPriority(p)}
                      >
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recipient Selection */}
            <div className="card recipient-card">
              <div className="recipient-header">
                <div>
                  <div className="recipient-title">Recipient Selection</div>
                  <div className="recipient-sub">Define the internal and external distribution list.</div>
                </div>
                <span className="protocol-badge">Through Administration Protocol Active</span>
              </div>
              <div className="recipients-grid">
                <div>
                  <div className="dept-column-title internal">Internal Departments</div>
                  {INTERNAL_DEPTS.map((dept) => (
                    <div
                      key={dept.id}
                      className={`dept-item${selectedInternal === dept.id ? " selected" : ""}`}
                      onClick={() => setSelectedInternal(dept.id)}
                    >
                      <div className="dept-radio" />
                      <div>
                        <div className="dept-name">{dept.name}</div>
                        {dept.desc && <div className="dept-desc">{dept.desc}</div>}
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="dept-column-title external">External Directorates</div>
                  {EXTERNAL_DEPTS.map((dept) => {
                    const isSelected = selectedExternal.includes(dept.id);
                    return (
                      <div
                        key={dept.id}
                        className={`dept-item${isSelected ? " selected external" : ""}`}
                        onClick={() => toggleExternal(dept.id)}
                      >
                        <div className="dept-checkbox">{isSelected ? "✓" : ""}</div>
                        <div>
                          <div className="dept-name">{dept.name}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Editor */}
            <div className="card editor-card">
              <div className="editor-toolbar">
                <div className="toolbar-tools">
                  <button className="tool-btn" title="Bold"><b>B</b></button>
                  <button className="tool-btn" title="Italic"><i>I</i></button>
                  <button className="tool-btn" title="List">☰</button>
                  <div className="tool-divider" />
                  <button className="tool-btn" title="Link">🔗</button>
                </div>
                <span className="word-count">WORD COUNT: {wordCount}</span>
              </div>
              <textarea
                className="editor-textarea"
                placeholder="Commence drafting the official circular text here. Use precise, authoritative language..."
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                rows={10}
              />
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="right-panel">
            <div className="card attach-card">
              <div className="attach-title">ATTACHMENTS</div>
              <div className="attach-sub">Official scans and supporting documents.</div>
              <div className="drop-zone">
                <div className="drop-icon">📄</div>
                <div className="drop-text">Drop files here</div>
                <div className="drop-sub">or click to browse local storage</div>
              </div>
              {files.map((file) =>
                file.status === "ok" ? (
                  <div key={file.id} className="file-item">
                    <span className="file-icon">📄</span>
                    <div className="file-info">
                      <div className="file-name">{file.name}</div>
                      <div className="file-meta">{file.size} · Ready to transmit</div>
                    </div>
                    <button className="file-remove">✕</button>
                  </div>
                ) : (
                  <div key={file.id} className="file-item error">
                    <span className="file-icon">⚠️</span>
                    <div className="file-info">
                      <div className="file-name error">{file.name}</div>
                      <div className="file-meta error">Validation Error: {file.error}</div>
                    </div>
                    <button className="file-remove">🗑️</button>
                  </div>
                )
              )}
            </div>
            <div className="info-banner">
              <span className="info-banner-icon">ℹ️</span>
              Circulars sent before 14:00 will be reviewed by the Directorate on the same business day.
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="compose-footer">
          <div className="autosave">
            <span className="autosave-dot" />
            Draft auto-saved at 11:24 AM
          </div>
          <div className="footer-actions">
            <button className="btn-secondary">Save as Draft</button>
            <button className="btn-secondary">👁 Preview</button>
            <button className="btn-primary">➤ Send Circular</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
