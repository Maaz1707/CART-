"use client";

import { useEffect, useState } from "react";
import { Clock3, PauseCircle, PlayCircle, Trash2 } from "lucide-react";

interface TopbarProps {
    title: string;
    isSimulationPaused: boolean;
    onToggleSimulation: () => void;
    onClearLogs: () => void;
    hasLogs: boolean;
}

export function Topbar({
    title,
    isSimulationPaused,
    onToggleSimulation,
    onClearLogs,
    hasLogs,
}: TopbarProps) {
    const [clock, setClock] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => setClock(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <header className="sticky top-0 z-10 mb-6 border-b border-(--color-border) bg-(--color-surface)/80 px-6 py-4 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
                <div>
                    <h1 className="text-lg font-semibold tracking-tight text-(--color-text-primary) md:text-xl">
                        {title}
                    </h1>
                    <p className="mt-1 text-xs text-(--color-text-secondary)">
                        Continuous Automated Red Teaming telemetry overview
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
                    <button
                        onClick={onToggleSimulation}
                        className="inline-flex items-center gap-2 rounded-lg border border-(--color-border) bg-(--color-card) px-3 py-1.5 text-xs font-medium text-(--color-text-primary) transition hover:border-slate-500"
                    >
                        {isSimulationPaused ? <PlayCircle size={14} /> : <PauseCircle size={14} />}
                        {isSimulationPaused ? "Resume" : "Pause"}
                    </button>

                    <button
                        onClick={onClearLogs}
                        disabled={!hasLogs}
                        className="inline-flex items-center gap-2 rounded-lg border border-(--color-border) bg-(--color-card) px-3 py-1.5 text-xs text-(--color-text-secondary) transition hover:border-slate-500 hover:text-(--color-text-primary) disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Trash2 size={14} />
                        Clear Logs
                    </button>

                    <div className="inline-flex items-center gap-2 rounded-full border border-(--color-border) bg-(--color-card) px-3 py-1.5 text-xs text-(--color-text-primary)">
                        <span
                            className={`h-2.5 w-2.5 rounded-full ${isSimulationPaused ? "bg-amber-400" : "status-dot-live bg-(--color-success)"
                                }`}
                        />
                        {isSimulationPaused ? "Paused" : "Live"}
                    </div>

                    <div className="hidden items-center gap-2 rounded-lg border border-(--color-border) bg-(--color-card) px-3 py-1.5 text-xs text-(--color-text-secondary) sm:flex">
                        <Clock3 size={14} />
                        <span>{clock.toLocaleTimeString()}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

