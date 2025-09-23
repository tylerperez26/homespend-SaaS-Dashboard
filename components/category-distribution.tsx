import type { CategoryShare } from "@/lib/data";

interface CategoryDistributionProps {
  categories: CategoryShare[];
}

export function CategoryDistribution({ categories }: CategoryDistributionProps) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  return (
    <section className="card col-span-full xl:col-span-4 p-6" id="presupuestos">
      <h2 className="text-lg font-semibold">Distribucion por categoria</h2>
      <p className="mt-1 text-sm text-foreground-muted">
        Visualiza como se reparte el gasto actual
      </p>
      <div className="mt-8 flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90 transform">
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="16"
            />
            {categories.map((category) => {
              const dash = (category.percentage / 100) * circumference;
              const gap = circumference - dash;
              const strokeDasharray = `${dash} ${gap}`;
              const strokeDashoffset = -cumulative;
              cumulative += dash;

              return (
                <circle
                  key={category.id}
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke={category.color}
                  strokeWidth="16"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
          <div className="absolute text-center">
            <p className="text-xs uppercase text-foreground-muted">Total mensual</p>
            <p className="text-2xl font-semibold">$4,980</p>
          </div>
        </div>
      </div>
      <ul className="mt-8 flex flex-col gap-3">
        {categories.map((category) => (
          <li key={category.id} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              <span className="font-medium text-foreground">{category.name}</span>
            </div>
            <div className="flex items-center gap-3 text-foreground-muted">
              <span>{category.percentage}%</span>
              <span className="font-semibold text-foreground">
                ${category.amount.toLocaleString("en-US")}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}


