import React from "react";
import { createRoot } from "react-dom/client";
import QuestApp from "./questhub-v4-frontend-final.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QuestApp />
  </React.StrictMode>
);
