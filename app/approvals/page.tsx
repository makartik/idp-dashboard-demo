export default function Approvals() {
  const pending = [
    { id: "ap-101", title: "GCS: onboarding-uploads", cost: "+$12/mo", blast: "low", policy: "ok" },
    { id: "ap-102", title: "SQL: onboarding-db", cost: "+$180/mo", blast: "medium", policy: "2 flags" },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">My Approvals</h1>
      <div className="space-y-3">
        {pending.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
            <div className="text-sm text-gray-900 dark:text-gray-100">
              <div className="font-medium">{p.title}</div>
              <div className="text-gray-600 dark:text-gray-400">Cost: {p.cost} · Blast: {p.blast} · Policy: {p.policy}</div>
            </div>
            <div className="flex gap-2">
              <button className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm text-white shadow-sm transition hover:bg-emerald-500">Approve</button>
              <button className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white shadow-sm transition hover:bg-red-500">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

