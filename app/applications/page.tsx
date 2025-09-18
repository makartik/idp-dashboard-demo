import Link from "next/link";

const apps = [
  { id: "diagnostic", name: "Diagnostic Suite", owner: "Platform", envs: 6, health: "Healthy" },
  { id: "onboarding", name: "Smart Onboarding", owner: "Growth", envs: 4, health: "Degraded" },
];

export default function Applications() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Applications</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((a) => (
          <Link key={a.id} href={`/applications/${a.id}`} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-800 dark:bg-gray-950">
            <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">{a.name}</div>
            <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">Owner: {a.owner} · Envs: {a.envs}</div>
            <div className="mt-2 text-xs text-gray-700 dark:text-gray-300">Health: <span className={a.health === "Healthy" ? "text-emerald-500" : "text-amber-400"}>{a.health}</span></div>
          </Link>
        ))}
      </div>
    </div>
  );
}

