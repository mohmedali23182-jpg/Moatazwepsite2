import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container not-found">
        <h1>الصفحة غير موجودة</h1>
        <p>عذرًا، لم نتمكن من العثور على الصفحة المطلوبة.</p>
        <Link href="/">العودة إلى الرئيسية</Link>
      </div>
    </section>
  );
}
