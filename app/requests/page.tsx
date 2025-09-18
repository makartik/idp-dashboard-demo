export default function Requests() {
  const columns = ["Requested", "In Review", "Approved", "In Progress", "Done"];
  const items = [
    { id: "r1", title: "GCS: diagnostics-logs", state: "Requested" },
    { id: "r2", title: "SQL: onboarding-db", state: "In Review" },
    { id: "r3", title: "GKE: prod cluster", state: "Approved" },
    { id: "r4", title: "VM: runner-01", state: "In Progress" },
    { id: "r5", title: "Project: platform-dev", state: "Done" },
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">All Requests</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {columns.map((c) => (
          <div key={c} className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
            <div className="text-sm font-medium text-gray-700 dark:text-gray-200">{c}</div>
            <div className="mt-2 space-y-2">
              {items.filter((i) => i.state === c).map((i) => (
                <div key={i.id} className="rounded-md border border-gray-100 bg-gray-50 p-3 text-sm text-gray-900 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100">
                  {i.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

