import React from "react";
import { createRoot } from "react-dom/client";
import MyDynamicDashboard from "./App.jsx";

const container = document.getElementById("root"); // <-- you were missing this
createRoot(container).render(
  <MyDynamicDashboard />
);