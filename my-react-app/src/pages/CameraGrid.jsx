import React, { useState } from "react";
import "../styles/CameraGrid.css";

function CameraGrid() {
  const [alertCamera, setAlertCamera] = useState(null);

  const cameras = Array.from({ length: 9 }, (_, i) => i + 1);

  const triggerAlert = (cameraNumber) => {
    setAlertCamera(cameraNumber);
    setTimeout(() => setAlertCamera(null), 4000);
  };

  return (
    <div className="grid-page">
      <h1>Live Camera Feeds</h1>
      <div className="camera-grid">
        {cameras.map((number) => (
          <div key={number} className="camera-box">
            <div className="camera-label">Camera {number}</div>
            <div className="camera-placeholder">
              <p>Feed unavailable</p>
            </div>
            <button
              className="alert-btn"
              onClick={() => triggerAlert(number)}
            >
              Simulate Alert
            </button>
          </div>
        ))}
      </div>
      <div className="detection-section">
        <h2>Activity Detection</h2>
        {alertCamera ? (
          <div className="alert-box">
            🚨 Alert! Suspicious activity on Camera {alertCamera}!
          </div>
        ) : (
          <p>No suspicious activity detected</p>
        )}
      </div>
    </div>
  );
}

export default CameraGrid;