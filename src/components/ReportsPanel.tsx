import type { DashboardStats, LogEntry } from "@/types/dashboard";

interface ReportsPanelProps {
    stats: DashboardStats;
    detectionRate: number;
    logs: LogEntry[];
}

export function ReportsPanel({ stats, detectionRate, logs }: ReportsPanelProps) {
    const suspiciousEvents = logs.filter((item) => item.status === "NOT DETECTED" || item.severity === "HIGH" || item.severity === "CRITICAL").slice(0, 8);
    const isLowRate = detectionRate < 75;

    const detectedBarWidth = stats.totalAttacks === 0 ? 0 : (stats.detected / stats.totalAttacks) * 100;
    const undetectedBarWidth = stats.totalAttacks === 0 ? 0 : (stats.undetected / stats.totalAttacks) * 100;

    return (
        <section className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
            <article className="rounded-xl border border-(--color-border) bg-(--color-card) p-5">
                <header className="border-b border-(--color-border) pb-4">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                        Security Report Summary
                    </h2>
                    <p className="mt-3 text-base leading-6 text-(--color-text-primary)">
                        System shows {detectionRate.toFixed(1)}% detection efficiency over {stats.totalAttacks.toLocaleString()} events.
                    </p>
                </header>

                <section className="mt-5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                        Key Totals
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-lg border border-(--color-border) bg-(--color-surface)/60 p-4">
                            <p className="text-xs uppercase text-(--color-text-secondary)">Total</p>
                            <p className="mt-2 text-2xl font-semibold text-(--color-text-primary)">{stats.totalAttacks.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg border border-(--color-border) bg-(--color-surface)/60 p-4">
                            <p className="text-xs uppercase text-(--color-text-secondary)">Detected</p>
                            <p className="mt-2 text-2xl font-semibold text-(--color-success)">{stats.detected.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg border border-(--color-border) bg-(--color-surface)/60 p-4">
                            <p className="text-xs uppercase text-(--color-text-secondary)">Undetected</p>
                            <p className="mt-2 text-2xl font-semibold text-(--color-danger)">{stats.undetected.toLocaleString()}</p>
                        </div>
                        <div className="rounded-lg border border-(--color-border) bg-(--color-surface)/60 p-4">
                            <p className="text-xs uppercase text-(--color-text-secondary)">Rate</p>
                            <p className={`mt-2 text-2xl font-semibold ${isLowRate ? "text-red-300" : "text-(--color-info)"}`}>
                                {detectionRate.toFixed(1)}%
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mt-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                        Detection Distribution
                    </h3>
                    <div className="mt-3 space-y-4">
                        <div>
                            <div className="mb-2 flex items-center justify-between text-xs text-(--color-text-secondary)">
                                <span>Detected share</span>
                                <span>{detectedBarWidth.toFixed(1)}%</span>
                            </div>
                            <div className="h-2.5 overflow-hidden rounded-full bg-(--color-border)">
                                <div className="h-full rounded-full bg-(--color-success)" style={{ width: `${detectedBarWidth}%` }} />
                            </div>
                        </div>
                        <div>
                            <div className="mb-2 flex items-center justify-between text-xs text-(--color-text-secondary)">
                                <span>Undetected share</span>
                                <span>{undetectedBarWidth.toFixed(1)}%</span>
                            </div>
                            <div className="h-2.5 overflow-hidden rounded-full bg-(--color-border)">
                                <div className="h-full rounded-full bg-(--color-danger)" style={{ width: `${undetectedBarWidth}%` }} />
                            </div>
                        </div>
                    </div>
                </section>

                {isLowRate && (
                    <div className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                        Detection rate is below enterprise target threshold. Review missed events urgently.
                    </div>
                )}
            </article>

            <article className="rounded-xl border border-(--color-border) bg-(--color-card) p-5">
                <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                    Recent Suspicious Events
                </h3>
                <div className="mt-4 max-h-80 overflow-y-auto space-y-2 pr-1">
                    {suspiciousEvents.length === 0 ? (
                        <p className="rounded-lg border border-(--color-border) bg-(--color-surface)/50 px-3 py-2 text-sm text-(--color-text-secondary)">
                            No suspicious events yet.
                        </p>
                    ) : (
                        suspiciousEvents.map((event) => (
                            <div key={event.id} className="rounded-lg border border-(--color-border) bg-(--color-surface)/50 px-3 py-2">
                                <p className="text-sm text-(--color-text-primary)">{event.event}</p>
                                <div className="mt-1 flex items-center justify-between text-xs text-(--color-text-secondary)">
                                    <span>{event.time}</span>
                                    <span>{event.status} | {event.severity}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </article>
        </section>
    );
}
