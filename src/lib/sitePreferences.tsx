import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "dark" | "light";
type Preferences = {
  theme: Theme;
  reduceMotion: boolean;
  toggleTheme: () => void;
  toggleMotion: () => void;
};

const PreferencesContext = createContext<Preferences>({
  theme: "dark",
  reduceMotion: false,
  toggleTheme: () => {},
  toggleMotion: () => {},
});

function readTheme(): Theme {
  try { return localStorage.getItem("ss-afterplay-theme") === "light" ? "light" : "dark"; }
  catch { return "dark"; }
}
function readMotion(): boolean {
  try { return localStorage.getItem("ss-afterplay-reduce-motion") === "true"; }
  catch { return false; }
}

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [reduceMotion, setReduceMotion] = useState(readMotion);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("ss-afterplay-theme", theme); } catch { /* Private browsing can disable storage. */ }
  }, [theme]);
  useEffect(() => {
    document.documentElement.dataset.motion = reduceMotion ? "reduced" : "full";
    try { localStorage.setItem("ss-afterplay-reduce-motion", String(reduceMotion)); } catch { /* Private browsing can disable storage. */ }
  }, [reduceMotion]);

  return (
    <PreferencesContext.Provider value={{
      theme,
      reduceMotion,
      toggleTheme: () => setTheme((current) => current === "dark" ? "light" : "dark"),
      toggleMotion: () => setReduceMotion((current) => !current),
    }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  return useContext(PreferencesContext);
}
