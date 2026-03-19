"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ActivityMessage } from "@/types/dashboard";

interface ActivityFeedProps {
    activities: ActivityMessage[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
    return (
        <section className="rounded-xl border border-(--color-border) bg-(--color-card) p-5">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-(--color-text-secondary)">
                Activity Feed
            </h2>

            <div className="space-y-3">
                {activities.length === 0 && (
                    <p className="rounded-lg border border-(--color-border) bg-(--color-surface)/50 px-4 py-3 text-sm text-(--color-text-secondary)">
                        No activity messages yet. Events will appear as simulation data arrives.
                    </p>
                )}
                <AnimatePresence initial={false}>
                    {activities.map((activity) => (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className="rounded-lg border border-(--color-border)/90 bg-(--color-surface)/60 px-4 py-3"
                        >
                            <p className="text-sm text-(--color-text-primary)">{activity.message}</p>
                            <p className="mt-1 text-xs text-(--color-text-secondary)">{activity.time}</p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    );
}

