import logo from "../assets/logo.png";

function Sidebar({ section, setSection }) {
return ( <div className="sidebar"> <div className="sidebar-header"> <img
       src={logo}
       alt="TruthTrace"
       className="sidebar-logo"
     />

    <h2>TruthTrace</h2>
  </div>

  <button
    className={
      section === "home"
        ? "nav-btn active"
        : "nav-btn"
    }
    onClick={() => setSection("home")}
  >
    🏠 Home
  </button>

  <button
    className={
      section === "scan"
        ? "nav-btn active"
        : "nav-btn"
    }
    onClick={() => setSection("scan")}
  >
    📷 Scan Image
  </button>

  <button
    className={
      section === "stats"
        ? "nav-btn active"
        : "nav-btn"
    }
    onClick={() => setSection("stats")}
  >
    📊 Statistics
  </button>

  <button
    className={
      section === "about"
        ? "nav-btn active"
        : "nav-btn"
    }
    onClick={() => setSection("about")}
  >
    ℹ️ About
  </button>

  <div className="sidebar-footer">
    TruthTrace © 2026
  </div>
</div>


);
}

export default Sidebar;
