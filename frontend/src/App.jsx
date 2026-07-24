import { useState } from "react";
import axios from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const analyze = async () => {
    try {
      const response = await axios.post("http://localhost:5000/analyze", {
        url,
      });

      setResult(response.data);
    } catch (error) {
      alert(error.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Page Pulse</h1>

      <input
        type="text"
        placeholder="Enter Website URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "400px", padding: "10px" }}
      />

      <br />
      <br />

      <button onClick={analyze}>Analyze</button>

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h2>Analysis Result</h2>

          <p><b>Status:</b> {result.status}</p>
          <p><b>Response Time:</b> {result.responseTime}</p>
          <p><b>Title:</b> {result.title}</p>
          <p><b>Meta Description:</b> {result.metaDescription}</p>
          <p><b>H1 Count:</b> {result.h1Count}</p>
          <p><b>Images Missing Alt:</b> {result.imagesMissingAlt}</p>
          <p><b>Word Count:</b> {result.wordCount}</p>
        </div>
      )}
    </div>
  );
}

export default App;