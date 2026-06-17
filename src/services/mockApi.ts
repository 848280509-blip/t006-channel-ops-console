import type { Activity, DashboardStat, Order, User } from "@/types";

const dashboardStats: DashboardStat[] = [
  { label: "本月收入", value: "¥428,960", trend: "+12.8% 较上月", tone: "emerald" },
  { label: "活跃客户", value: "18,240", trend: "+7.4% 较上周", tone: "blue" },
  { label: "待处理订单", value: "326", trend: "42 单需关注", tone: "amber" },
  { label: "综合转化率", value: "8.7%", trend: "+1.6% 较上月", tone: "slate" },
];

const activities: Activity[] = [
  {
    id: "act-1",
    title: "企业版客户完成续费",
    description: "杭州云帆科技续费 12 个月企业套餐",
    time: "10 分钟前",
  },
  {
    id: "act-2",
    title: "新客完成首次下单",
    description: "来自自然搜索的客户完成 3 个席位采购",
    time: "32 分钟前",
  },
  {
    id: "act-3",
    title: "运营活动进入收尾阶段",
    description: "夏季增长活动剩余预算 18%",
    time: "1 小时前",
  },
];

const users: User[] = [
  { id: "u-1001", name: "林知远", source: "自然搜索", status: "active", joinedAt: "2026-05-18" },
  { id: "u-1002", name: "周南", source: "广告投放", status: "pending", joinedAt: "2026-05-21" },
  { id: "u-1003", name: "陈思雨", source: "合作渠道", status: "active", joinedAt: "2026-05-29" },
  { id: "u-1004", name: "许航", source: "内容营销", status: "disabled", joinedAt: "2026-06-01" },
];

const orders: Order[] = [
  { id: "SO-24061", customer: "杭州云帆科技", amount: 129800, status: "paid", channel: "合作渠道" },
  { id: "SO-24062", customer: "上海棱镜智能", amount: 46800, status: "processing", channel: "广告投放" },
  { id: "SO-24063", customer: "成都启明教育", amount: 21900, status: "paid", channel: "自然搜索" },
  { id: "SO-24064", customer: "深圳织网科技", amount: 9800, status: "refunded", channel: "内容营销" },
];

export function getDashboardStats() {
  return dashboardStats;
}

export function getRecentActivities() {
  return activities;
}

export function getUsers() {
  return users;
}

export function getOrders() {
  return orders;
}
