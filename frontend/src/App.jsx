import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyze = async () => {
    if (!url.trim()) {
      setError("Please enter a website URL.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post("http://localhost:5000/analyze", {
        url,
      });

      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>🚀 Page Pulse</h1>
      <p className="subtitle">
        Analyze any website and view its SEO & page details instantly.
      </p>

      <div className="input-section">
        <input
          type="text"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button onClick={analyze}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {result && (
        <div className="card">
          <h2>Analysis Result</h2>

          <div className="row">
            <span>HTTP Status</span>
            <span>{result.status}</span>
          </div>

          <div className="row">
            <span>Response Time</span>
            <span>{result.responseTime}</span>
          </div>

          <div className="row">
            <span>Page Title</span>
            <span>{result.title}</span>
          </div>

          <div className="row">
            <span>Meta Description</span>
            <span>{result.metaDescription}</span>
          </div>

          <div className="row">
            <span>H1 Count</span>
            <span>{result.h1Count}</span>
          </div>

          <div className="row">
            <span>Images Missing Alt</span>
            <span>{result.imagesMissingAlt}</span>
          </div>

          <div className="row">
            <span>Word Count</span>
            <span>{result.wordCount}</span>
          </div>
        </div>
      )}

      <footer>
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
        >
          Built for Digital Heroes Training Task
        </a>
      </footer>
    </div>
  );
}

export default App;