import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Search, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { useFilters } from "../hooks/use-filters";
import type { DateRangeFilter, SportFilter } from "../types";

const DATE_TABS: { key: DateRangeFilter; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "week", label: "This Week" },
  { key: "upcoming", label: "Upcoming" },
  { key: "past", label: "Past" },
];

interface LayoutProps {
  children: ReactNode;
  leagues?: string[];
}

export function Layout({ children, leagues = [] }: LayoutProps) {
  const {
    sport,
    dateRange,
    league,
    search,
    setSport,
    setDateRange,
    setLeague,
    setSearch,
  } = useFilters();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top bar */}
          <div className="flex items-center gap-3 h-14">
            {/* Brand */}
            <Link
              to="/"
              className="flex items-center gap-2 mr-2 shrink-0"
              data-ocid="nav.logo_link"
            >
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-foreground hidden sm:block">
                SportPredict
              </span>
            </Link>

            {/* Search */}
            <div className="flex-1 relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                placeholder="Search teams or leagues…"
                className="pl-9 h-9 bg-muted/50 border-border text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-ocid="filters.search_input"
              />
            </div>

            {/* Sport toggle */}
            <div className="flex items-center gap-1 ml-auto bg-muted/60 rounded-lg p-1 shrink-0">
              {(["all", "football", "basketball"] as SportFilter[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSport(s)}
                  className={cn(
                    "px-3 py-1 rounded-md text-sm font-medium transition-smooth capitalize",
                    sport === s
                      ? "bg-card text-foreground shadow-subtle"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  data-ocid={`filters.sport_toggle_${s}`}
                >
                  {s === "all"
                    ? "All"
                    : s === "football"
                      ? "⚽ Football"
                      : "🏀 Basketball"}
                </button>
              ))}
            </div>
          </div>

          {/* Filter bar */}
          <div className="flex items-center gap-2 pb-3 overflow-x-auto">
            {/* Date range */}
            <div className="flex items-center gap-1 shrink-0">
              {DATE_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setDateRange(tab.key)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold transition-smooth",
                    dateRange === tab.key
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                  data-ocid={`filters.date_tab_${tab.key}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* League filter */}
            {leagues.length > 0 && (
              <div className="flex items-center gap-1 ml-2 shrink-0">
                <span className="text-xs text-muted-foreground">League:</span>
                <select
                  value={league}
                  onChange={(e) => setLeague(e.target.value)}
                  className="text-xs bg-muted/40 border border-border rounded-md px-2 py-1 text-foreground focus:ring-1 focus:ring-ring focus:outline-none"
                  data-ocid="filters.league_select"
                >
                  <option value="all">All Leagues</option>
                  {leagues.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="font-semibold font-display text-foreground">
              SportPredict
            </span>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              BETA
            </Badge>
          </div>
          <span>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
