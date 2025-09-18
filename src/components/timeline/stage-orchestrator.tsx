"use client";
import { useEffect, useRef, useState } from "react";

type Step = { id: string; label: string; status: "pending" | "running" | "success" | "failed" };

export function StageOrchestrator() {
  const [steps, setSteps] = useState<Step[]>([]);
  const [complete, setComplete] = useState(false);
  const logsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const es = new EventSource("/api/stream");
    es.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === "step") {
        setSteps((prev) => [...prev, msg.data]);
      } else if (msg.type === "update") {
        setSteps((prev) => prev.map((s) => (s.id === msg.data.id ? { ...s, status: msg.data.status } : s)));
      } else if (msg.type === "complete") {
        setComplete(true);
      }
    };
    return () => es.close();
  }, []);

  useEffect(() => {
    logsRef.current?.scrollTo({ top: logsRef.current.scrollHeight, behavior: "smooth" });
  }, [steps]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-black/5 dark:border-gray-800 dark:bg-gray-950">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-300">Stage Orchestrator</h3>
        <div className={`text-xs ${complete ? "text-emerald-600" : "text-indigo-600"}`}>{complete ? "Complete" : "In progress"}</div>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {steps.map((s, idx) => (
          <div key={s.id} className={`flex items-center gap-2`}>
            <div className={`rounded-full px-3 py-1 text-xs transition ${s.status === "success" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : s.status === "running" ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200 animate-pulse" : s.status === "failed" ? "bg-red-50 text-red-700 ring-1 ring-red-200" : "bg-gray-50 text-gray-600 ring-1 ring-gray-200"}`}>
              {s.label}
            </div>
            {idx < steps.length - 1 && <div className="h-[1px] w-6 bg-gray-200 dark:bg-gray-800" />}
          </div>
        ))}
      </div>
      <div ref={logsRef} className="mt-3 h-48 overflow-auto rounded-md border border-gray-100 bg-gray-50 p-2 font-mono text-xs text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
        {steps.map((s) => (
          <div key={`log-${s.id}`}>[{new Date().toLocaleTimeString()}] {s.label} → {s.status}</div>
        ))}
      </div>
    </div>
  );
}

