import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getUsers } from "@/services/mockApi";

export function Users() {
  const users = getUsers();

  return (
    <section className="page-stack">
      <PageHeader
        eyebrow="Customers"
        title="用户管理"
        description="查看客户来源、账号状态和注册时间，用于支持运营团队做分层跟进。"
      />

      <section className="content-card">
        <div className="section-title">
          <h2>用户列表</h2>
          <span>{users.length} 位客户</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>用户 ID</th>
                <th>姓名</th>
                <th>来源</th>
                <th>状态</th>
                <th>注册时间</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.source}</td>
                  <td>
                    <StatusBadge status={user.status} />
                  </td>
                  <td>{user.joinedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
