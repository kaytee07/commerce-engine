"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LogoutButton } from "@/components/admin/logout-button";
import type { AdminUser } from "@/lib/admin/contracts";

const navigation = [
  { label: "Overview", href: "/admin" },
  { label: "Categories", href: "/admin/categories" },
  { label: "Products", href: "/admin/products" },
  { label: "Orders", href: "/admin/orders" },
];

export function AdminShell({
  admin,
  children,
}: {
  admin: AdminUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <Link className="admin-wordmark admin-shell-wordmark" href="/admin">
            <span className="admin-wordmark-mark">L</span>
            <span>P10Shop</span>
          </Link>
          <nav className="admin-nav" aria-label="Admin navigation">
            <p>Workspace</p>
            {navigation.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === item.href
                  : Boolean(item.href && pathname.startsWith(item.href));

              if (!item.href) {
                return (
                  <span key={item.label}>
                    <span className="admin-nav-mark" aria-hidden="true" />
                    {item.label}
                    <small>Soon</small>
                  </span>
                );
              }

              return (
                <Link
                  className={active ? "is-active" : ""}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  key={item.label}
                >
                  <span className="admin-nav-mark" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="admin-sidebar-account">
          <div className="admin-avatar" aria-hidden="true">
            {admin.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{admin.name}</strong>
            <span>{admin.role === "SUPER_ADMIN" ? "Owner" : "Staff"}</span>
          </div>
          <LogoutButton />
        </div>
      </aside>

      <section className="admin-content">
        <header className="admin-topbar">
          <Link className="admin-mobile-wordmark" href="/admin">
            <span className="admin-wordmark-mark">L</span>
            <strong>P10Shop</strong>
          </Link>
          <div className="admin-topbar-status">
            <span className="admin-status-dot" aria-hidden="true" />
            Store operational
          </div>
          <div className="admin-topbar-avatar">{admin.name.charAt(0)}</div>
        </header>
        {children}
        <nav className="admin-mobile-nav" aria-label="Mobile admin navigation">
          {navigation
            .filter((item) => item.href)
            .map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === item.href
                  : pathname.startsWith(item.href!);
              return (
                <Link
                  href={item.href!}
                  className={active ? "is-active" : ""}
                  key={item.label}
                >
                  <span className="admin-nav-mark" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          <LogoutButton />
        </nav>
      </section>
    </main>
  );
}
