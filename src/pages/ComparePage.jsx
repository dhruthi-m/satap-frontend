import { useState } from "react";
import "../App.css";

function ComparePage() {
  const [apk1, setApk1] = useState(null);
  const [apk2, setApk2] = useState(null);

  return (
    <div className="app">
      <h1>APK Comparison</h1>

      <div className="stats-container">
        <div className="stat-card">
          <h3>APK 1</h3>
          <input
            type="file"
            accept=".apk"
            onChange={(e) => setApk1(e.target.files[0])}
          />
        </div>

        <div className="stat-card">
          <h3>APK 2</h3>
          <input
            type="file"
            accept=".apk"
            onChange={(e) => setApk2(e.target.files[0])}
          />
        </div>
      </div>

      {apk1 && apk2 && (
        <table
          style={{
            width: "100%",
            marginTop: "40px",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th>Feature</th>
              <th>{apk1.name}</th>
              <th>{apk2.name}</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Risk Score</td>
              <td>0</td>
              <td>0</td>
            </tr>

            <tr>
              <td>Severity</td>
              <td>Low</td>
              <td>Low</td>
            </tr>

            <tr>
              <td>Permissions</td>
              <td>0</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ComparePage;