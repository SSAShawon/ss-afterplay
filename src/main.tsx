import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { SitePreferencesProvider } from "./lib/sitePreferences";
import { ArchiveGamesProvider } from "./lib/archiveGames";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SitePreferencesProvider>
      <ArchiveGamesProvider>
        <App />
      </ArchiveGamesProvider>
    </SitePreferencesProvider>
  </StrictMode>
);
