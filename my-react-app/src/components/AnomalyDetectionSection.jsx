import React from "react";
import "./AnomalyDetectionSection.css";

const AnomalyDetectionSection = () => {
  return (
    <section className="anomaly-section">
      <h2>Suspicious Activity Detection</h2>
      <div className="anomaly-box">
        <p>⚠️ No suspicious activity detected yet...</p>
      </div>
    </section>
  );
};

export default AnomalyDetectionSection;
