import logo from "../assets/logo.png";

function About() {
  return (
    <div className="about-page">

      <div className="about-header">
        <img
          src={logo}
          alt="TruthTrace"
          className="about-logo"
        />

        <h1 className="about-title">
          ABOUT
        </h1>

        <p className="about-tagline">
          TRUST EVERY PIXEL
        </p>
      </div>

      <div className="about-card">
        <h2>📌 Project Overview</h2>

        <p>
          TruthTrace is an AI-powered Deepfake Detection System
          designed to identify manipulated and AI-generated images
          using advanced Deep Learning techniques.
        </p>

        <p>
          Users can upload an image or capture one directly from
          their webcam and receive an instant authenticity
          prediction along with a confidence score.
        </p>
      </div>

      <div className="about-card">
        <h2>🎯 Project Objective</h2>

        <p>
          The goal of TruthTrace is to combat misinformation,
          digital forgery, and synthetic media by providing
          a reliable AI-based verification tool for image
          authenticity.
        </p>
      </div>

      <div className="about-card">
        <h2>🛠 Technologies Used</h2>
        <div className="tech-grid">
        <ul>
          <li>⚛ React.js Frontend</li>
          <li>🗄️Flask Backend</li>
          <li>🔦 PyTorch Deep Learning Framework</li>
          <li>🌐 MobileNetV3 CNN Architecture</li>
          <li>📸 OpenCV Image Processing</li>
          <li>☎ Axios API Integration</li>
          <li>🐍 Python Machine Learning Pipeline</li>
        </ul>
      </div>
     </div>
      <div className="about-card">
        <h2>✨ Key Features</h2>

        <ul>
          <li>🔍 AI-Based Deepfake Detection</li>
          <li>📷 Webcam Image Capture</li>
          <li>📊 Confidence Score Analysis</li>
          <li>📈 Statistics Dashboard</li>
          <li>🕒 Scan History Tracking</li>
          <li>📥 Downloadable Reports</li>
          <li>⚡ Fast Real-Time Predictions</li>
        </ul>
      </div>

      <div className="about-card">
        <h2>🎓 Academic Project</h2>

        <p>
          Developed as a B.Tech Artificial Intelligence &
          Machine Learning Final Year Project focused on
          detecting synthetic media and improving digital trust.
        </p>
      </div>

    </div>
  );
}

export default About;