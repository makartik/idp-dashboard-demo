"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";
import { CommandPalette } from "@/components/command/command-palette";
import { ThemeToggle } from "@/components/chrome/theme-toggle";
import { motion } from "framer-motion";

const nav = [
  { href: "/", label: "Dashboard" },
  { href: "/applications", label: "Applications" },
  { href: "/requests", label: "Requests" },
  { href: "/approvals", label: "Approvals" },
  { href: "/settings", label: "Settings" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="grid min-h-dvh grid-cols-[260px_1fr] grid-rows-[56px_1fr]">
      <aside className="col-[1] row-span-2 border-r border-gray-200/60 text-gray-900 dark:border-gray-800/60 dark:text-gray-200">
        <div className="h-14 flex items-center gap-2 px-4">
          <div className="h-8 w-8 rounded-lg bg-indigo-600" />
          <div className="font-semibold">Automation Portal</div>
        </div>
        <nav className="px-2 py-2 space-y-1">
          {nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} className={`group flex items-center gap-2 rounded-md px-3 py-2 text-sm transition ${active ? "bg-indigo-50 text-indigo-700 font-medium dark:bg-indigo-500/10 dark:text-indigo-300" : "text-gray-900 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-200 dark:hover:text-gray-100 dark:hover:bg-gray-900"}`}>
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-4 left-0 w-[260px] px-4">
          <button onClick={() => setOpen(true)} className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-left text-sm text-gray-500 shadow-sm ring-1 ring-black/5 transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-400 dark:hover:bg-gray-900">
            ⌘K Search
          </button>
        </div>
      </aside>
      <header className="col-[2] row-[1] flex items-center justify-end gap-2 border-b border-gray-200/60 px-4 dark:border-gray-800/60">
        <Link href="/environments/new" className="hidden sm:inline-flex items-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500">New Environment</Link>
        <Link href="/resources/new" className="hidden sm:inline-flex items-center rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500">New Resource Request</Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </header>
      <main className="col-[2] row-[2] p-6">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, type: "spring", bounce: 0.3 }}>
          {children}
        </motion.div>
      </main>
      <CommandPalette open={open} onOpenChange={setOpen} />
    </div>
  );
}

