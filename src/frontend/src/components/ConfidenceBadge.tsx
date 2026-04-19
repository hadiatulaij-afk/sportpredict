import { cn } from "../lib/utils";
import { getConfidenceLevel } from "../types";

interface ConfidenceBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: { ring: "w-12 h-12 text-sm", label: "text-[10px]" },
  md: { ring: "w-16 h-16 text-xl", label: "text-xs" },
  lg: { ring: "w-20 h-20 text-2xl", label: "text-sm" },
};

const levelStyles = {
  high: {
    ring: "ring-chart-1",
    text: "text-chart-1",
    bg: "bg-chart-1/10",
    label: "High",
  },
  medium: {
    ring: "ring-chart-2",
    text: "text-chart-2",
    bg: "bg-chart-2/10",
    label: "Med",
  },
  low: {
    ring: "ring-chart-3",
    text: "text-chart-3",
    bg: "bg-chart-3/10",
    label: "Low",
  },
};

export function ConfidenceBadge({
  score,
  size = "md",
  showLabel = true,
  className,
}: ConfidenceBadgeProps) {
  const level = getConfidenceLevel(score);
  const styles = levelStyles[level];
  const sizes = sizeStyles[size];

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div
        className={cn(
          "rounded-full flex flex-col items-center justify-center ring-2 font-display font-bold",
          styles.ring,
          styles.bg,
          sizes.ring,
        )}
        title={`Confidence: ${score}%`}
      >
        <span
          className={cn(
            "leading-none font-bold",
            styles.text,
            sizes.ring.includes("12") ? "text-sm" : "text-base",
          )}
        >
          {score}%
        </span>
      </div>
      {showLabel && (
        <span
          className={cn(
            "font-semibold uppercase tracking-wider",
            styles.text,
            sizes.label,
          )}
        >
          {styles.label}
        </span>
      )}
    </div>
  );
}
