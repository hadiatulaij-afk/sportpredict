import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

interface ProbabilityBarProps {
  homeWinPct: number;
  drawPct: number;
  awayWinPct: number;
  homeTeam: string;
  awayTeam: string;
  className?: string;
}

interface BarSegmentProps {
  label: string;
  pct: number;
  colorClass: string;
  animate: boolean;
  delay?: number;
}

function BarSegment({
  label,
  pct,
  colorClass,
  animate,
  delay = 0,
}: BarSegmentProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!animate) return;
    const timer = setTimeout(() => setWidth(pct), delay);
    return () => clearTimeout(timer);
  }, [animate, pct, delay]);

  return (
    <div className="flex items-center gap-2 min-w-0">
      <span className="text-xs font-mono text-muted-foreground w-16 truncate shrink-0">
        {label}
      </span>
      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            colorClass,
          )}
          style={{ width: `${width}%` }}
          aria-label={`${label} ${pct}%`}
        />
      </div>
      <span className="text-xs font-mono font-semibold text-foreground w-8 text-right shrink-0">
        {pct}%
      </span>
    </div>
  );
}

export function ProbabilityBar({
  homeWinPct,
  drawPct,
  awayWinPct,
  homeTeam,
  awayTeam,
  className,
}: ProbabilityBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("space-y-1.5", className)}>
      <BarSegment
        label={homeTeam}
        pct={homeWinPct}
        colorClass="prob-bar-win"
        animate={visible}
        delay={0}
      />
      <BarSegment
        label="Draw"
        pct={drawPct}
        colorClass="prob-bar-draw"
        animate={visible}
        delay={80}
      />
      <BarSegment
        label={awayTeam}
        pct={awayWinPct}
        colorClass="prob-bar-loss"
        animate={visible}
        delay={160}
      />
    </div>
  );
}
