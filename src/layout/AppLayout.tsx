import { BarChart3, Home, ShoppingBag, UsersRound } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "首页仪表盘", icon: Home },
  { to: "/users", label: "用户管理", icon: UsersRound },
  { to: "/orders", label: "订单管理", icon: ShoppingBag },
];

export function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <BarChart3 size={22} />
          </div>
          <div>
            <strong>OrbitOps</strong>
            <span>运营控制台</span>
          </div>
        </div>

        <nav aria-label="主导航">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) => (isActive ? "nav-link nav-link--active" : "nav-link")}
              end={item.to === "/"}
              key={item.to}
              to={item.to}
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-panel">
        <div className="topbar">
          <span>增长运营 / 商业化</span>
          <strong>2026 Q2</strong>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
