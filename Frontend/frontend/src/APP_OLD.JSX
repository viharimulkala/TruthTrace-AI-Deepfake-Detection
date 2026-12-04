import { useState, useRef } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import "./App.css";
import logo from "./assets/logo.png";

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

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setImage(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const capture = () => {
    const imageSrc =
      webcamRef.current.getScreenshot();

    setImage(imageSrc);
    setFile(null);
    setResult(null);
  };

  const dataURLtoBlob = (dataurl) => {
    const arr = dataurl.split(",");
    const mime =
      arr[0].match(/:(.*?);/)[1];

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

  const downloadReport = () => {
    if (!result) return;

    const report = `
TruthTrace AI Report

Prediction: ${result.prediction}
Confidence: ${result.confidence}%

Generated:
${new Date().toLocaleString()}
`;

    const blob = new Blob([report], {
      type: "text/plain",
    });

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;
    a.download =
      "TruthTrace_Report.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  const analyzeImage = async () => {
    const formData = new FormData();

    try {
      setLoading(true);

      if (file) {
        formData.append(
          "image",
          file
        );
      } else if (image) {
        const blob =
          dataURLtoBlob(image);

        formData.append(
          "image",
          blob,
          "camera_capture.jpg"
        );
      } else {
        alert(
          "Please select or capture an image"
        );
        return;
      }

      const response =
        await axios.post(
          "http://127.0.0.1:5000/predict",
          formData
        );

      setResult(response.data);

      setHistory((prev) => [
        {
          prediction:
            response.data.prediction,
          confidence:
            response.data.confidence,
          time:
            new Date().toLocaleString(),
        },
        ...prev,
      ]);
    } catch (error) {
      console.error(error);
      alert(
        "Backend connection failed"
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
                onChange={
                  handleImageChange
                }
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
                  onClick={
                    analyzeImage
                  }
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
                >
                  🔍 Analyze Image
                </button>

                <button
                  className="upload-btn"
                  onClick={() => {
                    setImage(null);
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
          </div>
        )}

        {/* Statistics */}
        <div className="stats-box">
          <h3>📊 Statistics</h3>

          <p>Total Scans: {totalScans}</p>
          <p>Fake Images: {fakeCount}</p>
          <p>Real Images: {realCount}</p>
        </div>

        {/* History */}
        <div className="history-section">
          <h3>🕒 Recent Scans</h3>

          {history.length === 0 ? (
            <p>No scans yet</p>
          ) : (
            history.slice(0, 5).map((item, index) => (
              <div
                key={index}
                className="history-item"
              >
                <strong>
                  {item.prediction}
                </strong>

                {" - "}
                {item.confidence}%

                <br />

                <small>
                  {item.time}
                </small>
              </div>
            ))
          )}
        </div>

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
              {result.confidence}%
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
                identify signs of manipulation,
                synthetic generation, and visual
                inconsistencies.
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