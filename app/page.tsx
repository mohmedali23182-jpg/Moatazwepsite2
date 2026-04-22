import Link from "next/link";

export default function HomePage() {
  return (
    <main className="auth-shell">
      <section className="card">
        <h1>مرحبًا بك</h1>
        <p>توجه إلى تسجيل الدخول للوصول إلى لوحة الإدارة.</p>
        <Link href="/login">الذهاب إلى صفحة تسجيل الدخول</Link>
      </section>
    </main>
  );
}
