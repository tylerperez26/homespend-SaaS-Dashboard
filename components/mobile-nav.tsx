"use client";

import Link from "next/link";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { navigation } from "@/components/sidebar";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur">
      <div className="absolute inset-y-0 left-0 w-80 bg-background-subtle p-6 shadow-neo">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-base font-semibold">HomeSpend</p>
            <p className="text-xs text-foreground-muted">Control del hogar</p>
          </div>
          <button onClick={onClose} className="rounded-full border border-transparent p-2 text-foreground-muted hover:border-slate-700 hover:text-foreground">
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-6">
          <ul className="flex flex-col gap-2 text-sm">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-foreground hover:bg-primary/15"
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}


