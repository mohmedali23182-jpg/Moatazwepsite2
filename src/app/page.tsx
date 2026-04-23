import { CategoryCard } from "../components/CategoryCard";
import { Hero } from "../components/Hero";
import { PostCard } from "../components/PostCard";
import { SectionHeader } from "../components/SectionHeader";
import { getCategories, getHomepagePosts, getSettings } from "../lib/queries";

export default async function HomePage() {
  const [settings, categories, latestPosts] = await Promise.all([
    getSettings(),
    getCategories(),
    getHomepagePosts(),
  ]);

  return (
    <>
      <Hero
        title={settings.site_name ?? "موقع مواطع"}
        description={settings.site_description ?? "مساحة عربية للمقالات والثقافة والمعرفة."}
      />

      <section className="section">
        <div className="container">
          <SectionHeader title="الأقسام" description="تصفح الأقسام واختر المجال الذي يهمك." />
          <div className="grid grid-categories">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader title="أحدث المقالات" description="أحدث المحتويات المنشورة على الموقع." />
          <div className="grid grid-posts">
            {latestPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
