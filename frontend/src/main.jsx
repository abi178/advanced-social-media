import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import App from "./App";

import "./styles/globals.css";
import "./styles/navbar.css";
import "./styles/auth.css";
import "./styles/home.css";
import "./styles/post.css";
import "./styles/profile.css";
import "./styles/responsive.css";

import { AuthProvider } from "./context/AuthContext";

import { NotificationProvider } from "./context/NotificationContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
         <NotificationProvider>
          <App />
          <Toaster position="top-right" />
         </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);