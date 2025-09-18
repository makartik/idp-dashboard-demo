import Link from "next/link";

export default function ApplicationDetail({ params }: { params: { appId: string } }) {
  const { appId } = params;
  const envs = [
    { id: "env-stg", name: "staging", status: "Running", lastChange: "1h ago" },
    { id: "env-prd", name: "production", status: "Healthy", lastChange: "1d ago" },
  ];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{appId}</h1>
        <Link href={`/environments/new?app=${appId}`} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500">Create Environment</Link>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
        <h2 className="text-sm font-medium text-gray-600 dark:text-gray-300">Environments</h2>
        <div className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
          {envs.map((e) => (
            <Link key={e.id} href={`/environments/${e.id}`} className="flex items-center justify-between py-3 text-sm hover:opacity-90">
              <div className="font-medium">{e.name}</div>
              <div className="text-gray-500">{e.status} · {e.lastChange}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

