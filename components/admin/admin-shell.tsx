import Link from "next/link";
import { ReactNode } from "react";
import { TopBar } from "@/components/admin/top-bar";

type AdminShellProps = {
  children: ReactNode;
};

const menuItems = [
  { href: "/admin", label: "الرئيسية" },
  { href: "/admin/posts", label: "المقالات" },
  { href: "/admin/posts/new", label: "مقال جديد" },
  { href: "/admin/categories", label: "التصنيفات" }
];

export function AdminShell({ children }: AdminShellProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "280px 1fr"
      }}
    >
      <aside
        style={{
          borderInlineStart: "1px solid #e5e7eb",
          background: "#111827",
          color: "#f9fafb",
          padding: "1.25rem"
        }}
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.2rem" }}>لوحة الإدارة</h2>
          <p style={{ marginTop: "0.5rem", color: "#9ca3af", fontSize: "0.9rem" }}>إدارة المحتوى والتصنيفات</p>
        </div>
        <nav style={{ display: "grid", gap: "0.5rem" }}>
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "block",
                padding: "0.7rem 0.85rem",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.04)",
                color: "#f3f4f6"
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div>
        <TopBar />
        <main className="container" style={{ paddingBlock: "1.3rem 2.2rem" }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*='grid-template-columns: 280px 1fr'] {
            grid-template-columns: 1fr;
          }

          aside {
            border-inline-start: none !important;
            border-bottom: 1px solid #1f2937;
          }
        }
      `}</style>
    </div>
  );
}
