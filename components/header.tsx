"use client";

import { PlusIcon, MagnifyingGlassIcon, Bars3Icon } from "@heroicons/react/24/outline";

const periods = [
  { label: "Ultimos 30 dias", value: "30d" },
  { label: "Este trimestre", value: "quarter" },
  { label: "Este ano", value: "year" }
];

interface HeaderProps {
  period: string;
  onPeriodChange: (value: string) => void;
  onAddExpense: () => void;
  onToggleMobileNav?: () => void;
}

export function Header({ period, onPeriodChange, onAddExpense, onToggleMobileNav }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-800/60 bg-background/95 px-4 md:px-6 backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onToggleMobileNav?.()}
          className="inline-flex items-center justify-center rounded-xl border border-slate-800/60 p-2 text-foreground lg:hidden"
          aria-label="Abrir navegacion"
        >
          <Bars3Icon className="h-5 w-5" />
        </button>
        <div className="flex flex-col">
          <nav className="text-xs text-foreground-muted">Inicio / Panorama general</nav>
          <h1 className="mt-1 text-xl font-semibold text-foreground">Panel financiero del hogar</h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <label className="hidden lg:flex items-center rounded-full border border-slate-800/60 bg-slate-900/70 px-4 py-2 text-sm text-foreground-muted focus-within:border-primary/40">
          <MagnifyingGlassIcon className="mr-2 h-4 w-4" />
          <input
            type="search"
            placeholder="Buscar transacciones"
            className="w-40 bg-transparent text-sm text-foreground placeholder:text-foreground-muted focus:outline-none"
          />
        </label>
        <div className="relative">
          <select
            value={period}
            onChange={(event) => onPeriodChange(event.target.value)}
            className="appearance-none rounded-full border border-slate-800/60 bg-slate-900/60 px-4 py-2 text-sm font-medium text-foreground hover:border-primary/40 focus:border-primary focus:outline-none"
          >
            {periods.map((p) => (
              <option key={p.value} value={p.value} className="bg-background-subtle">
                {p.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-foreground-muted">v</span>
        </div>
        <button
          onClick={onAddExpense}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-background shadow-neo transition hover:shadow-lg hover:brightness-110"
        >
          <PlusIcon className="h-4 w-4" />
          Anadir gasto
        </button>
      </div>
    </header>
  );
}


