import { Hero } from "../../components/Hero";

export default function AboutPage() {
  return (
    <>
      <Hero title="من نحن" description="تعرف على رسالة الموقع ورؤيته." />
      <section className="section">
        <div className="container prose">
          <p>
            هذا الموقع منصة عربية تهدف إلى تقديم محتوى معرفي رصين يجمع بين الثقافة والتقنية والقصص الإنسانية.
          </p>
          <p>
            نؤمن بأن اللغة العربية قادرة على احتضان محتوى عصري عميق، لذلك نعمل على نشر مقالات مفيدة وسهلة القراءة.
          </p>
        </div>
      </section>
    </>
  );
}
