import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import "./editorial.css";
import "./newsroom.css";
import "./institutional.css";
import "./writing.css";
import "./art-direction.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
