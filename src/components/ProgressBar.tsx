"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
    value: number;
    label?: string;
}

export function ProgressBar({ value, label = "Detection Rate" }: ProgressBarProps) {
    const safeValue = Math.max(0, Math.min(100, value));

    return (
        <div className="rounded-xl border border-(--color-border) bg-(--color-card) p-4">
            <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-(--color-text-secondary)">{label}</span>
                <span className="font-semibold text-(--color-text-primary)">{safeValue.toFixed(1)}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-(--color-border)">
                <motion.div
                    className="h-full rounded-full bg-(--color-success)"
                    animate={{ width: `${safeValue}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                />
            </div>
        </div>
    );
}

