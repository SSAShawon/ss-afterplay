import { createContext, useContext } from "react";

export type PageName =
  | "home"
  | "collection"
  | "stories"
  | "story"
  | "characters"
  | "memories"
  | "journal"
  | "about";

export interface Route {
  page: PageName;
  slug?: string;
}

export interface NavState {
  route: Route;
  navigate: (page: PageName, slug?: string) => void;
}

export const NavigationContext = createContext<NavState>({
  route: { page: "home" },
  navigate: () => {},
});

export const useNav = () => useContext(NavigationContext);

export const NAV_LINKS: { page: PageName; label: string; index: string }[] = [
  { page: "home", label: "Home", index: "01" },
  { page: "collection", label: "The Collection", index: "02" },
  { page: "stories", label: "Stories", index: "03" },
  { page: "characters", label: "Characters", index: "04" },
  { page: "memories", label: "Memories", index: "05" },
  { page: "journal", label: "Journal", index: "06" },
  { page: "about", label: "About", index: "07" },
];
