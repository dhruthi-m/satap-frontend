import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function UploadPage() {
  const navigate = useNavigate();
  const [fileName, setFileName] = useState("");

  const handleFileChange = async (event) => {
  const file = event.target.files[0];

  if (!file) return;

  setFileName(file.name);

  const formData = new FormData();
  formData.append("apk", file);

  try {
    const response = await fetch("http://127.0.0.1:5000/analyze", {
    method: "POST",
    body: formData,
    });

    console.log("Status:", response.status);

    const text = await response.text();

    console.log("Response:", text);

    const data = JSON.parse(text);

    navigate("/results", {
    state: data,
    });

  } catch (error) {
    console.error(error);
    alert("Unable to analyze APK.");
  }
};

  return (
    <div className="upload-page">
      <div className="upload-shell">
        <div className="upload-copy">
          <div className="upload-badge">Cybersecurity Analysis</div>
          <h1>Upload APK</h1>
          <h2>Upload your APK file for static security analysis.</h2>
        </div>

        <div className="upload-panel">
          <div className="upload-card">
            <div className="upload-icon">⬆</div>
            <h3>Select an APK File</h3>
            <p>
              Choose an Android APK from your device to begin the security analysis.
            </p>

            <input type="file" id="apkFile" accept=".apk" onChange={handleFileChange} hidden />

            <label htmlFor="apkFile" className="upload-btn">
              Select APK
            </label>

            <div className="upload-badges">
              <span className="upload-pill">✓ Static Analysis</span>
              <span className="upload-pill">✓ Malware Detection</span>
              <span className="upload-pill">✓ Instant Security Report</span>
            </div>

            {fileName && <p className="file-name">Selected File: {fileName}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadPage;