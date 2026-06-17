type Status = "active" | "pending" | "disabled" | "paid" | "processing" | "refunded";

const labels: Record<Status, string> = {
  active: "活跃",
  pending: "待确认",
  disabled: "停用",
  paid: "已支付",
  processing: "处理中",
  refunded: "已退款",
};

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`status-badge status-badge--${status}`}>{labels[status]}</span>;
}
