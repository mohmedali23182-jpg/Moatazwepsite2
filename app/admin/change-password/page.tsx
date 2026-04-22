"use client";

import { useFormState, useFormStatus } from "react-dom";
import { changePasswordAction, type ChangePasswordState } from "./actions";

const initialState: ChangePasswordState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit">{pending ? "جارٍ الحفظ..." : "تحديث كلمة المرور"}</button>;
}

export default function ChangePasswordPage() {
  const [state, formAction] = useFormState(changePasswordAction, initialState);

  return (
    <section className="card" style={{ width: "100%", maxWidth: 520 }}>
      <h1>تغيير كلمة المرور</h1>
      <p>يجب تغيير كلمة المرور الافتراضية قبل استخدام لوحة الإدارة.</p>
      {state.error ? <div className="error">{state.error}</div> : null}
      <form action={formAction}>
        <label htmlFor="currentPassword">
          كلمة المرور الحالية
          <input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" />
        </label>
        <label htmlFor="newPassword">
          كلمة المرور الجديدة
          <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" />
        </label>
        <label htmlFor="confirmPassword">
          تأكيد كلمة المرور الجديدة
          <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" />
        </label>
        <SubmitButton />
      </form>
    </section>
  );
}
