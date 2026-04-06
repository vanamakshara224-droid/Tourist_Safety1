import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { UserProvider } from "./context/UserContext"; // ✅ import

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>   {/* ✅ Wrap App here */}
        <App />
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);