/**
 * Render Leaderboard - Top components by render count.
 * Bonus feature: component render leaderboard.
 */

import { useAppSelector } from "@/app/hooks";
import { selectRenderLeaderboard } from "@/features/performance/store/selectors";
import { EXCESSIVE_RENDER_THRESHOLD } from "@/features/performance/types";
import { Badge, Card } from "@/shared/components/ui";

export function RenderLeaderboard() {
  const leaderboard = useAppSelector((state) =>
    selectRenderLeaderboard(state, 10),
  );

  if (leaderboard.length === 0) {
    return (
      <Card
        title="Render Leaderboard"
        subtitle="Top 10 components by render count"
      >
        <p className="font-mono text-sm text-inspector-muted">
          No components tracked yet. Visit Demo Components to start.
        </p>
      </Card>
    );
  }

  return (
    <Card
      title="Render Leaderboard"
      subtitle="Top 10 components by render count"
    >
      <div className="space-y-2">
        {leaderboard.map((metric, index) => {
          const isExcessive = metric.renderCount >= EXCESSIVE_RENDER_THRESHOLD;
          return (
            <div
              key={metric.id}
              className="flex items-center justify-between rounded border border-inspector-border bg-inspector-bg/50 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-inspector-muted w-6">
                  #{index + 1}
                </span>
                <span className="font-mono text-sm font-medium text-white">
                  {metric.componentName}
                </span>
              </div>
              <Badge variant={isExcessive ? "danger" : "default"}>
                {metric.renderCount}
              </Badge>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
