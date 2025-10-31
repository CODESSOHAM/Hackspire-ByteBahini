import React, { useEffect, useRef, useState } from "react";
import "../styles/SingleCamera.css";

function SingleCamera() {
  const videoRef = useRef(null);
  const [alert, setAlert] = useState(false);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }

    startCamera();

    return () => {
      // Cleanup: stop the camera stream when component unmounts
      if (videoRef.current?.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  // Simulated motion detection
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {  // 10% chance of alert
        setAlert(true);
        setTimeout(() => setAlert(false), 3000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="single-camera-page">
      <h1>Live Camera Feed</h1>
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        className="camera-feed" 
      />
      <div className="detection-box">
        <h2>Motion Detection</h2>
        <p className={alert ? "alert" : ""}>
          {alert ? "⚠️ Motion Detected!" : "Monitoring..."}
        </p>
      </div>
    </div>
  );
}

export default SingleCamera;