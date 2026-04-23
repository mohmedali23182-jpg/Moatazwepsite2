import { Hero } from "../../components/Hero";

export default function ContactPage() {
  return (
    <>
      <Hero title="تواصل معنا" description="يسعدنا استقبال رسائلك واقتراحاتك." />
      <section className="section">
        <div className="container contact-ui">
          <div>
            <h2>معلومات التواصل</h2>
            <p>البريد الإلكتروني: hello@example.com</p>
            <p>الهاتف: +20 100 000 0000</p>
            <p>العنوان: القاهرة، مصر</p>
          </div>
          <form className="contact-form" aria-label="نموذج التواصل">
            <label htmlFor="name">الاسم</label>
            <input id="name" name="name" type="text" />

            <label htmlFor="email">البريد الإلكتروني</label>
            <input id="email" name="email" type="email" />

            <label htmlFor="message">الرسالة</label>
            <textarea id="message" name="message" rows={6} />

            <button type="button">إرسال</button>
          </form>
        </div>
      </section>
    </>
  );
}
