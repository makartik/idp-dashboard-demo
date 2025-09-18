"use client";
import { useState } from "react";
import Link from "next/link";

type Step = 1 | 2 | 3;

export default function NewRequest() {
  const [type, setType] = useState<"environment" | "gcp">();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<Record<string, string>>({});

  function next() { setStep((s) => (s < 3 ? ((s + 1) as Step) : s)); }
  function prev() { setStep((s) => (s > 1 ? ((s - 1) as Step) : s)); }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">New Request</h1>
        <Link href="/requests" className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100 dark:hover:bg-gray-900">Back</Link>
      </div>
      {step === 1 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <button onClick={() => { setType("environment"); setStep(2); }} className="rounded-xl border border-gray-200 bg-white p-6 text-left shadow-sm ring-1 ring-black/5 transition hover:shadow-md dark:border-gray-800 dark:bg-gray-950">
            <div className="text-lg font-medium">Create/Update Environment</div>
            <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">For application stacks</div>
          </button>
          <button onClick={() => { setType("gcp"); setStep(2); }} className="rounded-xl border border-gray-200 bg-white p-6 text-left shadow-sm ring-1 ring-black/5 transition hover:shadow-md dark:border-gray-800 dark:bg-gray-950">
            <div className="text-lg font-medium">GCP Resource</div>
            <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">Project/Bucket/SA/SQL/GKE/VM</div>
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
          <div className="text-sm text-gray-700 dark:text-gray-200">{type === "environment" ? "Environment Details" : "GCP Resource Details"}</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input placeholder="Requester name" className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, requester: e.target.value })} />
            <input placeholder="Description" className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, description: e.target.value })} />
            {type === "environment" ? (
              <>
                <input placeholder="Application" className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, app: e.target.value })} />
                <input placeholder="Stage (dev/staging/prod)" className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, stage: e.target.value })} />
              </>
            ) : (
              <>
                <select className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, resource: e.target.value })}>
                  <option value="">Select resource</option>
                  <option>Project</option>
                  <option>GCS Bucket</option>
                  <option>Service Account</option>
                  <option>Cloud SQL</option>
                  <option>GKE Cluster</option>
                  <option>VM</option>
                </select>
                <input placeholder="Region" className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setForm({ ...form, region: e.target.value })} />
              </>
            )}
          </div>
          <div className="mt-4 flex justify-between">
            <button onClick={prev} className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900">Back</button>
            <button onClick={next} className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500">Review</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">Review & Submit</div>
          <pre className="mt-3 max-h-60 overflow-auto rounded-md bg-gray-50 p-3 text-xs dark:bg-gray-900">{JSON.stringify({ type, form, diff: "+2 resources, ~1 change, -0 destroy", costDelta: "+$12/mo" }, null, 2)}</pre>
          <div className="mt-4 flex justify-between">
            <button onClick={prev} className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm transition hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900">Back</button>
            <button onClick={() => alert("Submitted (mock): Jira created, MR opened, timeline started")} className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500">Submit</button>
          </div>
        </div>
      )}
    </div>
  );
}

