"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import type { Incident, Severity } from "@/types/dashboard";

interface IncidentCardProps {
    incident: Incident;
}

const severityClass: Record<Severity, string> = {
    LOW: "bg-emerald-500/15 text-emerald-300",
    MEDIUM: "bg-sky-500/15 text-sky-300",
    HIGH: "bg-amber-500/15 text-amber-300",
    CRITICAL: "bg-red-500/15 text-red-300",
};

export function IncidentCard({ incident }: IncidentCardProps) {
    const detected = incident.status === "DETECTED";

    return (
        <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="rounded-xl border border-(--color-border) bg-(--color-card) p-5"
        >
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                    Live Incident
                </h2>
                <time className="text-xs text-(--color-text-secondary)">{incident.timestamp}</time>
            </div>

            <p className="text-xl font-semibold text-(--color-text-primary)">{incident.attackType}</p>

            <div className="mt-4 flex flex-wrap gap-2">
                <span
                    className={clsx(
                        "rounded-full px-2.5 py-1 text-xs font-semibold",
                        detected
                            ? "bg-green-500/15 text-green-300"
                            : "bg-red-500/15 text-red-300",
                    )}
                >
                    {incident.status}
                </span>
                <span className={clsx("rounded-full px-2.5 py-1 text-xs font-semibold", severityClass[incident.severity])}>
                    {incident.severity}
                </span>
            </div>
        </motion.section>
    );
}

