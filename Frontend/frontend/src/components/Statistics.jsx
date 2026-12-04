function Statistics({ history }) {
  const totalScans = history.length;

  const fakeCount = history.filter(
    (item) => item.prediction === "FAKE"
  ).length;

  const realCount = history.filter(
    (item) => item.prediction === "REAL"
  ).length;

  return (
    <div className="statistics-page">
      <h1 className="stats-title">
        📊 Statistics Dashboard
      </h1>

      <div className="stats-grid">
        <div className="stats-card">
          <h3>Total Scans</h3>
          <p className="count-number">
            {totalScans}
          </p>
        </div>

        <div className="stats-card">
          <h3>Fake Images</h3>
          <p className="count-number fake-count">
            {fakeCount}
          </p>
        </div>

        <div className="stats-card">
          <h3>Real Images</h3>
          <p className="count-number real-count">
            {realCount}
          </p>
        </div>
      </div>

      <div className="history-card">
        <h2>🕒 Recent Scan History</h2>

        {history.length === 0 ? (
          <p>No scans available.</p>
        ) : (
          history
            .slice()
            .reverse()
            .map((item, index) => (
              <div
                key={index}
                className="history-row"
              >
                <strong>
                  {item.prediction}
                </strong>
                {" • "}
                {item.confidence}%

                <br />

                <small>
                  {item.time}
                </small>
              </div>
            ))
        )}
      </div>
    </div>
  );
}

export default Statistics;