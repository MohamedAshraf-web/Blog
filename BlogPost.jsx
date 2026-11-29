import { Link, useParams } from "react-router-dom";
import PostCard from "../components/PostCard.jsx";
import NotFound from "./NotFound.jsx";
import { getPostBySlug, posts, formatDate } from "../api.js";

function parse(content) {
  const blocks = [];
  content.split(/\n\n+/).forEach((b) => {
    if (b.startsWith("## ")) blocks.push({ type: "h", text: b.slice(3).trim() });
    else blocks.push({ type: "p", text: b.trim() });
  });
  return blocks;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  if (!post) return <NotFound />;

  const blocks = parse(post.content);
  const headings = blocks.filter((b) => b.type === "h");
  const related = posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3);

  return (
    <>
      <section className="post-hero" style={{ backgroundImage: `url(${post.image.replace("w=800&h=400", "w=1600&h=900")})` }}>
        <div className="post-hero-shade">
          <div className="container">
            <div className="crumbs">
              <Link to="/">الرئيسية</Link> › <Link to="/blog">المدونة</Link> › <span>{post.category}</span>
            </div>
            <span className="badge big">{post.category}</span>
            <div className="meta light"><span>▣ {formatDate(post.date)}</span><span>◷ {post.readTime}</span></div>
            <h1>{post.title}</h1>
            <div className="author box">
              <img src={post.author.avatar} alt={post.author.name} />
              <span><strong>{post.author.name}</strong><small>{post.author.role}</small></span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container post-layout">
          <article className="post-content">
            <blockquote>{post.excerpt}</blockquote>
            {blocks.map((b, i) =>
              b.type === "h" ? (
                <h2 key={i} id={`h-${headings.indexOf(b)}`}><span className="h-ic">◉</span>{b.text}</h2>
              ) : (
                <p key={i}>{b.text}</p>
              )
            )}
            <div className="tags">
              {post.tags.map((t) => <span key={t} className="tag">#{t}</span>)}
            </div>
            <Link to="/blog" className="btn btn-ghost">→ العودة إلى المدونة</Link>
          </article>

          <aside className="post-side">
            <div className="panel">
              <h4>محتويات المقال</h4>
              <ol>
                {headings.map((h, i) => (
                  <li key={i}><a href={`#h-${i}`} onClick={(e) => { e.preventDefault(); document.getElementById(`h-${i}`)?.scrollIntoView({ behavior: "smooth" }); }}>{h.text}</a></li>
                ))}
              </ol>
            </div>
            <div className="panel two">
              <div><small>تاريخ النشر</small><b>{formatDate(post.date)}</b></div>
              <div><small>وقت القراءة</small><b>{post.readTime}</b></div>
            </div>
            <div className="panel cta">
              <h4>لا تفوّت جديدنا</h4>
              <p>اشترك للحصول على أحدث المقالات</p>
              <Link to="/blog" className="btn btn-primary">تصفح المزيد</Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section alt">
          <div className="container">
            <h2 className="section-title">مقالات <span className="accent">ذات صلة</span></h2>
            <div className="grid">{related.map((p) => <PostCard key={p.id} post={p} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
