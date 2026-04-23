import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [postsCount, categoriesCount, publishedCount] = await Promise.all([
    prisma.post.count(),
    prisma.category.count(),
    prisma.post.count({ where: { published: true } })
  ]);

  const stats = [
    { label: "إجمالي المقالات", value: postsCount },
    { label: "إجمالي التصنيفات", value: categoriesCount },
    { label: "المقالات المنشورة", value: publishedCount }
  ];

  return (
    <section>
      <div className="top-heading">
        <h1 style={{ margin: 0 }}>نظرة عامة</h1>
      </div>
      <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        {stats.map((item) => (
          <article key={item.label} className="card" style={{ padding: "1rem" }}>
            <p style={{ marginTop: 0, color: "#6b7280" }}>{item.label}</p>
            <p style={{ margin: 0, fontSize: "1.9rem", fontWeight: 700 }}>{item.value}</p>
          </article>
        ))}
      </div>

      <div className="card" style={{ padding: "1rem", marginTop: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>اختصارات</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
          <Link href="/admin/posts/new" className="btn btn-primary">
            إنشاء مقال
          </Link>
          <Link href="/admin/categories" className="btn btn-muted">
            إدارة التصنيفات
          </Link>
          <Link href="/admin/posts" className="btn btn-muted">
            إدارة المقالات
          </Link>
        </div>
      </div>
    </section>
  );
}
