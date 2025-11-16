import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const scan = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const r = await axios.post("http://localhost:8081/api/scan", { url });
      setResult(r.data);
    } catch (e) {
      setResult({ error: "Server unreachable or invalid request" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}> Malicious URL Scanner</h1>
        <p style={styles.subtitle}>Enter a URL and click Scan to check its safety.</p>

        <div style={styles.inputContainer}>
          <input
            style={styles.input}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
          />

          <button style={styles.scanBtn} onClick={scan} disabled={loading}>
            {loading ? "Scanning..." : "Scan"}
          </button>
        </div>

        {/* Result Section */}
        {result && (
          <div style={styles.resultBox}>
            {result.error ? (
              <p style={styles.errorText}>❌ {result.error}</p>
            ) : (
              <>
                <p style={styles.label}>
                  Status:{" "}
                  <span style={result.malicious ? styles.bad : styles.good}>
                    {result.malicious ? "Malicious" : "Safe"}
                  </span>
                </p>

                <pre style={styles.jsonBox}>
                  {JSON.stringify(result, null, 2)}
                </pre>
              </>
            )}
          </div>
        )}

        <p style={styles.note}>
          Note: Heuristic-only security check. Upgrade with ML for production use.
        </p>
      </div>
    </div>
  );
}

/* ---------------------- CLEAN STYLING ---------------------- */
const styles = {
  page: {
    background: "#f0f2f5",
    height: "100vh",
    padding: 30,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start"
  },

  card: {
    background: "#fff",
    padding: "40px 40px",
    width: "700px",
    borderRadius: 18,
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
  },

  title: {
    margin: 0,
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center"
  },

  subtitle: {
    textAlign: "center",
    margin: "10px 0 30px",
    color: "#666"
  },

  inputContainer: {
    display: "flex",
    gap: 10,
    marginBottom: 20
  },

  input: {
    flex: 1,
    padding: "12px 14px",
    fontSize: 16,
    borderRadius: 10,
    border: "1px solid #ccc",
    outline: "none"
  },

  scanBtn: {
    padding: "12px 22px",
    fontSize: 16,
    fontWeight: 600,
    borderRadius: 10,
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    transition: "0.2s"
  },

  resultBox: {
    marginTop: 25,
    padding: 20,
    background: "#fafafa",
    borderRadius: 12,
    border: "1px solid #ddd"
  },

  jsonBox: {
    background: "#1e1e1e",
    color: "#00e676",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    fontSize: 14,
    overflowX: "auto"
  },

  errorText: {
    color: "red",
    fontWeight: "bold"
  },

  label: {
    fontSize: 18,
    fontWeight: "600"
  },

  good: {
    color: "#0B875B",
    fontWeight: "bold"
  },

  bad: {
    color: "#D62828",
    fontWeight: "bold"
  },

  note: {
    marginTop: 20,
    fontSize: 13,
    color: "#777",
    textAlign: "center"
  }
};
