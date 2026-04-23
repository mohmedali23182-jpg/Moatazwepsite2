import { PostCard } from "../../components/PostCard";
import { SectionHeader } from "../../components/SectionHeader";
import { getLatestPosts } from "../../lib/queries";

export default async function ArticlesPage() {
  const posts = await getLatestPosts(30);

  return (
    <section className="section">
      <div className="container">
        <SectionHeader title="المقالات" description="جميع المقالات المنشورة مرتبة من الأحدث إلى الأقدم." />
        <div className="grid grid-posts">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
