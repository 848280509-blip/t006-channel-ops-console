import type { DashboardStat } from "@/types";

interface StatCardProps {
  stat: DashboardStat;
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <article className={`stat-card stat-card--${stat.tone}`}>
      <span>{stat.label}</span>
      <strong>{stat.value}</strong>
      <small>{stat.trend}</small>
    </article>
  );
}
