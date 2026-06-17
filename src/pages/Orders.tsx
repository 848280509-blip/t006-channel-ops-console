import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getOrders } from "@/services/mockApi";

const currency = new Intl.NumberFormat("zh-CN", {
  currency: "CNY",
  maximumFractionDigits: 0,
  style: "currency",
});

export function Orders() {
  const orders = getOrders();

  return (
    <section className="page-stack">
      <PageHeader
        eyebrow="Commerce"
        title="订单管理"
        description="集中查看订单金额、履约状态和客户来源渠道，为后续运营分析提供基础数据。"
      />

      <section className="content-card">
        <div className="section-title">
          <h2>订单列表</h2>
          <span>{orders.length} 笔订单</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>订单编号</th>
                <th>客户</th>
                <th>金额</th>
                <th>渠道</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{currency.format(order.amount)}</td>
                  <td>{order.channel}</td>
                  <td>
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
