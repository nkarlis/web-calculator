import React from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import "./index.css";
import "./neo-brutalism.css";

if (localStorage.getItem("calculator-theme") === "neo") {
  document.body.classList.add("theme-neo-brutalism");
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
