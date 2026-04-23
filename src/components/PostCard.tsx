import Link from "next/link";

type PostCardProps = {
  post: {
    title: string;
    slug: string;
    excerpt: string;
    coverImage: string | null;
    publishedAt: Date | null;
    category?: {
      name: string;
      slug: string;
    };
  };
};

export function PostCard({ post }: PostCardProps) {
  const postDate = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("ar-EG") : "غير منشور";

  return (
    <article className="post-card">
      {post.coverImage ? <img src={post.coverImage} alt={post.title} className="post-cover" /> : null}
      <div className="post-content">
        {post.category ? (
          <Link href={`/categories/${post.category.slug}`} className="post-category">
            {post.category.name}
          </Link>
        ) : null}
        <h3>
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <div className="post-meta">
          <span>{postDate}</span>
          <Link href={`/posts/${post.slug}`}>اقرأ المزيد</Link>
        </div>
      </div>
    </article>
  );
}
