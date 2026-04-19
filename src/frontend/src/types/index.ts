export type {
  MatchSummary,
  Match,
  Prediction,
  TeamForm,
  HeadToHeadEntry,
  KeyStats,
  MatchFilter,
  MatchId,
  Timestamp,
} from "../backend";
export { FormResult, Sport, MatchStatus } from "../backend";

export type SportFilter = "all" | "football" | "basketball";
export type DateRangeFilter = "today" | "week" | "upcoming" | "past";

export interface FilterState {
  sport: SportFilter;
  dateRange: DateRangeFilter;
  league: string;
  search: string;
}

export type ConfidenceLevel = "high" | "medium" | "low";

export function getConfidenceLevel(score: number): ConfidenceLevel {
  if (score >= 75) return "high";
  if (score >= 50) return "medium";
  return "low";
}

export function confidenceLabel(level: ConfidenceLevel): string {
  switch (level) {
    case "high":
      return "High Confidence";
    case "medium":
      return "Medium Confidence";
    case "low":
      return "Low Confidence";
  }
}
