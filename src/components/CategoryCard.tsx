import Link from "next/link";

type CategoryCardProps = {
  category: {
    name: string;
    slug: string;
    description: string | null;
  };
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="category-card">
      <h3>{category.name}</h3>
      <p>{category.description ?? "اكتشف محتوى متخصصًا في هذا القسم."}</p>
      <Link href={`/categories/${category.slug}`}>تصفح القسم</Link>
    </article>
  );
}
