import clsx from "clsx";
import type { Metric } from "@/lib/data";

interface MetricCardProps {
  metric: Metric;
}

export function MetricCard({ metric }: MetricCardProps) {
  const max = Math.max(...metric.trend);
  const min = Math.min(...metric.trend);
  const coordinates = metric.trend.map((value, index) => {
    const x = metric.trend.length === 1 ? 50 : (index / (metric.trend.length - 1)) * 100;
    const y = 100 - ((value - min) / (max - min || 1)) * 100;
    return `${x},${y}`;
  });

  const polylinePoints = coordinates.join(" ");
  const areaPoints = [`0,100`, polylinePoints, `100,100`].join(" ");

  return (
    <article className="card flex flex-col gap-4 p-5" id={metric.id}>
      <header className="flex items-center justify-between text-xs uppercase tracking-wide text-foreground-muted">
        <span>{metric.label}</span>
        <span className={clsx(metric.positive ? "text-secondary" : "text-warning")}>{metric.change}</span>
      </header>
      <div>
        <p className="text-2xl font-semibold">{metric.value}</p>
        {metric.annotation ? <p className="mt-1 text-xs text-foreground-muted">{metric.annotation}</p> : null}
      </div>
      <svg viewBox="0 0 100 100" className="h-16 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`spark-${metric.id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(99,102,241,0.45)" />
            <stop offset="100%" stopColor="rgba(99,102,241,0)" />
          </linearGradient>
        </defs>
        <polyline fill={`url(#spark-${metric.id})`} stroke="none" points={areaPoints} />
        <polyline
          fill="none"
          stroke={metric.positive ? "#22D3EE" : "#F97316"}
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polylinePoints}
        />
      </svg>
    </article>
  );
}


