"use client";

import clsx from "clsx";
import type { TrendPoint } from "@/lib/data";

interface TrendChartProps {
  data: TrendPoint[];
  view: "mensual" | "semanal";
  onViewChange: (view: "mensual" | "semanal") => void;
}

export function TrendChart({ data, view, onViewChange }: TrendChartProps) {
  const maxValue = Math.max(...data.map((point) => Math.max(point.spend, point.budget)));

  const buildPath = (points: TrendPoint[], accessor: "spend" | "budget") =>
    points
      .map((point, index) => {
        const x = (index / (points.length - 1 || 1)) * 100;
        const y = 100 - (point[accessor] / (maxValue || 1)) * 100;
        const command = index === 0 ? "M" : "L";
        return `${command}${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(" ");

  const spendPath = buildPath(data, "spend");
  const budgetPath = buildPath(data, "budget");

  return (
    <section className="card col-span-full xl:col-span-8 p-6" id="reportes">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Tendencia de gastos vs. presupuesto</h2>
          <p className="text-sm text-foreground-muted">Comparativa del ultimo periodo seleccionado</p>
        </div>
        <div className="flex items-center rounded-full bg-slate-900/70 p-1 text-xs font-medium">
          {[
            { label: "Mensual", value: "mensual" },
            { label: "Semanal", value: "semanal" }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => onViewChange(option.value as "mensual" | "semanal")}
              className={clsx(
                "rounded-full px-3 py-1 transition",
                view === option.value
                  ? "bg-primary text-background"
                  : "text-foreground-muted hover:text-foreground"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </header>
      <div
        className="mt-6 grid gap-4 text-xs uppercase tracking-wide text-foreground-muted"
        style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}
      >
        {data.map((point) => (
          <span key={point.month}>{point.month}</span>
        ))}
      </div>
      <div className="relative mt-2 h-64 w-full">
        <svg viewBox="0 0 100 100" className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="gradient-spend" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(34, 211, 238, 0.4)" />
              <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
            </linearGradient>
          </defs>
          <path
            d={`${spendPath} L100 100 L0 100 Z`}
            fill="url(#gradient-spend)"
            stroke="none"
            opacity={0.45}
          />
          <path d={budgetPath} fill="none" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" />
          <path d={spendPath} fill="none" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800/50 bg-slate-900/40 p-4">
          <dt className="text-xs uppercase text-foreground-muted">Total Gastado</dt>
          <dd className="mt-1 text-lg font-semibold text-secondary">
            ${data.reduce((sum, point) => sum + point.spend, 0).toLocaleString("en-US")}
          </dd>
        </div>
        <div className="rounded-xl border border-slate-800/50 bg-slate-900/40 p-4">
          <dt className="text-xs uppercase text-foreground-muted">Presupuesto</dt>
          <dd className="mt-1 text-lg font-semibold text-primary">
            ${data.reduce((sum, point) => sum + point.budget, 0).toLocaleString("en-US")}
          </dd>
        </div>
      </dl>
    </section>
  );
}


