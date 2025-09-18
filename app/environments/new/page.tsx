"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewEnvironment() {
  const [form, setForm] = useState<{ app?: string; stage?: string; region?: string; project?: string }>({});
  const router = useRouter();

  function submit() {
    alert("Submitted (mock): Jira created → MR → Plan → Apply. Redirecting to timeline...");
    router.push("/environments/env-stg");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Create Environment</h1>
        <Link href="/applications" className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100 dark:hover:bg-gray-900">Back</Link>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Application
            <input className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" placeholder="Diagnostic Suite" onChange={(e) => setForm({ ...form, app: e.target.value })} />
          </label>
          <label className="text-sm">Stage
            <select className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, stage: e.target.value })}>
              <option value="">Select stage</option>
              <option>dev</option>
              <option>staging</option>
              <option>prod</option>
            </select>
          </label>
          <label className="text-sm">Region
            <select className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, region: e.target.value })}>
              <option value="">Select region</option>
              <option>us-central1</option>
              <option>us-east1</option>
              <option>europe-west1</option>
            </select>
          </label>
          <label className="text-sm">Project
            <input className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" placeholder="platform-dev" onChange={(e) => setForm({ ...form, project: e.target.value })} />
          </label>
        </div>
        <div className="mt-6 flex justify-end">
          <button onClick={submit} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500">Create</button>
        </div>
      </div>
    </div>
  );
}

