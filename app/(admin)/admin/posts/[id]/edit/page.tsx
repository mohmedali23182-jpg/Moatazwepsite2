import Link from "next/link";
import { notFound } from "next/navigation";
import { updatePost } from "@/app/(admin)/admin/actions";
import { prisma } from "@/lib/prisma";

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

type CategoryOption = { id: string; name: string };
type EditablePost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  published: boolean;
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;

  const [post, categories]: [EditablePost | null, CategoryOption[]] = await Promise.all([
    prisma.post.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } })
  ]);

  if (!post) {
    notFound();
  }

  const updatePostById = updatePost.bind(null, id);

  return (
    <section>
      <div className="top-heading">
        <h1 style={{ margin: 0 }}>تعديل المقال</h1>
        <Link href="/admin/posts" className="btn btn-muted">
          الرجوع للمقالات
        </Link>
      </div>

      <form action={updatePostById} className="card" style={{ padding: "1rem" }}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="title">العنوان</label>
            <input id="title" name="title" required minLength={3} defaultValue={post.title} />
          </div>

          <div className="field">
            <label htmlFor="excerpt">الوصف المختصر</label>
            <textarea id="excerpt" name="excerpt" required minLength={10} rows={3} defaultValue={post.excerpt} />
          </div>

          <div className="field">
            <label htmlFor="content">المحتوى</label>
            <textarea id="content" name="content" required minLength={30} rows={10} defaultValue={post.content} />
          </div>

          <div className="field">
            <label htmlFor="coverImage">رابط صورة الغلاف</label>
            <input id="coverImage" name="coverImage" type="url" defaultValue={post.coverImage} />
          </div>

          <div className="field">
            <label htmlFor="categoryId">التصنيف</label>
            <select id="categoryId" name="categoryId" required defaultValue={post.categoryId}>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input type="checkbox" name="published" defaultChecked={post.published} />
            المقال منشور
          </label>

          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            <button className="btn btn-primary" type="submit">
              حفظ التعديلات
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
