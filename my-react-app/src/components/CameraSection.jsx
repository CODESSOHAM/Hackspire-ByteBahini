import React, { useRef, useState, useEffect } from "react";
import "./CameraSection.css";

const CameraSection = () => {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [recording, setRecording] = useState(false);
  const recorderRef = useRef(null);
  const chunks = useRef([]);

  useEffect(() => {
    startCamera();
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
    } catch (err) {
      console.error("Camera access denied or not available:", err);
      alert("Please allow camera access to use this feature.");
    }
  };

  const startRecording = () => {
    if (stream) {
      recorderRef.current = new MediaRecorder(stream);
      recorderRef.current.ondataavailable = (e) => chunks.current.push(e.data);
      recorderRef.current.onstop = () => {
        const blob = new Blob(chunks.current, { type: "video/mp4" });
        chunks.current = [];
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "recorded_video.mp4";
        a.click();
      };
      recorderRef.current.start();
      setRecording(true);
    }
  };

  const stopRecording = () => {
    if (recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <section className="camera-section">
      <div className="try-product">
        <div className="try-product-text">
          <span className="highlight">Try Our Product</span>
          <div className="arrow-down">↓</div>
        </div>
      </div>
      <div className="camera-container">
        <video ref={videoRef} autoPlay playsInline className="camera-view" />
        <div className="button-group">
          {!recording ? (
            <button onClick={startRecording} className="neo-btn">
              🎥 Record Video
            </button>
          ) : (
            <button onClick={stopRecording} className="neo-btn stop">
              ⏹ Stop Recording
            </button>
          )}
          <button className="neo-btn detect">⚡ Start Anomaly Detection</button>
        </div>
      </div>
    </section>
  );
};

export default CameraSection;
