export type DetectionStatus = "DETECTED" | "NOT DETECTED";

export type Severity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type DashboardTab = "Dashboard" | "Logs" | "Metrics" | "Reports";

export interface MetricItem {
    label: string;
    value: string;
    tone?: "neutral" | "success" | "danger" | "info";
}

export interface Incident {
    attackType: string;
    timestamp: string;
    status: DetectionStatus;
    severity: Severity;
}

export interface LogEntry {
    id: string;
    event: string;
    time: string;
    status: DetectionStatus;
    severity: Severity;
}

export interface ActivityMessage {
    id: string;
    message: string;
    time: string;
}

export interface DashboardStats {
    totalAttacks: number;
    detected: number;
    undetected: number;
}
