"use client";

import { useMemo, useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { MetricCard } from "@/components/metric-card";
import { TrendChart } from "@/components/trend-chart";
import { CategoryDistribution } from "@/components/category-distribution";
import { RecentTransactions } from "@/components/recent-transactions";
import { AlertsPanel } from "@/components/alerts-panel";
import { GoalsWidget } from "@/components/goals-widget";
import { AddExpenseModal } from "@/components/add-expense-modal";
import { MobileNav } from "@/components/mobile-nav";
import {
  metrics,
  trendPoints,
  weeklyTrendPoints,
  categories,
  transactions,
  alerts,
  goals
} from "@/lib/data";

export default function Page() {
  const [period, setPeriod] = useState("30d");
  const [view, setView] = useState<"mensual" | "semanal">("mensual");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const chartData = useMemo(() => (view === "mensual" ? trendPoints : weeklyTrendPoints), [view]);

  return (
    <div className="relative flex min-h-screen bg-background text-foreground">
      <Sidebar />
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <div className="flex w-full flex-col">
        <Header
          period={period}
          onPeriodChange={setPeriod}
          onAddExpense={() => setIsModalOpen(true)}
          onToggleMobileNav={() => setMobileNavOpen(true)}
        />
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
          <section className="grid grid-cols-1 gap-6 md:grid-cols-6 xl:grid-cols-12">
            {metrics.map((metric) => (
              <div key={metric.id} className="col-span-full md:col-span-3 xl:col-span-3">
                <MetricCard metric={metric} />
              </div>
            ))}
            <TrendChart data={chartData} view={view} onViewChange={setView} />
            <CategoryDistribution categories={categories} />
            <AlertsPanel alerts={alerts} />
            <GoalsWidget goals={goals} />
            <RecentTransactions transactions={transactions} />
          </section>
        </main>
      </div>
      <AddExpenseModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}


