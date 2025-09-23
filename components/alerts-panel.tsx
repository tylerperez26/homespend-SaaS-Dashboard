import {
  BellAlertIcon,
  FireIcon,
  CalendarDaysIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";
import type { Alert } from "@/lib/data";

const icons = {
  bell: BellAlertIcon,
  fire: FireIcon,
  calendar: CalendarDaysIcon,
  shield: ShieldCheckIcon
};

interface AlertsPanelProps {
  alerts: Alert[];
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <section className="card col-span-full xl:col-span-4 p-6" aria-labelledby="alerts-title">
      <div className="flex items-center justify-between">
        <h2 id="alerts-title" className="text-lg font-semibold">
          Alertas y recordatorios
        </h2>
        <span className="rounded-full bg-warning/10 px-3 py-1 text-xs font-medium text-warning">
          {alerts.length} activos
        </span>
      </div>
      <ul className="mt-6 flex flex-col gap-4">
        {alerts.map((alert) => {
          const Icon = icons[alert.icon];
          return (
            <li
              key={alert.id}
              className="flex items-start gap-3 rounded-xl border border-slate-800/50 bg-slate-900/40 p-4"
            >
              <span
                className="rounded-xl p-2"
                style={{
                  backgroundColor:
                    alert.tone === "warning"
                      ? "rgba(249, 115, 22, 0.18)"
                      : alert.tone === "success"
                      ? "rgba(34, 197, 94, 0.18)"
                      : "rgba(99, 102, 241, 0.18)",
                  color:
                    alert.tone === "warning"
                      ? "#F97316"
                      : alert.tone === "success"
                      ? "#22C55E"
                      : "#6366F1"
                }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{alert.title}</p>
                <p className="text-xs text-foreground-muted">{alert.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}


