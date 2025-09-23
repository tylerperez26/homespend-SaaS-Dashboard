import {
  HomeIcon,
  BanknotesIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  Squares2X2Icon
} from "@heroicons/react/24/outline";
import { UserCircleIcon, ArrowRightOnRectangleIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import clsx from "clsx";

export const navigation = [
  { name: "Inicio", href: "#", icon: HomeIcon, current: true },
  { name: "Transacciones", href: "#transacciones", icon: BanknotesIcon },
  { name: "Presupuestos", href: "#presupuestos", icon: Squares2X2Icon },
  { name: "Reportes", href: "#reportes", icon: ChartBarIcon },
  { name: "Ajustes", href: "#ajustes", icon: Cog6ToothIcon }
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col bg-background-subtle border-r border-slate-800/60 w-[280px] min-h-screen p-6 gap-8">
      <Link href="#" className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-lg font-bold text-background">
          HS
        </div>
        <div>
          <p className="text-base font-semibold tracking-wide">HomeSpend</p>
          <p className="text-xs text-foreground-muted">Control inteligente del hogar</p>
        </div>
      </Link>
      <nav className="flex-1">
        <ul className="flex flex-col gap-2 text-sm">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200",
                  item.current
                    ? "bg-primary/15 text-foreground"
                    : "text-foreground-muted hover:bg-primary/10 hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto rounded-2xl border border-slate-800/60 bg-gradient-radial p-4">
        <div className="flex items-center gap-3">
          <UserCircleIcon className="h-10 w-10 text-secondary" />
          <div>
            <p className="text-sm font-semibold">Laura Martinez</p>
            <p className="text-xs text-foreground-muted">Administrador</p>
          </div>
        </div>
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800/60 px-3 py-2 text-sm font-medium text-foreground hover:bg-primary/20 transition">
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
          Cerrar sesion
        </button>
      </div>
    </aside>
  );
}


