import {
  PencilSquareIcon,
  TrashIcon,
  SquaresPlusIcon
} from "@heroicons/react/24/outline";
import type { Transaction } from "@/lib/data";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <section className="card col-span-full p-6" id="transacciones">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Transacciones recientes</h2>
          <p className="text-sm text-foreground-muted">
            Actividad de los ultimos dias y acciones rapidas por cada gasto
          </p>
        </div>
        <button className="rounded-xl border border-slate-800/60 px-4 py-2 text-sm text-foreground-muted hover:border-primary/40 hover:text-foreground">
          Exportar CSV
        </button>
      </header>
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-foreground-muted">
            <tr>
              <th className="pb-3">Fecha</th>
              <th className="pb-3">Categoria</th>
              <th className="pb-3">Descripcion</th>
              <th className="pb-3">Monto</th>
              <th className="pb-3">Etiquetas</th>
              <th className="pb-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="text-sm">
                <td className="py-4 text-foreground-muted">{transaction.date}</td>
                <td className="py-4">
                  <span
                    className="chip"
                    style={{
                      backgroundColor: `${transaction.categoryColor}22`,
                      color: transaction.categoryColor
                    }}
                  >
                    {transaction.category}
                  </span>
                </td>
                <td className="py-4 text-foreground">{transaction.description}</td>
                <td className="py-4 font-semibold text-foreground">
                  ${transaction.amount.toFixed(2)}
                </td>
                <td className="py-4 text-foreground-muted">
                  <ul className="flex flex-wrap gap-2">
                    {transaction.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-slate-800/60 px-3 py-1 text-xs text-foreground">
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="py-4">
                  <div className="flex items-center justify-end gap-2 text-foreground-muted">
                    <button className="rounded-lg border border-transparent p-2 hover:border-slate-700 hover:text-foreground">
                      <PencilSquareIcon className="h-4 w-4" />
                    </button>
                    <button className="rounded-lg border border-transparent p-2 hover:border-slate-700 hover:text-foreground">
                      <SquaresPlusIcon className="h-4 w-4" />
                    </button>
                    <button className="rounded-lg border border-transparent p-2 hover:border-warning/60 hover:text-warning">
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}


