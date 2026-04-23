import { Role } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";

type BootstrapAdminResult = {
  id: string;
  email: string;
  name: string;
  role: Role;
  mustChangePwd: boolean;
  createdAt: Date;
};

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export async function ensureBootstrapAdmin(): Promise<BootstrapAdminResult> {
  const existingAdmin = await prisma.user.findFirst({
    where: { role: Role.ADMIN },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      mustChangePwd: true,
      createdAt: true
    }
  });

  if (existingAdmin) {
    return existingAdmin;
  }

  const email = getRequiredEnv("BOOTSTRAP_ADMIN_EMAIL").toLowerCase();
  const name = getRequiredEnv("BOOTSTRAP_ADMIN_NAME");
  const password = getRequiredEnv("BOOTSTRAP_ADMIN_PASSWORD");
  const passwordHash = await hashPassword(password);

  const createdAdmin = await prisma.user.create({
    data: {
      email,
      name,
      passwordHash,
      role: Role.ADMIN,
      mustChangePwd: true
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      mustChangePwd: true,
      createdAt: true
    }
  });

  return createdAdmin;
}
