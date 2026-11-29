import { siteInfo } from "../api.js";

function Page({ title, children }) {
  return (
    <>
      <section className="page-hero small"><div className="container"><h1>{title}</h1></div></section>
      <section className="section"><div className="container narrow prose">{children}</div></section>
    </>
  );
}

export const About = () => (
  <Page title="من نحن">
    <p>{siteInfo.description}</p>
    <h2>رسالتنا</h2>
    <p>نؤمن أن التصوير الفوتوغرافي لغة عالمية، ونسعى لتبسيط تعلّمه عبر مقالات عملية يكتبها مصورون محترفون.</p>
    <h2>تواصل معنا</h2>
    <p>راسلنا على: <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></p>
  </Page>
);

export const Terms = () => (
  <Page title="شروط الاستخدام">
    <h2>القبول</h2>
    <p>باستخدامك لهذا الموقع فإنك توافق على هذه الشروط.</p>
    <h2>المحتوى</h2>
    <p>جميع المقالات والصور مخصصة للقراءة والتعلم الشخصي، ولا يجوز إعادة نشرها دون إذن.</p>
    <h2>التعديلات</h2>
    <p>قد نقوم بتحديث هذه الشروط من وقت لآخر، واستمرارك في استخدام الموقع يعني موافقتك على التحديثات.</p>
  </Page>
);

export const Privacy = () => (
  <Page title="سياسة الخصوصية">
    <h2>البيانات التي نجمعها</h2>
    <p>هذا الموقع لا يطلب منك إنشاء حساب ولا يجمع بيانات شخصية.</p>
    <h2>ملفات تعريف الارتباط</h2>
    <p>لا نستخدم ملفات تعريف ارتباط للتتبع.</p>
    <h2>التواصل</h2>
    <p>لأي استفسار عن الخصوصية راسلنا على <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>.</p>
  </Page>
);
