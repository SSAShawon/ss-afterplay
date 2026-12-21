import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { SitePreferencesProvider } from "./lib/sitePreferences";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SitePreferencesProvider>
      <App />
    </SitePreferencesProvider>
  </StrictMode>
);
