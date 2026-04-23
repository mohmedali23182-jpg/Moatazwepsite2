import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {
      name: "Admin",
      role: "ADMIN",
    },
    create: {
      email: "admin@example.com",
      passwordHash: "change-me",
      name: "Admin",
      role: "ADMIN",
    },
  });

  const categories = [
    { name: "مقالات", slug: "articles", description: "مقالات متنوعة في المعرفة والحياة." },
    { name: "اقتباسات", slug: "quotes", description: "اقتباسات ملهمة من الأدب والفكر." },
    { name: "قصص", slug: "stories", description: "قصص إنسانية وأدبية قصيرة." },
    { name: "ثقافة", slug: "culture", description: "موضوعات ثقافية وفنية عربية وعالمية." },
    { name: "تقنية", slug: "technology", description: "مستجدات التقنية والمنتجات الرقمية." },
    { name: "صيدلة وطب", slug: "pharmacy-medicine", description: "محتوى مبسط في الطب والصيدلة." },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
      },
      create: category,
    });
  }

  const settings = [
    { key: "site_name", value: "موقع مواطع" },
    { key: "site_description", value: "منصة عربية للمقالات والمعرفة والثقافة." },
  ];

  for (const setting of settings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
