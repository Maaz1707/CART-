"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import {
    Activity,
    BarChart3,
    ChevronLeft,
    FileBarChart2,
    LayoutDashboard,
    Logs,
} from "lucide-react";
import type { DashboardTab } from "@/types/dashboard";

const navItems = [
    { key: "Dashboard", icon: LayoutDashboard },
    { key: "Logs", icon: Logs },
    { key: "Metrics", icon: BarChart3 },
    { key: "Reports", icon: FileBarChart2 },
] as const;

interface SidebarProps {
    activeItem: DashboardTab;
    collapsed: boolean;
    onToggle: () => void;
    onSelect: (item: DashboardTab) => void;
}

export function Sidebar({
    activeItem,
    collapsed,
    onToggle,
    onSelect,
}: SidebarProps) {
    const width = useMemo(() => (collapsed ? 84 : 252), [collapsed]);

    return (
        <motion.aside
            animate={{ width }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="sticky top-0 z-20 flex h-screen flex-col border-r border-(--color-border) bg-(--color-surface)/95 p-4"
        >
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2 overflow-hidden">
                    <div className="grid h-9 w-9 place-items-center rounded-lg border border-(--color-border) bg-(--color-card) text-(--color-info)">
                        <Activity size={18} />
                    </div>
                    {!collapsed && (
                        <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="whitespace-nowrap text-sm font-semibold tracking-wide text-(--color-text-primary)"
                        >
                            CART Console
                        </motion.span>
                    )}
                </div>

                <button
                    onClick={onToggle}
                    className="grid h-8 w-8 place-items-center rounded-md border border-(--color-border) text-(--color-text-secondary) transition hover:text-(--color-text-primary)"
                    aria-label="Toggle sidebar"
                >
                    <motion.span
                        animate={{ rotate: collapsed ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ChevronLeft size={16} />
                    </motion.span>
                </button>
            </div>

            <nav className="space-y-1">
                {navItems.map(({ key, icon: Icon }) => {
                    const isActive = activeItem === key;

                    return (
                        <button
                            key={key}
                            onClick={() => onSelect(key)}
                            className={clsx(
                                "group flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition",
                                isActive
                                    ? "border-(--color-border) bg-(--color-card) text-(--color-text-primary)"
                                    : "border-transparent text-(--color-text-secondary) hover:border-(--color-border) hover:bg-(--color-card)/80 hover:text-(--color-text-primary)",
                            )}
                        >
                            <Icon size={17} />
                            {!collapsed && <span className="truncate">{key}</span>}
                        </button>
                    );
                })}
            </nav>
        </motion.aside>
    );
}

