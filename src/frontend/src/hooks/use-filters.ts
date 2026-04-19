import { useCallback, useSyncExternalStore } from "react";
import type { DateRangeFilter, FilterState, SportFilter } from "../types";

function getSnapshot(): string {
  return window.location.search;
}

function subscribe(cb: () => void): () => void {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}

function getParam(search: string, key: string): string {
  return new URLSearchParams(search).get(key) ?? "";
}

export function useFilters(): FilterState & {
  setSport: (s: SportFilter) => void;
  setDateRange: (d: DateRangeFilter) => void;
  setLeague: (l: string) => void;
  setSearch: (s: string) => void;
} {
  const search = useSyncExternalStore(subscribe, getSnapshot, () => "");

  const update = useCallback((patch: Partial<FilterState>) => {
    const params = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(patch)) {
      if (v && v !== "all" && v !== "") {
        params.set(k, v as string);
      } else {
        params.delete(k);
      }
    }
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, "", newUrl);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);

  return {
    sport: (getParam(search, "sport") as SportFilter) || "all",
    dateRange: (getParam(search, "dateRange") as DateRangeFilter) || "upcoming",
    league: getParam(search, "league") || "all",
    search: getParam(search, "search") || "",
    setSport: (s) => update({ sport: s }),
    setDateRange: (d) => update({ dateRange: d }),
    setLeague: (l) => update({ league: l }),
    setSearch: (s) => update({ search: s }),
  };
}
