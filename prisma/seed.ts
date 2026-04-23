import "dotenv/config";

import { prisma } from "../src/lib/prisma";
import { ensureBootstrapAdmin } from "../src/lib/bootstrap-admin";

async function main(): Promise<void> {
  console.log("Starting seed process...");

  const admin = await ensureBootstrapAdmin();

  console.log(`Bootstrap admin is ready: ${admin.email} (${admin.role})`);
  if (admin.mustChangePwd) {
    console.log("Bootstrap admin must change password on first login.");
  }

  console.log("Seed process completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed process failed.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log("Prisma disconnected.");
  });
