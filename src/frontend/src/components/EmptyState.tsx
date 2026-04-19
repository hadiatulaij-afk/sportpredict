import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Trophy } from "lucide-react";
import { cn } from "../lib/utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: "search" | "trophy" | "filter";
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const icons = {
  search: Search,
  trophy: Trophy,
  filter: SlidersHorizontal,
};

export function EmptyState({
  title = "No matches found",
  description = "Try adjusting your filters or check back later for upcoming matches.",
  icon = "trophy",
  action,
  className,
}: EmptyStateProps) {
  const Icon = icons[icon];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-20 px-6 text-center",
        className,
      )}
      data-ocid="matches.empty_state"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-display font-semibold text-foreground mb-2">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">
        {description}
      </p>
      {action && (
        <Button
          variant="outline"
          onClick={action.onClick}
          data-ocid="matches.empty_state_button"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
