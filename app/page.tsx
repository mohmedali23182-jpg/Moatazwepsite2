import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container" style={{ paddingBlock: "4rem" }}>
      <div className="card" style={{ padding: "2rem", textAlign: "center" }}>
        <h1>مرحبًا بك</h1>
        <p>تم تجهيز مرحلة الإدارة. انتقل إلى لوحة التحكم للمتابعة.</p>
        <Link className="btn btn-primary" href="/admin" style={{ display: "inline-flex", marginTop: "1rem" }}>
          فتح لوحة التحكم
        </Link>
      </div>
    </main>
  );
}
