import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, MapPin, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { FormResult, MatchStatus } from "../backend";
import { ConfidenceBadge } from "../components/ConfidenceBadge";
import { Layout } from "../components/Layout";
import { ProbabilityBar } from "../components/ProbabilityBar";
import { useGetMatch } from "../hooks/use-matches";
import { formatDate, formatKickoffTime } from "../lib/format";
import type { HeadToHeadEntry, TeamForm } from "../types";

function FormDot({ result }: { result: FormResult }) {
  return (
    <span
      className={cn(
        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground",
        result === FormResult.win && "bg-chart-1",
        result === FormResult.draw && "bg-chart-2",
        result === FormResult.loss && "bg-chart-3",
      )}
      title={result}
    >
      {result === FormResult.win ? "W" : result === FormResult.draw ? "D" : "L"}
    </span>
  );
}

function TeamFormRow({ form }: { form: TeamForm }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-foreground truncate">
        {form.teamName}
      </span>
      <div className="flex gap-1">
        {form.last5.map((r, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <FormDot key={`form-${form.teamName}-${i}`} result={r} />
        ))}
      </div>
    </div>
  );
}

function H2HRow({ entry, index }: { entry: HeadToHeadEntry; index: number }) {
  const homeWon = entry.homeScore > entry.awayScore;
  const awayWon = entry.awayScore > entry.homeScore;
  return (
    <div
      className="flex items-center gap-2 py-2 border-b border-border last:border-0"
      data-ocid={`h2h.item.${index + 1}`}
    >
      <span className="text-xs text-muted-foreground w-20 shrink-0">
        {formatDate(entry.date)}
      </span>
      <span
        className={cn(
          "flex-1 text-xs text-right",
          homeWon && "text-chart-1 font-semibold",
        )}
      >
        {entry.homeTeam}
      </span>
      <span className="text-sm font-mono font-bold text-foreground shrink-0 w-14 text-center">
        {Number(entry.homeScore)} – {Number(entry.awayScore)}
      </span>
      <span
        className={cn(
          "flex-1 text-xs",
          awayWon && "text-chart-1 font-semibold",
        )}
      >
        {entry.awayTeam}
      </span>
    </div>
  );
}

export default function MatchDetailPage() {
  const { id } = useParams({ from: "/match/$id" });
  const matchId = BigInt(id);
  const { data: match, isLoading, isError } = useGetMatch(matchId);

  if (isLoading) {
    return (
      <Layout>
        <div className="space-y-4 max-w-3xl mx-auto">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-48 w-full rounded-lg" />
          <Skeleton className="h-32 w-full rounded-lg" />
        </div>
      </Layout>
    );
  }

  if (isError || !match) {
    return (
      <Layout>
        <div
          className="max-w-3xl mx-auto py-16 text-center"
          data-ocid="match_detail.error_state"
        >
          <p className="text-muted-foreground text-lg">Match not found.</p>
          <Link
            to="/"
            className="text-primary text-sm mt-4 inline-block hover:underline"
          >
            ← Back to matches
          </Link>
        </div>
      </Layout>
    );
  }

  const { prediction, homeForm, awayForm, headToHead, keyStats } = match;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Back nav */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
          data-ocid="match_detail.back_link"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All Matches
        </Link>

        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-lg border border-border bg-card p-6"
        >
          {/* League + meta */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{match.league}</Badge>
              <Badge
                variant="outline"
                className={cn(
                  match.status === MatchStatus.completed
                    ? "border-muted-foreground text-muted-foreground"
                    : "border-primary/40 text-primary",
                )}
              >
                {match.status === MatchStatus.completed ? "Final" : "Upcoming"}
              </Badge>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatKickoffTime(match.kickoffTime)}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {match.venue}
              </span>
            </div>
          </div>

          {/* Teams */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex-1 text-center">
              <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-2 text-3xl">
                {match.sport === "football" ? "⚽" : "🏀"}
              </div>
              <h2 className="text-lg font-display font-bold text-foreground leading-tight">
                {match.homeTeam}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Home</p>
            </div>
            <div className="text-center shrink-0">
              <span className="text-xl font-mono font-bold text-muted-foreground">
                VS
              </span>
            </div>
            <div className="flex-1 text-center">
              <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-2 text-3xl">
                {match.sport === "football" ? "⚽" : "🏀"}
              </div>
              <h2 className="text-lg font-display font-bold text-foreground leading-tight">
                {match.awayTeam}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">Away</p>
            </div>
          </div>

          {/* Prediction section */}
          <div className="border-t border-border pt-5">
            <div className="flex items-start gap-6">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Match Probabilities
                </p>
                <ProbabilityBar
                  homeWinPct={Number(prediction.homeWinPct)}
                  drawPct={Number(prediction.drawPct)}
                  awayWinPct={Number(prediction.awayWinPct)}
                  homeTeam={match.homeTeam}
                  awayTeam={match.awayTeam}
                />
              </div>
              <div className="shrink-0 flex flex-col items-center gap-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Confidence
                </p>
                <ConfidenceBadge
                  score={Number(prediction.confidenceScore)}
                  size="lg"
                />
              </div>
            </div>

            {prediction.predictedScore && (
              <div className="mt-4 flex items-center gap-3 p-3 rounded-md bg-muted/30">
                <TrendingUp className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    Predicted Score
                  </p>
                  <p className="text-sm font-mono font-bold text-foreground">
                    {prediction.predictedScore}
                  </p>
                </div>
                {prediction.confidenceExplanation && (
                  <p className="text-xs text-muted-foreground ml-auto max-w-xs text-right hidden sm:block">
                    {prediction.confidenceExplanation}
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Key Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-lg border border-border bg-card p-4"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Key Stats
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Home Record</span>
                <span className="font-mono font-semibold text-foreground">
                  {keyStats.homeRecord}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Away Record</span>
                <span className="font-mono font-semibold text-foreground">
                  {keyStats.awayRecord}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Recent Streak</span>
                <span className="font-mono font-semibold text-foreground">
                  {keyStats.recentStreak}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Team Form */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="rounded-lg border border-border bg-card p-4"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Recent Form (Last 5)
            </h3>
            <div className="space-y-3">
              <TeamFormRow form={homeForm} />
              <TeamFormRow form={awayForm} />
            </div>
            <div className="flex gap-3 mt-3 pt-3 border-t border-border">
              {[FormResult.win, FormResult.draw, FormResult.loss].map((r) => (
                <div key={r} className="flex items-center gap-1.5">
                  <FormDot result={r} />
                  <span className="text-xs text-muted-foreground capitalize">
                    {r}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Head to Head */}
        {headToHead.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-lg border border-border bg-card p-4"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Head-to-Head History
            </h3>
            <div>
              {headToHead.map((entry, i) => (
                <H2HRow
                  key={`h2h-${Number(entry.date)}-${i}`}
                  entry={entry}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
