import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Preferences = {
  reduceMotion: boolean;
  toggleMotion: () => void;
};

const PreferencesContext = createContext<Preferences>({
  reduceMotion: false,
  toggleMotion: () => {},
});

function readMotion(): boolean {
  try { return localStorage.getItem("ss-afterplay-reduce-motion") === "true"; }
  catch { return false; }
}

export function SitePreferencesProvider({ children }: { children: ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState(readMotion);

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.dataset.motion = reduceMotion ? "reduced" : "full";
    try { localStorage.setItem("ss-afterplay-reduce-motion", String(reduceMotion)); } catch { /* Private browsing can disable storage. */ }
  }, [reduceMotion]);

  return (
    <PreferencesContext.Provider value={{
      reduceMotion,
      toggleMotion: () => setReduceMotion((current) => !current),
    }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  return useContext(PreferencesContext);
}
