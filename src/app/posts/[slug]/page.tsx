import { notFound } from "next/navigation";
import { getPostBySlug } from "../../../lib/queries";

type PostPageProps = {
  params: { slug: string };
};

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post || !post.published) {
    notFound();
  }

  return (
    <article className="section">
      <div className="container post-page">
        <header>
          <p className="post-category-label">{post.category.name}</p>
          <h1>{post.title}</h1>
          <p className="post-excerpt">{post.excerpt}</p>
          <p className="post-date">
            {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("ar-EG") : ""}
          </p>
        </header>

        {post.coverImage ? <img src={post.coverImage} alt={post.title} className="post-page-cover" /> : null}

        <div className="post-body">{post.content}</div>
      </div>
    </article>
  );
}
