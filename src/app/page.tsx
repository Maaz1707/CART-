"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ActivityFeed } from "@/components/ActivityFeed";
import { IncidentCard } from "@/components/IncidentCard";
import { LogsTable } from "@/components/LogsTable";
import { MetricsCards } from "@/components/MetricsCards";
import { ProgressBar } from "@/components/ProgressBar";
import { ReportsPanel } from "@/components/ReportsPanel";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import type {
  ActivityMessage,
  DashboardStats,
  DashboardTab,
  DetectionStatus,
  Incident,
  LogEntry,
  MetricItem,
  Severity,
} from "@/types/dashboard";

const attackTypes = [
  "Credential Stuffing",
  "Lateral Movement Attempt",
  "Privilege Escalation Probe",
  "Command and Control Beacon",
  "Malicious File Drop",
  "Suspicious API Abuse",
  "SQL Injection Pattern",
];

const severities: Severity[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

const activityMessages = [
  "Suspicious login detected",
  "File access anomaly",
  "Unusual outbound connection observed",
  "Endpoint policy violation flagged",
  "Rapid failed-authentication burst",
];

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

const createSimulationEvent = (): {
  attackType: string;
  severity: Severity;
  status: DetectionStatus;
  time: string;
  id: string;
} => {
  const attackType = attackTypes[Math.floor(Math.random() * attackTypes.length)];
  const severity = severities[Math.floor(Math.random() * severities.length)];
  const status: DetectionStatus = Math.random() < 0.82 ? "DETECTED" : "NOT DETECTED";
  const now = new Date();

  return {
    attackType,
    severity,
    status,
    time: formatTime(now),
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
  };
};

function LoadingSkeleton() {
  return (
    <section className="grid gap-5" aria-label="Loading dashboard">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-32 animate-pulse rounded-xl border border-(--color-border) bg-(--color-card)/80"
          />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <div className="h-112 animate-pulse rounded-xl border border-(--color-border) bg-(--color-card)/80" />
        <div className="grid gap-5">
          <div className="h-48 animate-pulse rounded-xl border border-(--color-border) bg-(--color-card)/80" />
          <div className="h-28 animate-pulse rounded-xl border border-(--color-border) bg-(--color-card)/80" />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [activeItem, setActiveItem] = useState<DashboardTab>("Dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isSimulationPaused, setIsSimulationPaused] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalAttacks: 0,
    detected: 0,
    undetected: 0,
  });
  const [incident, setIncident] = useState<Incident>({
    attackType: "Telemetry stream active",
    timestamp: formatTime(new Date()),
    status: "DETECTED",
    severity: "LOW",
  });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [activities, setActivities] = useState<ActivityMessage[]>([]);
  const [savedScrollPositions, setSavedScrollPositions] = useState<Record<DashboardTab, number>>({
    Dashboard: 0,
    Logs: 0,
    Metrics: 0,
    Reports: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoading(false), 550);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isSimulationPaused) {
      return undefined;
    }

    const interval = setInterval(() => {
      const event = createSimulationEvent();

      setStats((prev) => ({
        totalAttacks: prev.totalAttacks + 1,
        detected: prev.detected + (event.status === "DETECTED" ? 1 : 0),
        undetected: prev.undetected + (event.status === "NOT DETECTED" ? 1 : 0),
      }));

      setIncident({
        attackType: event.attackType,
        timestamp: event.time,
        status: event.status,
        severity: event.severity,
      });

      setLogs((prev) => [
        {
          id: event.id,
          event: event.attackType,
          time: event.time,
          status: event.status,
          severity: event.severity,
        },
        ...prev,
      ].slice(0, 80));

      const feedMessage =
        activityMessages[Math.floor(Math.random() * activityMessages.length)] +
        ` (${event.attackType})`;

      setActivities((prev) => [
        { id: event.id, message: feedMessage, time: event.time },
        ...prev,
      ].slice(0, 10));
    }, 2000);

    return () => clearInterval(interval);
  }, [isSimulationPaused]);

  const detectionRate = useMemo(() => {
    if (stats.totalAttacks === 0) {
      return 0;
    }
    return (stats.detected / stats.totalAttacks) * 100;
  }, [stats]);

  const metrics = useMemo<MetricItem[]>(
    () => [
      { label: "Total Attacks", value: stats.totalAttacks.toLocaleString() },
      { label: "Detected", value: stats.detected.toLocaleString(), tone: "success" },
      { label: "Undetected", value: stats.undetected.toLocaleString(), tone: "danger" },
      { label: "Detection Rate", value: `${detectionRate.toFixed(1)}%`, tone: "info" },
    ],
    [detectionRate, stats],
  );

  const handleClearLogs = () => {
    setLogs([]);
    setActivities([]);
  };

  const hasLogs = logs.length > 0;

  const handleTabChange = (nextTab: DashboardTab) => {
    setSavedScrollPositions((prev) => ({
      ...prev,
      [activeItem]: window.scrollY,
    }));
    setActiveItem(nextTab);
  };

  useEffect(() => {
    const savedPosition = savedScrollPositions[activeItem] ?? 0;
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: savedPosition, behavior: "auto" });
    });
  }, [activeItem, savedScrollPositions]);

  const renderMainContent = () => {
    if (activeItem === "Dashboard") {
      return (
        <>
          <MetricsCards metrics={metrics} />

          <section className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
            <LogsTable logs={logs} />
            <div className="grid gap-5">
              <IncidentCard incident={incident} />
              <ProgressBar value={detectionRate} />
            </div>
          </section>

          <ActivityFeed activities={activities} />
        </>
      );
    }

    if (activeItem === "Logs") {
      return (
        <section className="grid gap-5">
          <LogsTable logs={logs} />
          <ActivityFeed activities={activities} />
        </section>
      );
    }

    if (activeItem === "Metrics") {
      return (
        <section className="grid gap-5">
          <MetricsCards metrics={metrics} />
          <ProgressBar value={detectionRate} label="Detection Performance" />
          <IncidentCard incident={incident} />
        </section>
      );
    }

    return <ReportsPanel stats={stats} detectionRate={detectionRate} logs={logs} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="min-h-screen overflow-y-auto bg-(--color-bg)"
    >
      <div className="flex min-h-screen items-start">
        <Sidebar
          activeItem={activeItem}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((prev) => !prev)}
          onSelect={handleTabChange}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar
            title="CART Security Dashboard"
            isSimulationPaused={isSimulationPaused}
            onToggleSimulation={() => setIsSimulationPaused((prev) => !prev)}
            onClearLogs={handleClearLogs}
            hasLogs={hasLogs}
          />

          <main className="mx-auto w-full max-w-7xl flex-1 px-6 pb-12 pt-1 md:px-7">
            {isInitialLoading ? (
              <LoadingSkeleton />
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.section
                  key={activeItem}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="grid gap-5"
                >
                  {renderMainContent()}
                </motion.section>
              </AnimatePresence>
            )}
          </main>
        </div>
      </div>
    </motion.div>
  );
}

