import logo from "../assets/logo.png";

function Home({ setSection }) {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <img
          src={logo}
          alt="TruthTrace Logo"
          className="hero-logo"
        />

        <p className="hero-tagline">
          TRUST EVERY PIXEL
        </p>

        <p className="hero-description">
          An AI-Powered Deepfake Detection System that helps identify
          manipulated, synthetic, and AI-generated images using advanced
          Deep Learning models. Upload an image or capture one directly
          from your camera for instant authenticity analysis.
        </p>

        <button
          className="analyze-btn"
          onClick={() => setSection("scan")}
        >
          🔍Start Scanning
        </button>
      </div>
      {/* Features */}
      <div className="features-grid">
        <div className="feature-card">
          <h3>🤖 AI Detection</h3>
          <p>
            Detect manipulated and AI-generated images using powerful
            deep learning algorithms trained for authenticity analysis.
          </p>
        </div>

        <div className="feature-card">
          <h3>📷 Camera Support</h3>
          <p>
            Capture images directly from your webcam and perform
            real-time deepfake detection instantly.
          </p>
        </div>

        <div className="feature-card">
          <h3>📊 Analytics</h3>
          <p>
            Track scan history, detection trends, confidence scores,
            and overall system performance.
          </p>
        </div>

        <div className="feature-card">
          <h3>📥 Reports</h3>
          <p>
            Generate and download detailed AI-powered analysis reports
            for every scanned image.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;