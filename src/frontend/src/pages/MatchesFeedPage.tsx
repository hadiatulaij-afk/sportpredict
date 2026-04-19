import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useMemo } from "react";
import { MatchStatus } from "../backend";
import { ConfidenceBadge } from "../components/ConfidenceBadge";
import { EmptyState } from "../components/EmptyState";
import { Layout } from "../components/Layout";
import { MatchCardSkeletonGrid } from "../components/MatchCardSkeleton";
import { ProbabilityBar } from "../components/ProbabilityBar";
import { useFilters } from "../hooks/use-filters";
import {
  buildMatchFilter,
  filterMatchesByDate,
  filterMatchesByLeague,
  filterMatchesBySearch,
  useListLeagues,
  useListMatches,
} from "../hooks/use-matches";
import { formatKickoffTime } from "../lib/format";
import type { MatchSummary } from "../types";

function MatchCard({ match, index }: { match: MatchSummary; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      data-ocid={`matches.item.${index + 1}`}
    >
      <Link
        to="/match/$id"
        params={{ id: match.id.toString() }}
        className="block group"
        data-ocid={`matches.link.${index + 1}`}
      >
        <div
          className={cn(
            "rounded-lg border border-border bg-card p-4 flex flex-col gap-3 transition-smooth",
            "hover:border-primary/40 hover:shadow-card hover:-translate-y-0.5",
          )}
        >
          {/* League + time */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground truncate">
              {match.league}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-muted-foreground font-mono">
                {formatKickoffTime(match.kickoffTime)}
              </span>
              {match.status === MatchStatus.completed ? (
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  FT
                </Badge>
              ) : (
                <Badge className="text-[10px] px-1.5 py-0 bg-primary/20 text-primary border-primary/30">
                  {match.sport === "football" ? "⚽" : "🏀"}
                </Badge>
              )}
            </div>
          </div>

          {/* Teams */}
          <div className="flex items-center justify-center gap-3">
            <div className="flex-1 text-center">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mx-auto mb-1.5 text-xl">
                {match.sport === "football" ? "⚽" : "🏀"}
              </div>
              <p className="text-sm font-display font-semibold text-foreground leading-tight line-clamp-2">
                {match.homeTeam}
              </p>
            </div>
            <div className="shrink-0 flex flex-col items-center">
              <span className="text-xs font-mono font-bold text-muted-foreground uppercase tracking-widest">
                vs
              </span>
            </div>
            <div className="flex-1 text-center">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mx-auto mb-1.5 text-xl">
                {match.sport === "football" ? "⚽" : "🏀"}
              </div>
              <p className="text-sm font-display font-semibold text-foreground leading-tight line-clamp-2">
                {match.awayTeam}
              </p>
            </div>
          </div>

          {/* Probability bars + confidence */}
          <div className="flex items-end gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1.5 font-semibold">
                Match Probabilities
              </p>
              <ProbabilityBar
                homeWinPct={Number(match.homeWinPct)}
                drawPct={Number(match.drawPct)}
                awayWinPct={Number(match.awayWinPct)}
                homeTeam={match.homeTeam
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 4)}
                awayTeam={match.awayTeam
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 4)}
              />
            </div>
            <div className="shrink-0">
              <ConfidenceBadge
                score={Number(match.confidenceScore)}
                size="sm"
                showLabel={false}
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function MatchesFeedPage() {
  const {
    sport,
    dateRange,
    league,
    search,
    setDateRange,
    setSport,
    setLeague,
  } = useFilters();
  const { data: leagues = [], isLoading: leaguesLoading } = useListLeagues();
  const filter = useMemo(() => buildMatchFilter(sport), [sport]);
  const { data: rawMatches = [], isLoading } = useListMatches(filter);

  const matches = useMemo(() => {
    let result = filterMatchesByDate(rawMatches, dateRange);
    result = filterMatchesByLeague(result, league);
    result = filterMatchesBySearch(result, search);
    return result;
  }, [rawMatches, dateRange, league, search]);

  return (
    <Layout leagues={leaguesLoading ? [] : leagues}>
      {/* Section header */}
      <div className="mb-5">
        <h1 className="text-2xl font-display font-bold tracking-tight text-foreground">
          {dateRange === "today" && "Today's Predictions"}
          {dateRange === "week" && "This Week's Matches"}
          {dateRange === "upcoming" && "Upcoming Matches"}
          {dateRange === "past" && "Past Results"}
        </h1>
        {!isLoading && (
          <p className="text-sm text-muted-foreground mt-1">
            {matches.length} {matches.length === 1 ? "match" : "matches"} found
          </p>
        )}
      </div>

      {isLoading ? (
        <MatchCardSkeletonGrid count={6} />
      ) : matches.length === 0 ? (
        <EmptyState
          title="No matches found"
          description="Try a different date range, sport, or league filter."
          icon="filter"
          action={{
            label: "Show all upcoming",
            onClick: () => {
              setSport("all");
              setDateRange("upcoming");
              setLeague("all");
            },
          }}
        />
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="matches.list"
        >
          {matches.map((match, i) => (
            <MatchCard key={match.id.toString()} match={match} index={i} />
          ))}
        </div>
      )}
    </Layout>
  );
}
