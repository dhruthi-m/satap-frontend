import { useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

const threatDistribution = [
  { label: "Safe", value: 75, color: "#22c55e", detail: "No suspicious indicators detected." },
  { label: "Warning", value: 15, color: "#facc15", detail: "A few behaviors require manual review." },
  { label: "Critical", value: 10, color: "#ef4444", detail: "Potentially harmful actions were identified." },
];

function ResultsPage() {
  const navigate = useNavigate();
  const [activeSegment, setActiveSegment] = useState("Safe");

  const activeItem = threatDistribution.find(({ label }) => label === activeSegment) ?? threatDistribution[0];

  const chartGradient = threatDistribution
    .map((item, index) => {
      const start = threatDistribution
        .slice(0, index)
        .reduce((sum, current) => sum + current.value, 0);
      const end = start + item.value;
      return `${item.color} ${start}% ${end}%`;
    })
    .join(", ");

  const chartLegend = threatDistribution.map((item) => (
    <button
      key={item.label}
      type="button"
      className={`legend-pill ${activeSegment === item.label ? "active" : ""}`}
      onMouseEnter={() => setActiveSegment(item.label)}
      onFocus={() => setActiveSegment(item.label)}
    >
      <span className="legend-pill__dot" style={{ background: item.color }} />
      <span className="legend-pill__label">{item.label}</span>
      <span className="legend-pill__value">{item.value}%</span>
    </button>
  ));

  return (
    <div className="app">
      <h1>Analysis Result</h1>
      <h2>Static Android Threat Analysis</h2>

      <div className="threat-card">
        <h3>🛡 Threat Score</h3>

        <div className="progress-bar">
          <div className="progress"></div>
        </div>

        <p className="score">22% - Low Risk</p>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h3>📱 App</h3>
          <p>WhatsApp</p>
        </div>

        <div className="stat-card">
          <h3>🔐 Permissions</h3>
          <p>4 Found</p>
        </div>

        <div className="stat-card">
          <h3>⚡ Scan Time</h3>
          <p>2.3 sec</p>
        </div>

        <div className="stat-card">
          <h3>🟢 Risk</h3>
          <p>Low</p>
        </div>
      </div>

      <div className="chart-card">
        <h3>📊 Threat Distribution</h3>

        <div className="chart-donut-wrap">
          <div
            className="donut-chart"
            style={{ background: `conic-gradient(${chartGradient})` }}
            role="img"
            aria-label="Threat distribution chart"
          >
            <div className="donut-chart__inner">
              <span>{activeItem.label}</span>
              <strong>{activeItem.value}%</strong>
            </div>
          </div>

          <div className="chart-legend">{chartLegend}</div>
        </div>

        <p className="chart-caption">{activeItem.detail}</p>
      </div>

      <div className="result-box">
        <div className="result-grid">
          <div className="info-card">
            <h3>📱 APK Information</h3>

            <div className="info-row">
              <span>App Name</span>
              <span>WhatsApp</span>
            </div>

            <div className="info-row">
              <span>Package</span>
              <span>com.whatsapp</span>
            </div>

            <div className="info-row">
              <span>Version</span>
              <span>2.25.1</span>
            </div>

            <div className="info-row">
              <span>APK Size</span>
              <span>34.8 MB</span>
            </div>
          </div>

          <div className="info-card">
            <h3>🔐 Permissions</h3>

            <div className="permission-container">
              <span className="permission-chip">Camera</span>
              <span className="permission-chip">Contacts</span>
              <span className="permission-chip">Location</span>
              <span className="permission-chip">Internet</span>
            </div>
          </div>

          <div className="summary-card">
            <h3>📋 Analysis Summary</h3>

            <p>✔ No malware signatures detected</p>
            <p>✔ No suspicious permissions found</p>
            <p>✔ Static analysis completed successfully</p>
            <p>✔ APK appears safe to install</p>
          </div>

          <div className="verdict-card">
            <h3>🛡 Overall Verdict</h3>

            <p className="safe">🟢 SAFE TO INSTALL</p>
            <p>No critical threats were detected.</p>
          </div>
        </div>
      </div>

      <div className="button-group">
        <button className="primary-btn" onClick={() => navigate("/upload")}>
          Analyze Another APK
        </button>

        <button className="secondary-btn" onClick={() => alert("PDF Report feature coming soon!")}>
          Download Report
        </button>
      </div>
    </div>
  );
}

export default ResultsPage;