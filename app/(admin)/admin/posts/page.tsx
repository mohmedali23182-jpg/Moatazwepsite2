import Link from "next/link";
import { deletePost } from "@/app/(admin)/admin/actions";
import { prisma } from "@/lib/prisma";

type PostRow = {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  category: { name: string };
};

export default async function AdminPostsPage() {
  const posts: PostRow[] = await prisma.post.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <section>
      <div className="top-heading">
        <h1 style={{ margin: 0 }}>إدارة المقالات</h1>
        <Link href="/admin/posts/new" className="btn btn-primary">
          + مقال جديد
        </Link>
      </div>

      <div className="card table-wrap">
        {posts.length === 0 ? (
          <p className="empty">لا توجد مقالات بعد.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>العنوان</th>
                <th>الرابط</th>
                <th>التصنيف</th>
                <th>الحالة</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td>{post.title}</td>
                  <td>{post.slug}</td>
                  <td>{post.category.name}</td>
                  <td>
                    <span className={`badge ${post.published ? "badge-ok" : "badge-no"}`}>
                      {post.published ? "منشور" : "مسودة"}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link href={`/admin/posts/${post.id}/edit`} className="btn btn-muted">
                        تعديل
                      </Link>
                      <form action={deletePost}>
                        <input type="hidden" name="id" value={post.id} />
                        <button className="btn btn-danger" type="submit">
                          حذف
                        </button>
                      </form>
                    </div>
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
