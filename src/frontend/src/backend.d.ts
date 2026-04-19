import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MatchSummary {
    id: MatchId;
    status: MatchStatus;
    homeTeam: string;
    confidenceScore: bigint;
    sport: Sport;
    league: string;
    awayTeam: string;
    awayWinPct: bigint;
    homeWinPct: bigint;
    kickoffTime: Timestamp;
    drawPct: bigint;
}
export type Timestamp = bigint;
export interface HeadToHeadEntry {
    homeTeam: string;
    date: Timestamp;
    homeScore: bigint;
    awayTeam: string;
    awayScore: bigint;
}
export interface Prediction {
    confidenceExplanation: string;
    predictedScore: string;
    confidenceScore: bigint;
    awayWinPct: bigint;
    homeWinPct: bigint;
    drawPct: bigint;
}
export interface MatchFilter {
    status?: MatchStatus;
    sport?: Sport;
    league?: string;
}
export interface TeamForm {
    teamName: string;
    last5: Array<FormResult>;
}
export interface Match {
    id: MatchId;
    status: MatchStatus;
    prediction: Prediction;
    homeForm: TeamForm;
    venue: string;
    homeTeam: string;
    sport: Sport;
    league: string;
    awayForm: TeamForm;
    awayTeam: string;
    keyStats: KeyStats;
    headToHead: Array<HeadToHeadEntry>;
    kickoffTime: Timestamp;
}
export type MatchId = bigint;
export interface KeyStats {
    recentStreak: string;
    awayRecord: string;
    homeRecord: string;
}
export enum FormResult {
    win = "win",
    draw = "draw",
    loss = "loss"
}
export enum MatchStatus {
    upcoming = "upcoming",
    completed = "completed"
}
export enum Sport {
    basketball = "basketball",
    football = "football"
}
export interface backendInterface {
    addMatch(sport: Sport, status: MatchStatus, homeTeam: string, awayTeam: string, kickoffTime: Timestamp, league: string, venue: string, prediction: Prediction, homeForm: TeamForm, awayForm: TeamForm, headToHead: Array<HeadToHeadEntry>, keyStats: KeyStats): Promise<MatchId>;
    getMatch(id: MatchId): Promise<Match | null>;
    listLeagues(): Promise<Array<string>>;
    listMatches(filter: MatchFilter): Promise<Array<MatchSummary>>;
}
