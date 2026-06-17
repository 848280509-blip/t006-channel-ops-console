import { describe, expect, it } from "vitest";
import { getDashboardStats, getOrders, getRecentActivities, getUsers } from "./mockApi";

describe("mockApi", () => {
  it("provides seed data for the existing dashboard pages", () => {
    expect(getDashboardStats()).toHaveLength(4);
    expect(getRecentActivities().length).toBeGreaterThan(0);
    expect(getUsers().length).toBeGreaterThan(0);
    expect(getOrders().length).toBeGreaterThan(0);
  });

  it("keeps channel source data available for future analytics tasks", () => {
    const channels = new Set(getOrders().map((order) => order.channel));

    expect(channels.has("广告投放")).toBe(true);
    expect(channels.has("自然搜索")).toBe(true);
  });
});
