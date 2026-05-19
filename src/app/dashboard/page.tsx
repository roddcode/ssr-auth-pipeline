"use client";

import { customFetch } from "@/core/auth/fetcher";
import { useState } from "react";

export default function DashboardPage() {
  const [logs, setLogs] = useState<string[]>([]);

  const fireRequests = async () => {
    setLogs((prev) => [...prev, "Firing 10 concurrent requests..."]);

    const promises = Array.from({ length: 10 }).map(async (_, i) => {
      try {
        const res = await customFetch("/api/test", { method: "GET" });
        const data = await res.json();
        return `Req ${i + 1}: ${res.status} - ${data.success ? "OK" : "ERR"}`;
      } catch (err: unknown) {
        if (err instanceof Error) {
          return `Req ${i + 1}: Failed - ${err.message}`;
        }
        return `Req ${i + 1}: Failed - Unknown error`;
      }
    });

    const results = await Promise.all(promises);
    setLogs((prev) => [...prev, ...results]);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-[oklch(0.95_0_0)]">
          Dashboard
        </h1>
        <p className="text-[oklch(0.65_0_0)] mt-2">
          Secure area. Click the button to test concurrent fetcher behavior.
        </p>
      </header>

      <div className="flex gap-4">
        <button
          type="button"
          onClick={fireRequests}
          className="min-h-[44px] min-w-[44px] px-6 rounded-lg bg-[oklch(0.70_0.15_250)] text-white font-medium active:scale-95 transition-transform"
        >
          Fire 10 Requests
        </button>
      </div>

      <div className="p-4 rounded-xl border border-white/[0.04] bg-black/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
        <h2 className="text-sm font-medium mb-3 text-[oklch(0.65_0_0)]">
          Test Logs
        </h2>
        <pre className="text-xs text-[oklch(0.65_0_0)] tabular-nums overflow-x-auto whitespace-pre-wrap min-h-[100px]">
          {logs.join("\n") || "No requests fired yet."}
        </pre>
      </div>
    </div>
  );
}
