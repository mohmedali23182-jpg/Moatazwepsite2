"use server";

import { redirect } from "next/navigation";
import { createSession, hashPassword, requireAdminSession, verifyPassword } from "@/lib/auth";
import { getAdminByUsername, updateAdmin } from "@/lib/admin-store";

export type ChangePasswordState = {
  error?: string;
};

export async function changePasswordAction(
  _: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const session = await requireAdminSession();

  const currentPassword = formData.get("currentPassword")?.toString() ?? "";
  const newPassword = formData.get("newPassword")?.toString() ?? "";
  const confirmPassword = formData.get("confirmPassword")?.toString() ?? "";

  if (!currentPassword || !newPassword || !confirmPassword) {
    return { error: "يرجى تعبئة جميع الحقول المطلوبة." };
  }

  if (newPassword.length < 8) {
    return { error: "كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل." };
  }

  if (newPassword !== confirmPassword) {
    return { error: "تأكيد كلمة المرور غير مطابق." };
  }

  const admin = await getAdminByUsername(session.username);
  if (!admin) {
    return { error: "تعذر العثور على المستخدم الحالي." };
  }

  const currentOk = await verifyPassword(currentPassword, admin.passwordHash);
  if (!currentOk) {
    return { error: "كلمة المرور الحالية غير صحيحة." };
  }

  const nextPasswordHash = await hashPassword(newPassword);
  await updateAdmin({
    ...admin,
    passwordHash: nextPasswordHash,
    mustChangePwd: false,
  });

  await createSession({ username: admin.username, mustChangePwd: false });

  redirect("/admin");
}
