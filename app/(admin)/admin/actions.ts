"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { validateCategoryName, validatePostInput } from "@/lib/validation";

function getString(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export async function createPost(formData: FormData): Promise<void> {
  const title = getString(formData, "title");
  const excerpt = getString(formData, "excerpt");
  const content = getString(formData, "content");
  const coverImage = getString(formData, "coverImage");
  const categoryId = getString(formData, "categoryId");
  const published = formData.get("published") === "on";

  const errors = validatePostInput({ title, excerpt, content, coverImage, categoryId, published });
  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  const baseSlug = slugify(title);
  if (!baseSlug) {
    throw new Error("تعذر إنشاء رابط المقال، الرجاء تعديل العنوان.");
  }

  const existing = await prisma.post.count({
    where: {
      slug: {
        startsWith: baseSlug
      }
    }
  });

  const slug = existing > 0 ? `${baseSlug}-${existing + 1}` : baseSlug;

  await prisma.post.create({
    data: {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      categoryId,
      published
    }
  });

  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function updatePost(postId: string, formData: FormData): Promise<void> {
  const title = getString(formData, "title");
  const excerpt = getString(formData, "excerpt");
  const content = getString(formData, "content");
  const coverImage = getString(formData, "coverImage");
  const categoryId = getString(formData, "categoryId");
  const published = formData.get("published") === "on";

  const errors = validatePostInput({ title, excerpt, content, coverImage, categoryId, published });
  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  const baseSlug = slugify(title);
  if (!baseSlug) {
    throw new Error("تعذر إنشاء رابط المقال، الرجاء تعديل العنوان.");
  }

  const existing = await prisma.post.findMany({
    where: {
      slug: {
        startsWith: baseSlug
      },
      NOT: { id: postId }
    },
    select: { slug: true }
  });

  const slug = existing.length > 0 ? `${baseSlug}-${existing.length + 1}` : baseSlug;

  await prisma.post.update({
    where: { id: postId },
    data: {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      categoryId,
      published
    }
  });

  revalidatePath("/admin");
  revalidatePath("/admin/posts");
  revalidatePath(`/admin/posts/${postId}/edit`);
  redirect("/admin/posts");
}

export async function deletePost(formData: FormData): Promise<void> {
  const id = getString(formData, "id");

  if (!id) {
    throw new Error("معرف المقال غير موجود.");
  }

  await prisma.post.delete({
    where: { id }
  });

  revalidatePath("/admin");
  revalidatePath("/admin/posts");
}

export async function createCategory(formData: FormData): Promise<void> {
  const name = getString(formData, "name");
  const errors = validateCategoryName(name);

  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  const baseSlug = slugify(name);
  if (!baseSlug) {
    throw new Error("تعذر إنشاء رابط التصنيف.");
  }

  const existing = await prisma.category.count({
    where: {
      slug: {
        startsWith: baseSlug
      }
    }
  });

  const slug = existing > 0 ? `${baseSlug}-${existing + 1}` : baseSlug;

  await prisma.category.create({
    data: {
      name,
      slug
    }
  });

  revalidatePath("/admin");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/posts/new");
}

export async function deleteCategory(formData: FormData): Promise<void> {
  const id = getString(formData, "id");

  if (!id) {
    throw new Error("معرف التصنيف غير موجود.");
  }

  const postsCount = await prisma.post.count({
    where: { categoryId: id }
  });

  if (postsCount > 0) {
    throw new Error("لا يمكن حذف التصنيف لأنه مرتبط بمقالات.");
  }

  await prisma.category.delete({
    where: { id }
  });

  revalidatePath("/admin");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/posts/new");
}
