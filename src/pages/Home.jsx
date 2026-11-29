import { Link } from "react-router-dom";
import PostCard from "../components/PostCard.jsx";
import { posts, categories } from "../api.js";

export default function Home() {
  const featured = posts.filter((p) => p.featured).slice(0, 3);
  const authors = new Set(posts.map((p) => p.author.name)).size;
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="pill">● مرحباً بك في عدسة</span>
          <h1>اكتشف <span className="accent">فن</span><br />التصوير الفوتوغرافي</h1>
          <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
          <div className="hero-btns">
            <Link to="/blog" className="btn btn-primary">استكشف المقالات ←</Link>
            <Link to="/about" className="btn btn-ghost">اعرف المزيد</Link>
          </div>
          <div className="stats">
            <div><b>{posts.length}</b><span>مقالة</span></div>
            <div><b>+10ألف</b><span>قارئ</span></div>
            <div><b>{categories.length}</b><span>تصنيفات</span></div>
            <div><b>{authors}</b><span>كاتب</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="pill">● مميز</span>
          <h2 className="section-title">مقالات <span className="accent">مختارة</span></h2>
          <div className="grid">
            {featured.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
          <div className="center"><Link to="/blog" className="btn btn-ghost">عرض كل المقالات</Link></div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2 className="section-title">تصفح حسب <span className="accent">التصنيف</span></h2>
          <div className="cats">
            {categories.map((c) => (
              <Link key={c.name} to={`/blog?category=${encodeURIComponent(c.name)}`} className="cat">
                <strong>{c.name}</strong>
                <span>{c.count} مقالة</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
