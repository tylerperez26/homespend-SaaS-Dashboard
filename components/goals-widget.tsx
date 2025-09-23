import type { Goal } from "@/lib/data";

interface GoalsWidgetProps {
  goals: Goal[];
}

export function GoalsWidget({ goals }: GoalsWidgetProps) {
  return (
    <section className="card col-span-full xl:col-span-4 p-6" aria-labelledby="goals-title">
      <header className="flex items-center justify-between">
        <div>
          <h2 id="goals-title" className="text-lg font-semibold">
            Objetivos de ahorro
          </h2>
          <p className="text-sm text-foreground-muted">Manten tus metas bajo control</p>
        </div>
        <button className="rounded-lg border border-primary/30 px-3 py-1 text-xs text-primary hover:bg-primary/10">
          Anadir objetivo
        </button>
      </header>
      <ul className="mt-6 flex flex-col gap-4">
        {goals.map((goal) => {
          const progress = Math.min(100, Math.round((goal.saved / goal.target) * 100));
          return (
            <li key={goal.id} className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">{goal.title}</span>
                <span className="text-xs text-foreground-muted">Meta {goal.due}</span>
              </div>
              <div className="mt-2 flex items-end justify-between text-sm">
                <span className="font-semibold text-secondary">
                  ${goal.saved.toLocaleString("en-US")}
                </span>
                <span className="text-xs text-foreground-muted">de ${goal.target.toLocaleString("en-US")}</span>
              </div>
              <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-secondary to-primary"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-foreground-muted">{progress}% completado</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}


