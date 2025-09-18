import { StageOrchestrator } from "@/components/timeline/stage-orchestrator";

export default function EnvironmentPage({ params }: { params: { envId: string } }) {
  const envId = params.envId;
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Environment: {envId}</h1>
          <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">App: Diagnostic Suite · Stage: Staging · Region: us-central1 · Cost MTD: $1,240</div>
        </div>
        <div className="flex gap-2">
          <a className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100 dark:hover:bg-gray-900" href="#">Open MR</a>
          <a className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100 dark:hover:bg-gray-900" href="#">Open Jira</a>
          <button className="rounded-md bg-red-600 px-3 py-2 text-sm text-white shadow-sm transition hover:bg-red-500">Rollback</button>
        </div>
      </div>
      <StageOrchestrator />
    </div>
  );
}

