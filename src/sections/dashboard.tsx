"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { motion } from "framer-motion";

export function Dashboard() {
  const { data: kpis } = useQuery({ queryKey: ["kpis"], queryFn: async () => fetch("/api/kpis").then((r) => r.json()) });
  const { data: feed } = useQuery({ queryKey: ["activity"], queryFn: async () => fetch("/api/activity").then((r) => r.json()) });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <div className="flex gap-2">
          <Link href="/environments/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500">New Environment</Link>
          <Link href="/requests/new" className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500">New Resource Request</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis?.cards?.map((c: any) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
            <div className="text-sm text-gray-600 dark:text-gray-300">{c.label}</div>
            <div className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">{c.value}</div>
            {c.delta && <div className={`mt-1 text-xs ${c.delta.startsWith("+") ? "text-emerald-600" : "text-red-600"}`}>{c.delta}</div>}
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Activity Timeline</h2>
          <div className="mt-3 space-y-3">
            {feed?.items?.map((it: any) => (
              <div key={it.id} className="flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-900">
                <div className="mt-1 h-2 w-2 rounded-full" style={{ background: it.color }} />
                <div>
                  <div className="text-sm text-gray-900 dark:text-gray-100">
                    <span className="font-medium">{it.title}</span> · <span className="text-gray-500 dark:text-gray-400">{it.time}</span>
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">{it.summary}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">My Work</h2>
          <div className="mt-3 space-y-2">
            {kpis?.myWork?.map((w: any) => (
              <Link key={w.id} href={w.href} className="block rounded-md border border-gray-100 bg-gray-50 p-3 text-sm text-gray-900 transition hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800">
                {w.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

