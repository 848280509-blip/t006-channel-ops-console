import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { getDashboardStats, getRecentActivities } from "@/services/mockApi";

export function Dashboard() {
  const stats = getDashboardStats();
  const activities = getRecentActivities();

  return (
    <section className="page-stack">
      <PageHeader
        eyebrow="Overview"
        title="首页仪表盘"
        description="跟踪收入、客户、订单和近期运营动作，帮助团队快速判断业务健康度。"
      />

      <div className="stat-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <section className="content-card">
        <div className="section-title">
          <h2>近期动态</h2>
          <span>自动同步自本地 mock 数据</span>
        </div>
        <div className="activity-list">
          {activities.map((activity) => (
            <article className="activity-item" key={activity.id}>
              <div>
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
              </div>
              <time>{activity.time}</time>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
