import { promises as fs } from "fs";
import path from "path";

export type AdminRecord = {
  username: string;
  passwordHash: string;
  mustChangePwd: boolean;
};

const adminFilePath = path.join(process.cwd(), "data", "admin.json");

async function readAdmin(): Promise<AdminRecord> {
  const raw = await fs.readFile(adminFilePath, "utf8");
  return JSON.parse(raw) as AdminRecord;
}

export async function getAdminByUsername(username: string): Promise<AdminRecord | null> {
  const admin = await readAdmin();
  if (admin.username !== username) {
    return null;
  }
  return admin;
}

export async function updateAdmin(nextAdmin: AdminRecord): Promise<void> {
  await fs.writeFile(adminFilePath, `${JSON.stringify(nextAdmin, null, 2)}\n`, "utf8");
}
