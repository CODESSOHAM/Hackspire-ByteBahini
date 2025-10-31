import React, { useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CameraSection from "./components/CameraSection";
import AnomalyDetectionSection from "./components/AnomalyDetectionSection";

function App() {
  useEffect(() => {
    document.title = "Samraksana";
  }, []);

  return (
    <div className="app-container">
      <Header />
      <HeroSection />
      <CameraSection />
      <AnomalyDetectionSection />
    </div>
  );
}

export default App;
