import { createCategory, deleteCategory } from "@/app/(admin)/admin/actions";
import { prisma } from "@/lib/prisma";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  _count: { posts: number };
};

export default async function CategoriesPage() {
  const categories: CategoryRow[] = await prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { posts: true }
      }
    }
  });

  return (
    <section>
      <div className="top-heading">
        <h1 style={{ margin: 0 }}>إدارة التصنيفات</h1>
      </div>

      <div className="card" style={{ padding: "1rem", marginBottom: "1rem" }}>
        <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>إضافة تصنيف جديد</h2>
        <form action={createCategory} style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <input
            name="name"
            required
            minLength={2}
            placeholder="مثال: تطوير ويب"
            style={{ flex: "1", minWidth: "220px", border: "1px solid #d1d5db", borderRadius: "10px", padding: "0.6rem" }}
          />
          <button type="submit" className="btn btn-primary">
            إضافة
          </button>
        </form>
      </div>

      <div className="card table-wrap">
        {categories.length === 0 ? (
          <p className="empty">لا توجد تصنيفات حتى الآن.</p>
        ) : (
          <table className="table" style={{ minWidth: "560px" }}>
            <thead>
              <tr>
                <th>الاسم</th>
                <th>الرابط</th>
                <th>عدد المقالات</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id}>
                  <td>{category.name}</td>
                  <td>{category.slug}</td>
                  <td>{category._count.posts}</td>
                  <td>
                    <form action={deleteCategory}>
                      <input type="hidden" name="id" value={category.id} />
                      <button type="submit" className="btn btn-danger" disabled={category._count.posts > 0}>
                        حذف
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
