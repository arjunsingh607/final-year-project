import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [type, setType] = useState("covid");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const predict = async () => {
    if (!file) return alert("Upload image first");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
      const res = await axios.post(
        `http://localhost:5000/predict/${type}`,
        formData
      );

      setResult(
        `${res.data.prediction} (${res.data.confidence}% confidence)`
      );
    } catch (error) {
      setResult("Error connecting server");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>AI X-Ray Detector</h1>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      >
        <option value="covid">COVID-19</option>
        <option value="pneumonia">Pneumonia</option>
      </select>

      <br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button
        onClick={predict}
        style={{
          padding: "12px 25px",
          background: "blue",
          color: "white",
          border: "none"
        }}
      >
        Predict
      </button>

      <br /><br />

      {loading && <h3>Loading...</h3>}
      {result && <h2>{result}</h2>}
    </div>
  );
}

export default App;