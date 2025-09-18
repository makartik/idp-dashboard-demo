"use client";
import { useMemo, useState } from "react";

type Field = { key: string; label: string; placeholder?: string; type?: "text" | "number" | "select"; options?: string[] };
type Schema = { title: string; fields: Field[]; policyHints?: string[]; estCost?: string };

const SCHEMAS: Record<string, Schema> = {
  Project: {
    title: "GCP Project",
    fields: [
      { key: "name", label: "Project Name" },
      { key: "projectId", label: "Project ID" },
      { key: "folderId", label: "Folder ID" },
      { key: "billingAccount", label: "Billing Account" },
      { key: "budget", label: "Monthly Budget ($)", type: "number" },
    ],
    policyHints: ["Project IDs are immutable", "Budget alerts at 80% and 100%"],
    estCost: "$0 base (services vary)",
  },
  "GCS Bucket": {
    title: "GCS Bucket",
    fields: [
      { key: "name", label: "Bucket Name" },
      { key: "location", label: "Location", type: "select", options: ["us-central1", "us-east1", "europe-west1"] },
      { key: "storageClass", label: "Storage Class", type: "select", options: ["STANDARD", "NEARLINE", "COLDLINE", "ARCHIVE"] },
      { key: "cmekKey", label: "CMEK Key (optional)" },
      { key: "labels", label: "Labels (key1=val1,key2=val2)" },
    ],
    policyHints: ["Buckets are global", "Enable object versioning for critical data"],
    estCost: "+$5–$20/mo typical",
  },
  "Service Account": {
    title: "Service Account",
    fields: [
      { key: "name", label: "Name" },
      { key: "id", label: "ID (email prefix)" },
      { key: "roles", label: "Roles (comma-separated)" },
    ],
    policyHints: ["Prefer least privilege", "Avoid owner/editor roles"],
    estCost: "$0",
  },
  "Cloud SQL": {
    title: "Cloud SQL",
    fields: [
      { key: "engine", label: "Engine", type: "select", options: ["Postgres", "MySQL"] },
      { key: "version", label: "Version" },
      { key: "tier", label: "Tier", placeholder: "db-custom-2-7680" },
      { key: "region", label: "Region", type: "select", options: ["us-central1", "us-east1", "europe-west1"] },
      { key: "storageGb", label: "Storage (GB)", type: "number" },
    ],
    policyHints: ["Enable automated backups", "Use CMEK where required"],
    estCost: "+$150–$600/mo typical",
  },
  "GKE Cluster": {
    title: "GKE Cluster",
    fields: [
      { key: "name", label: "Cluster Name" },
      { key: "region", label: "Region", type: "select", options: ["us-central1", "us-east1", "europe-west1"] },
      { key: "nodes", label: "Node Count", type: "number" },
      { key: "machineType", label: "Machine Type", placeholder: "e2-standard-4" },
    ],
    policyHints: ["Enable Workload Identity", "Private clusters for prod"],
    estCost: "+$300–$1200/mo typical",
  },
  VM: {
    title: "Compute Engine VM",
    fields: [
      { key: "name", label: "Instance Name" },
      { key: "zone", label: "Zone", placeholder: "us-central1-a" },
      { key: "machineType", label: "Machine Type", placeholder: "e2-standard-2" },
      { key: "diskGb", label: "Disk (GB)", type: "number" },
    ],
    policyHints: ["Enable Shielded VM", "Restrict external IPs"],
    estCost: "+$25–$120/mo typical",
  },
};

export default function ResourceWizard() {
  const [resourceType, setResourceType] = useState<string>("");
  const [form, setForm] = useState<Record<string, string | number>>({ requester: "", description: "" });
  const schema = useMemo(() => (resourceType ? SCHEMAS[resourceType] : undefined), [resourceType]);

  function setField(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit() {
    alert("Submitted (mock) → Jira created, MR opened, TF plan will stream on environment timeline.");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">New GCP Resource</h1>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-gray-800 dark:text-gray-100">Requester
            <input className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" placeholder="Your name" onChange={(e) => setField("requester", e.target.value)} />
          </label>
          <label className="text-sm text-gray-800 dark:text-gray-100">Description
            <input className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" placeholder="Why is this needed?" onChange={(e) => setField("description", e.target.value)} />
          </label>
          <label className="text-sm text-gray-800 dark:text-gray-100">Resource Type
            <select value={resourceType} onChange={(e) => setResourceType(e.target.value)} className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950">
              <option value="">Select resource type</option>
              {Object.keys(SCHEMAS).map((k) => <option key={k}>{k}</option>)}
            </select>
          </label>
        </div>
      </div>

      {schema && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{schema.title}</div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {schema.fields.map((f) => (
              <label key={f.key} className="text-sm text-gray-800 dark:text-gray-100">
                {f.label}
                {f.type === "select" ? (
                  <select className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setField(f.key, e.target.value)}>
                    <option value="">Select {f.label.toLowerCase()}</option>
                    {f.options?.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={f.type === "number" ? "number" : "text"} placeholder={f.placeholder} className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-800 dark:bg-gray-950" onChange={(e) => setField(f.key, e.target.value)} />
                )}
              </label>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-md border border-gray-100 bg-gray-50 p-3 text-sm dark:border-gray-800 dark:bg-gray-900">
              <div className="font-medium">Policy Hints</div>
              <ul className="mt-1 list-disc pl-4 text-gray-600 dark:text-gray-400">
                {schema.policyHints?.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <div className="rounded-md border border-gray-100 bg-gray-50 p-3 text-sm dark:border-gray-800 dark:bg-gray-900">
              <div className="font-medium">Estimated Cost</div>
              <div className="mt-1 text-emerald-600">{schema.estCost}</div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button onClick={submit} className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500">Submit</button>
          </div>
        </div>
      )}
    </div>
  );
}

