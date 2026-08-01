import { useEffect, useState } from "react";
import { api } from "./api/client";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>🌍 AI Communicator</h1>

      <h2>{message}</h2>
    </div>
  );
}

export default App;