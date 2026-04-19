import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import { MatchStatus, Sport } from "../backend";
import { isPast, isSameDay, isThisWeek, isUpcoming } from "../lib/format";
import type { Match, MatchFilter, MatchSummary } from "../types";
import type { DateRangeFilter, SportFilter } from "../types";

export function useListMatches(filter: MatchFilter) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MatchSummary[]>({
    queryKey: ["matches", filter],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMatches(filter);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useGetMatch(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Match | null>({
    queryKey: ["match", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getMatch(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useListLeagues() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string[]>({
    queryKey: ["leagues"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeagues();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function buildMatchFilter(sportFilter: SportFilter): MatchFilter {
  const filter: MatchFilter = {};
  if (sportFilter === "football") filter.sport = Sport.football;
  if (sportFilter === "basketball") filter.sport = Sport.basketball;
  return filter;
}

export function filterMatchesByDate(
  matches: MatchSummary[],
  dateRange: DateRangeFilter,
): MatchSummary[] {
  const today = new Date();
  switch (dateRange) {
    case "today":
      return matches.filter((m) => isSameDay(m.kickoffTime, today));
    case "week":
      return matches.filter((m) => isThisWeek(m.kickoffTime));
    case "upcoming":
      return matches.filter((m) => isUpcoming(m.kickoffTime));
    case "past":
      return matches.filter(
        (m) => m.status === MatchStatus.completed || isPast(m.kickoffTime),
      );
    default:
      return matches;
  }
}

export function filterMatchesByLeague(
  matches: MatchSummary[],
  league: string,
): MatchSummary[] {
  if (!league || league === "all") return matches;
  return matches.filter((m) => m.league === league);
}

export function filterMatchesBySearch(
  matches: MatchSummary[],
  search: string,
): MatchSummary[] {
  if (!search.trim()) return matches;
  const q = search.toLowerCase();
  return matches.filter(
    (m) =>
      m.homeTeam.toLowerCase().includes(q) ||
      m.awayTeam.toLowerCase().includes(q) ||
      m.league.toLowerCase().includes(q),
  );
}
