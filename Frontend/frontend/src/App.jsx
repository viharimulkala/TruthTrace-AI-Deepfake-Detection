import { useState } from "react";
import "./App.css";

import Home from "./components/Home";
import Scan from "./components/Scan";
import Statistics from "./components/Statistics";
import About from "./components/About";

function App() {
  const [section, setSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [history, setHistory] = useState([]);

  return (
    <>
      {/* Floating Menu Button */}
      <button
        className="floating-menu"
        onClick={() => setMenuOpen(true)}
      >
        ⫶☰
      </button>

      {/* Blur Overlay */}
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Glass Sidebar */}
      <div className={`sidebar ${menuOpen ? "open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>

        <button
          className="drawer-item"
          onClick={() => {
            setSection("home");
            setMenuOpen(false);
          }}
        >
          🏠 Home
        </button>

        <button
          className="drawer-item"
          onClick={() => {
            setSection("scan");
            setMenuOpen(false);
          }}
        >
          📷 Scan Image
        </button>

        <button
          className="drawer-item"
          onClick={() => {
            setSection("stats");
            setMenuOpen(false);
          }}
        >
          📊 Statistics
        </button>

        <button
          className="drawer-item"
          onClick={() => {
            setSection("about");
            setMenuOpen(false);
          }}
        >
          ℹ️ About
        </button>

        <div className="sidebar-footer">
          TruthTrace v1.0
        </div>
      </div>

      {/* Main Content */}
      <div className="page-content">
        {section === "home" && (
          <Home setSection={setSection} />
        )}

        {section === "scan" && (
          <Scan
            history={history}
            setHistory={setHistory}
          />
        )}

        {section === "stats" && (
          <Statistics history={history} />
        )}

        {section === "about" && (
          <About />
        )}
      </div>
    </>
  );
}

export default App;