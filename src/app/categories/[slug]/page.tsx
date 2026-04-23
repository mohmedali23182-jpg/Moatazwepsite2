import { notFound } from "next/navigation";
import { PostCard } from "../../../components/PostCard";
import { SectionHeader } from "../../../components/SectionHeader";
import { prisma } from "../../../lib/prisma";
import { getPostsByCategory } from "../../../lib/queries";

type CategoryPageProps = {
  params: { slug: string };
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
  });

  if (!category) {
    notFound();
  }

  const posts = await getPostsByCategory(params.slug);

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          title={category.name}
          description={category.description ?? "محتوى هذا القسم متاح هنا."}
        />
        <div className="grid grid-posts">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
