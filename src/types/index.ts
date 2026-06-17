export interface DashboardStat {
  label: string;
  value: string;
  trend: string;
  tone: "emerald" | "blue" | "amber" | "slate";
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  time: string;
}

export interface User {
  id: string;
  name: string;
  source: string;
  status: "active" | "pending" | "disabled";
  joinedAt: string;
}

export interface Order {
  id: string;
  customer: string;
  amount: number;
  status: "paid" | "processing" | "refunded";
  channel: string;
}
