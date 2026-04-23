import Link from "next/link";
import { createPost } from "@/app/(admin)/admin/actions";
import { prisma } from "@/lib/prisma";

type CategoryOption = { id: string; name: string };

export default async function NewPostPage() {
  const categories: CategoryOption[] = await prisma.category.findMany({
    orderBy: { name: "asc" }
  });

  return (
    <section>
      <div className="top-heading">
        <h1 style={{ margin: 0 }}>إنشاء مقال جديد</h1>
        <Link href="/admin/posts" className="btn btn-muted">
          الرجوع للمقالات
        </Link>
      </div>

      <form action={createPost} className="card" style={{ padding: "1rem" }}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="title">العنوان</label>
            <input id="title" name="title" required minLength={3} />
          </div>

          <div className="field">
            <label htmlFor="excerpt">الوصف المختصر</label>
            <textarea id="excerpt" name="excerpt" required minLength={10} rows={3} />
          </div>

          <div className="field">
            <label htmlFor="content">المحتوى</label>
            <textarea id="content" name="content" required minLength={30} rows={10} />
          </div>

          <div className="field">
            <label htmlFor="coverImage">رابط صورة الغلاف</label>
            <input id="coverImage" name="coverImage" type="url" placeholder="https://..." />
          </div>

          <div className="field">
            <label htmlFor="categoryId">التصنيف</label>
            <select id="categoryId" name="categoryId" required defaultValue="">
              <option value="" disabled>
                اختر تصنيفًا
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input type="checkbox" name="published" />
            نشر المقال مباشرة
          </label>

          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            <button className="btn btn-primary" type="submit">
              حفظ المقال
            </button>
            <Link href="/admin/posts" className="btn btn-muted">
              إلغاء
            </Link>
          </div>
        </div>
      </form>
    </section>
  );
}
