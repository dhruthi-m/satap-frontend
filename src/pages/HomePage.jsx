import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "../App.css";

const features = [
  {
    title: "Static Analysis",
    description: "Inspect APK structure and package metadata without installation.",
    icon: "🧠",
  },
  {
    title: "Malware Detection",
    description: "Surface suspicious indicators and known threat patterns quickly.",
    icon: "🛡️",
  },
  {
    title: "Permission Scanner",
    description: "Review dangerous or excessive access requests at a glance.",
    icon: "🔐",
  },
  {
    title: "Secure Report",
    description: "Generate a concise summary for safer deployment decisions.",
    icon: "📄",
  },
];

const stats = [
  { value: "1.2K+", label: "APKs Scanned" },
  { value: "98.7%", label: "Threats Detected" },
  { value: "99.4%", label: "Detection Accuracy" },
  { value: "1.8s", label: "Average Scan Time" },
];

const steps = ["Upload APK", "Scan", "Analyze", "Report"];

function HomePage() {
  return (
    <div className="app home-page">
      <div className="home-shell">
        <section className="hero-panel">
          <div className="hero-copy">
            <div className="hero-badge">Cybersecurity Intelligence</div>
            <div className="hero-brand">
              <img src={logo} alt="SATAP Logo" className="logo" />
              <span>Static Android Threat Analysis Platform (SATAP)</span>
            </div>
            <h1>Android Malware Detection System</h1>
            <h2>Professional cybersecurity analysis for Android APK threat review.</h2>
            <p className="description">
              Inspect potential risks, permissions, and suspicious indicators before installation
              with a streamlined, analyst-ready workflow.
            </p>
            <div className="hero-feature-list" aria-label="Platform highlights">
              <div className="hero-feature-item">
                <span className="hero-feature-icon">✓</span>
                <span>Static APK Analysis</span>
              </div>
              <div className="hero-feature-item">
                <span className="hero-feature-icon">✓</span>
                <span>Permission Scanner</span>
              </div>
              <div className="hero-feature-item">
                <span className="hero-feature-icon">✓</span>
                <span>Malware Detection</span>
              </div>
              <div className="hero-feature-item">
                <span className="hero-feature-icon">✓</span>
                <span>Instant Security Report</span>
              </div>
            </div>
            <div className="hero-divider">Fast • Secure • No Installation Required</div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="illustration-shell">
              <div className="scan-ring ring-one" />
              <div className="scan-ring ring-two" />
              <div className="scan-ring ring-three" />
              <div className="radar-line" />
              <div className="shield-core">🛡</div>
              <span className="particle particle-1" />
              <span className="particle particle-2" />
              <span className="particle particle-3" />
            </div>
            <div className="status-pill">Live threat monitoring</div>
          </div>
        </section>

        <section className="stats-section">
          {stats.map((stat) => (
            <article key={stat.label} className="home-stat-card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </section>

        <section className="upload-panel">
          <div className="upload-card">
            <div className="upload-card__title">🛡 APK Security Analysis</div>
            <p className="upload-card__description">
              Perform a fast and reliable security assessment of your Android application with a single click.
            </p>
            <Link to="/upload" className="upload-action upload-action--centered">
              Start Analysis
            </Link>
          </div>
        </section>

        <section className="features-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <div className="feature-card__icon">{feature.icon}</div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="steps-section">
          <div className="steps-header">
            <p className="section-label">How It Works</p>
          </div>

          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={step} className="step-card">
                <span className="step-card__number">0{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="home-footer">
          <p>Secure review workflow for Android APK assessment.</p>
        </footer>
      </div>
    </div>
  );
}

export default HomePage;