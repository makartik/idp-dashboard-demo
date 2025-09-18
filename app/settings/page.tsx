export default function Settings() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Integrations</h2>
          <div className="mt-3 space-y-3 text-sm">
            <label className="block text-gray-800 dark:text-gray-100">Jira Cloud URL<input className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100" placeholder="https://your-domain.atlassian.net" /></label>
            <label className="block text-gray-800 dark:text-gray-100">GitLab Group<input className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100" placeholder="group/name" /></label>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">Notifications</h2>
          <div className="mt-3 space-y-3 text-sm">
            <label className="flex items-center gap-2 text-gray-800 dark:text-gray-100"><input type="checkbox" className="h-4 w-4" /> Email updates</label>
            <label className="flex items-center gap-2 text-gray-800 dark:text-gray-100"><input type="checkbox" className="h-4 w-4" /> Slack notifications</label>
          </div>
        </div>
      </div>
    </div>
  );
}

