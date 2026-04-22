"use server";

import { redirect } from "next/navigation";
import { createSession, verifyPassword } from "@/lib/auth";
import { getAdminByUsername } from "@/lib/admin-store";

export type LoginState = {
  error?: string;
};

export async function loginAction(_: LoginState, formData: FormData): Promise<LoginState> {
  const username = formData.get("username")?.toString().trim() ?? "";
  const password = formData.get("password")?.toString() ?? "";

  if (!username || !password) {
    return { error: "يرجى إدخال اسم المستخدم وكلمة المرور." };
  }

  const admin = await getAdminByUsername(username);
  if (!admin) {
    return { error: "بيانات الدخول غير صحيحة." };
  }

  const valid = await verifyPassword(password, admin.passwordHash);
  if (!valid) {
    return { error: "بيانات الدخول غير صحيحة." };
  }

  await createSession({
    username: admin.username,
    mustChangePwd: admin.mustChangePwd,
  });

  if (admin.mustChangePwd) {
    redirect("/admin/change-password");
  }

  redirect("/admin");
}
