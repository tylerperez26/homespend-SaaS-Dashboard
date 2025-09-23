"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";

interface AddExpenseModalProps {
  open: boolean;
  onClose: () => void;
}

const categories = ["Hogar", "Alimentos", "Transporte", "Entretenimiento", "Servicios", "Otros"];

export function AddExpenseModal({ open, onClose }: AddExpenseModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-800/70 bg-background-subtle p-6 shadow-neo">
        <form className="flex flex-col">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Anadir nuevo gasto</h2>
              <p className="text-sm text-foreground-muted">Registra el movimiento y asigna una categoria</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-transparent p-2 text-foreground-muted hover:border-slate-700 hover:text-foreground"
              aria-label="Cerrar"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </header>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-foreground-muted">Fecha</span>
              <input type="date" className="rounded-xl border border-slate-800/60 bg-slate-900/70 px-3 py-2 text-foreground focus:border-primary focus:outline-none" />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-foreground-muted">Monto</span>
              <input
                type="number"
                placeholder="0.00"
                className="rounded-xl border border-slate-800/60 bg-slate-900/70 px-3 py-2 text-foreground focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-foreground-muted">Categoria</span>
              <select className="rounded-xl border border-slate-800/60 bg-slate-900/70 px-3 py-2 text-foreground focus:border-primary focus:outline-none">
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-foreground-muted">Metodo de pago</span>
              <select className="rounded-xl border border-slate-800/60 bg-slate-900/70 px-3 py-2 text-foreground focus:border-primary focus:outline-none">
                <option>Tarjeta credito</option>
                <option>Tarjeta debito</option>
                <option>Efectivo</option>
                <option>Transferencia</option>
              </select>
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm">
              <span className="text-foreground-muted">Descripcion</span>
              <input
                type="text"
                placeholder="Ej. Compra supermercado"
                className="rounded-xl border border-slate-800/60 bg-slate-900/70 px-3 py-2 text-foreground focus:border-primary focus:outline-none"
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm">
              <span className="text-foreground-muted">Notas</span>
              <textarea
                rows={3}
                placeholder="Detalles adicionales"
                className="rounded-xl border border-slate-800/60 bg-slate-900/70 px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </label>
            <label className="md:col-span-2 flex items-center gap-2 rounded-xl border border-slate-800/60 bg-slate-900/70 px-4 py-3 text-sm text-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-700 bg-transparent" />
              Recurrente
              <select className="ml-auto rounded-lg border border-slate-800/60 bg-slate-900/70 px-3 py-1 text-xs focus:border-primary focus:outline-none">
                <option>Mensual</option>
                <option>Semanal</option>
                <option>Trimestral</option>
              </select>
            </label>
          </div>
          <footer className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-800/60 px-4 py-2 text-sm text-foreground-muted hover:text-foreground"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-background shadow-neo hover:brightness-110"
            >
              Guardar gasto
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}


