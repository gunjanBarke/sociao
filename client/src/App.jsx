
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking API...");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((response) => response.json())
      .then((data) => {
        setApiStatus(data.message);
      })
      .catch(() => {
        setApiStatus("Could not connect to backend");
      });
  }, []);

  return (
    <div className="app">
      <h1>Sociao</h1>
      <p>Your social space.</p>

      <div className="status">
        Backend status: {apiStatus}
      </div>
    </div>
  );
}

export default App;
