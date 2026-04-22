import Link from "next/link";
import { requireAdminSession } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdminSession();

  return (
    <main className="admin-shell">
      <nav className="admin-nav">
        <div>
          <strong>مرحبًا، {admin.username}</strong>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Link href="/admin">الرئيسية</Link>
          <form action="/logout" method="post">
            <button className="secondary" type="submit">
              تسجيل الخروج
            </button>
          </form>
        </div>
      </nav>
      {children}
    </main>
  );
}
