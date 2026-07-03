import { useState } from "react";
import "../App.css";
import { useNavigate, useLocation } from "react-router-dom";

function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state || {};
  const analysis = data.analysis || {};
  const metadata = data.metadata || {};

  const risk = analysis.risk_score || 0;

  const threatDistribution = [
    {
      label: "Safe",
      value: 100 - risk,
      color: "#22c55e",
      detail: "No suspicious indicators detected.",
    },
    {
      label: "Threat",
      value: risk,
      color: "#ef4444",
      detail: "Potential threats detected.",
    },
  ];

  const [activeSegment, setActiveSegment] = useState("Safe");

  const activeItem =
    threatDistribution.find(({ label }) => label === activeSegment) ??
    threatDistribution[0];

  const chartGradient = threatDistribution
    .map((item, index) => {
      const start = threatDistribution
        .slice(0, index)
        .reduce((sum, current) => sum + current.value, 0);

      const end = start + item.value;

      return `${item.color} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <div className="app">
      <h1>Analysis Result</h1>
      <h2>Static Android Threat Analysis</h2>

      <div className="threat-card">
        <h3>🛡 Threat Score</h3>

        <div className="progress-bar">
          <div
            className="progress"
            style={{ width: `${risk}%` }}
          ></div>
        </div>

        <p className="score">
          {risk}% - {analysis.severity || "Low"}
        </p>

        <p style={{ marginTop: "10px", fontSize: "14px" }}>
          Score calculated from suspicious permissions detected in the APK.
        </p>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h3>📱 App</h3>
          <p>{metadata.app_name || "Unknown"}</p>
        </div>

        <div className="stat-card">
          <h3>🔐 Permissions</h3>
          <p>{metadata.permissions?.length || 0} Found</p>
        </div>

        <div className="stat-card">
          <h3>⚡ Scan Time</h3>
          <p>2.3 sec</p>
        </div>

        <div className="stat-card">
          <h3>🟢 Risk</h3>
          <p>{analysis.severity || "Low"}</p>
        </div>
      </div>

      <div className="chart-card">
        <h3>📊 Threat Distribution</h3>

        <div className="chart-donut-wrap">
          <div
            className="donut-chart"
            style={{
              background: `conic-gradient(${chartGradient})`,
            }}
          >
            <div className="donut-chart__inner">
              <span>{activeItem.label}</span>
              <strong>{activeItem.value}%</strong>
            </div>
          </div>

          <div className="chart-legend">
            {threatDistribution.map((item) => (
              <button
                key={item.label}
                className={`legend-pill ${
                  activeSegment === item.label ? "active" : ""
                }`}
                onMouseEnter={() => setActiveSegment(item.label)}
              >
                <span
                  className="legend-pill__dot"
                  style={{ background: item.color }}
                ></span>

                <span>{item.label}</span>

                <span>{item.value}%</span>
              </button>
            ))}
          </div>
        </div>

        <p className="chart-caption">{activeItem.detail}</p>
      </div>

      <div className="result-box">
        <div className="result-grid">
                    {/* APK Information */}

          <div className="info-card">
            <h3>📱 APK Information</h3>

            <div className="info-row">
              <span>App Name</span>
              <span>{metadata.app_name || "Unknown"}</span>
            </div>

            <div className="info-row">
              <span>Package</span>
              <span>{metadata.package_name || "Unknown"}</span>
            </div>

            <div className="info-row">
              <span>Version</span>
              <span>{metadata.version_name || "Unknown"}</span>
            </div>

            <div className="info-row">
              <span>APK Size</span>
              <span>{metadata.apk_size || 0} MB</span>
            </div>

            <div className="info-row">
              <span>Minimum SDK</span>
              <span>{metadata.min_sdk || "Unknown"}</span>
            </div>

            <div className="info-row">
              <span>Target SDK</span>
              <span>{metadata.target_sdk || "Unknown"}</span>
            </div>
          </div>

          {/* Permissions */}

          <div className="info-card">
            <h3>🔐 Permissions</h3>

            <div className="permission-container">
              {metadata.permissions?.length ? (
                metadata.permissions.map((permission, index) => (
                  <span
                    key={index}
                    className="permission-chip"
                  >
                    {permission
                      .replace("android.permission.", "")
                      .replaceAll("_", " ")}
                  </span>
                ))
              ) : (
                <p>No Permissions Found</p>
              )}
            </div>
          </div>

          {/* Analysis Summary */}

          <div className="summary-card">
            <h3>📋 Analysis Summary</h3>

            <p>{analysis.behavior_summary}</p>

            <br />

            <strong>Possible Data Theft</strong>

            <ul>
              {analysis.possible_data_theft?.length ? (
                analysis.possible_data_theft.map((item, index) => (
                  <li key={index}>{item}</li>
                ))
              ) : (
                <li>None</li>
              )}
            </ul>

            <br />

            <strong>MITRE ATT&CK</strong>

            <ul>
              {analysis.mitre_attack?.length ? (
                analysis.mitre_attack.map((item, index) => (
                  <li key={index}>{item}</li>
                ))
              ) : (
                <li>None</li>
              )}
            </ul>

            <br />

            <strong>OWASP Mobile Risks</strong>

            <ul>
              {analysis.owasp_mobile?.length ? (
                analysis.owasp_mobile.map((item, index) => (
                  <li key={index}>{item}</li>
                ))
              ) : (
                <li>None</li>
              )}
            </ul>
          </div>

          {/* Verdict */}

          <div className="verdict-card">
            <h3>🛡 Overall Verdict</h3>

            <p
              className="safe"
              style={{
                color:
                  analysis.severity === "Critical"
                    ? "red"
                    : analysis.severity === "High"
                    ? "orange"
                    : analysis.severity === "Medium"
                    ? "#facc15"
                    : "#22c55e",
                fontWeight: "bold",
                fontSize: "22px",
              }}
            >
              {analysis.severity?.toUpperCase()}
            </p>

            <p>
              {analysis.severity === "Low"
                ? "No critical threats were detected."
                : analysis.severity === "Medium"
                ? "Moderate risk detected. Review before installation."
                : analysis.severity === "High"
                ? "High risk detected. Installation is NOT recommended."
                : "Critical malware indicators detected. DO NOT INSTALL."}
            </p>
          </div>

        </div>
      </div>
            {/* Security Recommendations */}

      <div className="info-card">
        <h3>🛡 Security Recommendations</h3>

        {analysis.recommendation?.length ? (
          analysis.recommendation.map((item, index) => (
            <p key={index}>✅ {item}</p>
          ))
        ) : (
          <p>No recommendations available.</p>
        )}
      </div>

      {/* Action Buttons */}

      <div className="button-group">
        <button
          className="primary-btn"
          onClick={() => navigate("/upload")}
        >
          Analyze Another APK
        </button>

        <button
          className="secondary-btn"
          onClick={() =>
            window.open(
              "http://127.0.0.1:5000/download_pdf",
              "_blank"
            )
          }
        >
          Download PDF
        </button>

        <button
          className="secondary-btn"
          onClick={() =>
            window.open(
              "http://127.0.0.1:5000/download_json",
              "_blank"
            )
          }
        >
          Download JSON
        </button>

        <button
          className="secondary-btn"
          onClick={() => navigate("/compare")}
        >
          Compare APKs
        </button>
      </div>
    </div>
  );
}

export default ResultsPage;

      