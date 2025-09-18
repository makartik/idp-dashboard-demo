"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";

type CommandPaletteProps = { open: boolean; onOpenChange: (v: boolean) => void };

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(true);
      }
      if (e.key === "Escape") onOpenChange(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenChange]);

  React.useEffect(() => {
    if (!open) return;
    ref.current?.querySelector<HTMLInputElement>("input")?.focus();
  }, [open]);

  const items = [
    { label: "Dashboard", href: "/" },
    { label: "Applications", href: "/applications" },
    { label: "Requests", href: "/requests" },
    { label: "Approvals", href: "/approvals" },
    { label: "Settings", href: "/settings" },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      onClick={() => onOpenChange(false)}
    >
      <div className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition ${open ? "opacity-100" : "opacity-0"}`} />
      <div ref={ref} className={`mx-auto mt-24 max-w-xl rounded-xl border border-gray-200 bg-white p-2 shadow-2xl ring-1 ring-black/5 transition dark:border-gray-800 dark:bg-gray-950 ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`} onClick={(e) => e.stopPropagation()}>
        <Command label="Global Search">
          <Command.Input placeholder="Search apps, envs, requests, Jira keys..." className="w-full rounded-md border border-transparent bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 outline-none dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400" />
          <Command.List className="max-h-80 overflow-y-auto">
            <Command.Empty className="p-3 text-sm text-gray-500">No results found.</Command.Empty>
            <Command.Group heading="Navigate">
              {items.map((it) => (
                <Command.Item
                  key={it.href}
                  onSelect={() => {
                    router.push(it.href);
                    onOpenChange(false);
                  }}
                >
                  {it.label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

