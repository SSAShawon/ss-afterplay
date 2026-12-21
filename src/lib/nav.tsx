import { createContext, useContext } from "react";

export type PageName =
  | "home"
  | "collection"
  | "stories"
  | "story"
  | "characters"
  | "memories"
  | "journal"
  | "about"
  | "admin";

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

const PAGES: PageName[] = ["home", "collection", "stories", "story", "characters", "memories", "journal", "about", "admin"];
export function readRouteFromLocation(): Route {
  const params = new URLSearchParams(window.location.search);
  const paramPage = params.get("page");
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  if (paramPage && PAGES.includes(paramPage as PageName)) {
    return { page: paramPage as PageName, slug: params.get("slug") ?? undefined };
  }
  if (pathParts[0] === "story" && pathParts[1]) return { page: "story", slug: decodeURIComponent(pathParts[1]) };
  if (pathParts[0] && PAGES.includes(pathParts[0] as PageName)) return { page: pathParts[0] as PageName };
  return { page: "home" };
}

export function routeUrl(page: PageName, slug?: string) {
  if (page === "home") return "/";
  if (page === "story") return slug ? `/story/${encodeURIComponent(slug)}` : "/stories";
  return `/${page}`;
}

export const NAV_LINKS: { page: PageName; label: string; index: string }[] = [
  { page: "home", label: "Home", index: "01" },
  { page: "collection", label: "The Collection", index: "02" },
  { page: "stories", label: "Stories", index: "03" },
  { page: "characters", label: "Characters", index: "04" },
  { page: "memories", label: "Memories", index: "05" },
  { page: "journal", label: "Journal", index: "06" },
  { page: "about", label: "About", index: "07" },
];
