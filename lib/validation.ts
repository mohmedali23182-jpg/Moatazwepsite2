export type PostInput = {
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  published: boolean;
};

export function validatePostInput(input: PostInput): string[] {
  const errors: string[] = [];

  if (input.title.trim().length < 3) {
    errors.push("عنوان المقال يجب أن يكون 3 أحرف على الأقل.");
  }

  if (input.excerpt.trim().length < 10) {
    errors.push("وصف المقال يجب أن يكون 10 أحرف على الأقل.");
  }

  if (input.content.trim().length < 30) {
    errors.push("محتوى المقال يجب أن يكون 30 حرفًا على الأقل.");
  }

  if (!input.categoryId.trim()) {
    errors.push("التصنيف مطلوب.");
  }

  if (input.coverImage.trim() && !/^https?:\/\//.test(input.coverImage)) {
    errors.push("رابط صورة الغلاف يجب أن يبدأ بـ http أو https.");
  }

  return errors;
}

export function validateCategoryName(name: string): string[] {
  const errors: string[] = [];

  if (name.trim().length < 2) {
    errors.push("اسم التصنيف يجب أن يكون حرفين على الأقل.");
  }

  return errors;
}
