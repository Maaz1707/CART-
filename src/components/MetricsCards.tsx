"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import type { MetricItem } from "@/types/dashboard";

interface MetricsCardsProps {
    metrics: MetricItem[];
}

const toneClass: Record<NonNullable<MetricItem["tone"]>, string> = {
    neutral: "text-(--color-text-primary)",
    success: "text-(--color-success)",
    danger: "text-(--color-danger)",
    info: "text-(--color-info)",
};

export function MetricsCards({ metrics }: MetricsCardsProps) {
    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((item, index) => {
                const tone = item.tone ?? "neutral";
                const isPrimary = index === 0 || item.label === "Detection Rate";

                return (
                    <motion.article
                        key={item.label}
                        layout
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        whileHover={{ scale: 1.02 }}
                        className="rounded-xl border border-(--color-border) bg-(--color-card) p-5"
                    >
                        <p className="text-xs uppercase tracking-[0.12em] text-(--color-text-secondary)/85">
                            {item.label}
                        </p>
                        <p
                            className={clsx(
                                "mt-3 tracking-tight",
                                isPrimary ? "text-4xl font-bold" : "text-3xl font-semibold",
                                toneClass[tone],
                            )}
                        >
                            {item.value}
                        </p>
                    </motion.article>
                );
            })}
        </div>
    );
}

