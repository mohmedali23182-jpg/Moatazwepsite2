"use client";

import { useFormState, useFormStatus } from "react-dom";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit">{pending ? "جارٍ التحقق..." : "تسجيل الدخول"}</button>;
}

export default function LoginPage() {
  const [state, formAction] = useFormState(loginAction, initialState);

  return (
    <main className="auth-shell">
      <section className="card">
        <h1>تسجيل دخول الإدارة</h1>
        <p>أدخل بيانات المدير للوصول إلى لوحة التحكم.</p>
        {state.error ? <div className="error">{state.error}</div> : null}
        <form action={formAction}>
          <label htmlFor="username">
            اسم المستخدم
            <input id="username" name="username" autoComplete="username" />
          </label>
          <label htmlFor="password">
            كلمة المرور
            <input id="password" name="password" type="password" autoComplete="current-password" />
          </label>
          <SubmitButton />
        </form>
      </section>
    </main>
  );
}
