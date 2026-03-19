"use client";

import clsx from "clsx";
import type { LogEntry } from "@/types/dashboard";

interface LogsTableProps {
    logs: LogEntry[];
}

export function LogsTable({ logs }: LogsTableProps) {
    return (
        <section className="rounded-xl border border-(--color-border) bg-(--color-card)">
            <div className="border-b border-(--color-border) px-5 py-4">
                <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                    Event Logs
                </h2>
            </div>

            <div className="max-h-112 overflow-y-auto overflow-x-auto">
                <table className="w-full min-w-155 table-fixed text-left text-sm">
                    <thead className="sticky top-0 z-10 bg-(--color-surface)/95 backdrop-blur">
                        <tr className="text-xs uppercase tracking-widest text-(--color-text-secondary)">
                            <th className="w-[46%] px-5 py-3 font-medium">Event</th>
                            <th className="w-[20%] px-5 py-3 font-medium">Time</th>
                            <th className="w-[20%] px-5 py-3 font-medium">Status</th>
                            <th className="w-[14%] px-5 py-3 font-medium">Severity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.length === 0 ? (
                            <tr>
                                <td className="px-5 py-10 text-center text-sm text-(--color-text-secondary)" colSpan={4}>
                                    No log events available. Simulation will populate events automatically.
                                </td>
                            </tr>
                        ) : (
                            logs.map((log) => (
                                <tr
                                    key={log.id}
                                    className="border-t border-(--color-border)/90 transition-colors hover:bg-(--color-surface)/35"
                                >
                                    <td className="truncate px-5 py-3.5 text-(--color-text-primary)">{log.event}</td>
                                    <td className="px-5 py-3.5 text-(--color-text-secondary)">{log.time}</td>
                                    <td className="px-5 py-3.5">
                                        <span
                                            className={clsx(
                                                "rounded-full px-2 py-1 text-xs font-medium",
                                                log.status === "DETECTED"
                                                    ? "bg-green-500/15 text-green-300"
                                                    : "bg-red-500/15 text-red-300",
                                            )}
                                        >
                                            {log.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3.5 text-(--color-text-primary)">{log.severity}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

