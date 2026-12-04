
import { useState, useRef } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import "../App.css";
import logo from "../assets/logo.png";

const API_URL =
  "https://truthtrace-ai-deepfake-detection.onrender.com/predict";

function App() {
  const webcamRef = useRef(null);

  const [mode, setMode] = useState("");
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // History
  const [history, setHistory] = useState([]);

  const totalScans = history.length;

  const fakeCount = history.filter(
    (item) => item.prediction === "FAKE"
  ).length;

  const realCount = history.filter(
    (item) => item.prediction === "REAL"
  ).length;

  // Select image
  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      if (!selectedFile.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
      }

      setFile(selectedFile);
      setImage(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  // Capture webcam image
  const capture = () => {
    const imageSrc =
      webcamRef.current?.getScreenshot();

    if (!imageSrc) {
      alert("Unable to capture image. Please check camera permission.");
      return;
    }

    setImage(imageSrc);
    setFile(null);
    setResult(null);
  };

  // Convert webcam image to Blob
  const dataURLtoBlob = (dataurl) => {
    const arr = dataurl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];

    const bstr = atob(arr[1]);
    let n = bstr.length;

    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    return new Blob([u8arr], {
      type: mime,
    });
  };

  // Download report
  const downloadReport = () => {
    if (!result) return;

    const report = `
TruthTrace AI Report

Prediction: ${result.prediction}
Confidence: ${result.confidence}

Generated:
${new Date().toLocaleString()}

Note: This result represents the model's classification
and confidence score, not a guarantee of authenticity.
`;

    const blob = new Blob([report], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "TruthTrace_Report.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  // Analyze image using deployed backend
  const analyzeImage = async () => {
    const formData = new FormData();

    try {
      if (!file && !image) {
        alert("Please select or capture an image");
        return;
      }

      setLoading(true);
      setResult(null);

      if (file) {
        formData.append("image", file);
      } else if (image) {
        const blob = dataURLtoBlob(image);

        formData.append(
          "image",
          blob,
          "camera_capture.jpg"
        );
      }

     const response =
        await axios.post(
          "https://truthtrace-ai-deepfake-detection.onrender.com/predict",
        formData
      );
      if (response.data.error) {
        throw new Error(response.data.error);
      }

      // Backend returns confidence as a string like "98.45%"
      const confidenceValue = parseFloat(
        String(response.data.confidence).replace("%", "")
      );

      const predictionResult = {
        prediction: response.data.prediction,
        confidence: confidenceValue,
      };

      setResult(predictionResult);

      setHistory((prev) => [
        {
          prediction: response.data.prediction,
          confidence: confidenceValue,
          time: new Date().toLocaleString(),
        },
        ...prev,
      ]);

    } catch (error) {
      console.error("Prediction error:", error);

      alert(
        error.response?.data?.error ||
        error.message ||
        "Backend connection failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="card">

        <div className="top-badge">
          AI Powered Deepfake Detection
        </div>

        <div className="logo-circle">
          <img
            src={logo}
            alt="TruthTrace Logo"
            className="logo-image"
          />
        </div>

        <p className="brand-tagline">
          TRUST EVERY PIXEL
        </p>

        {!mode && (
          <>
            <button
              className="upload-btn"
              onClick={() => {
                setImage(null);
                setFile(null);
                setResult(null);
                setMode("upload");
              }}
            >
              📁 Upload Image
            </button>

            <button
              className="analyze-btn"
              onClick={() => {
                setImage(null);
                setFile(null);
                setResult(null);
                setMode("camera");
              }}
            >
              📷 Open Camera
            </button>
          </>
        )}

        {mode === "upload" && (
          <>
            <label className="upload-btn choose-btn">
              Choose Image

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>

            {image && (
              <div className="preview-section">
                <img
                  src={image}
                  alt="preview"
                />

                <button
                  className="analyze-btn"
                  onClick={analyzeImage}
                  disabled={loading}
                >
                  🔍 Analyze Image
                </button>
              </div>
            )}
          </>
        )}

        {mode === "camera" && (
          <div className="preview-section">
            {!image ? (
              <>
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="webcam"
                  videoConstraints={{
                    facingMode: "user",
                  }}
                />

                <br />

                <button
                  className="analyze-btn"
                  onClick={capture}
                >
                  📸 Capture
                </button>
              </>
            ) : (
              <>
                <img
                  src={image}
                  alt="captured"
                />

                <br />

                <button
                  className="analyze-btn"
                  onClick={analyzeImage}
                  disabled={loading}
                >
                  🔍 Analyze Image
                </button>

                <button
                  className="upload-btn"
                  onClick={() => {
                    setImage(null);
                    setFile(null);
                    setResult(null);
                  }}
                >
                  Retake
                </button>
              </>
            )}
          </div>
        )}

        {loading && (
          <div className="loading">
            🧠 TruthTrace AI analyzing image authenticity...
            <p>Please wait while the AI model processes your image.</p>
          </div>
        )}

        <div className="footer-text">
          TruthTrace © 2026 • Deep Learning Powered Authentication
        </div>
      </div>

      {/* RESULT POPUP */}
      {result && (
        <div className="result-overlay">
          <div className="result-modal">

            <h2
              className={
                result.prediction === "FAKE"
                  ? "fake-result"
                  : "real-result"
              }
            >
              {result.prediction === "FAKE"
                ? "🚨 FAKE IMAGE"
                : "✅ REAL IMAGE"}
            </h2>

            {/* Circular Confidence Meter */}
            <div className="score-circle">
              {result.confidence.toFixed(2)}%
            </div>

            <p className="confidence-text">
              {result.confidence >= 90
                ? "High Confidence Detection"
                : result.confidence >= 70
                ? "Moderate Confidence Detection"
                : "Low Confidence Detection"}
            </p>

            <div className="analysis-box">
              <h3>Analysis Summary</h3>

              <p>
                TruthTrace AI analyzed the image
                using deep learning techniques to
                classify it as real or fake based
                on learned visual patterns.
              </p>
            </div>

            <button
              className="analyze-btn"
              onClick={downloadReport}
            >
              📥 Download Report
            </button>

            <button
              className="upload-btn"
              onClick={() => setResult(null)}
            >
              Close
            </button>

            <button
              className="analyze-btn"
              onClick={() => {
                setMode("");
                setImage(null);
                setFile(null);
                setResult(null);
              }}
            >
              Analyze Another Image
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
