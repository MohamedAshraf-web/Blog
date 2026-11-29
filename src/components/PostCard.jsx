import { Link } from "react-router-dom";
import { formatDate } from "../api.js";

export default function PostCard({ post, view = "grid" }) {
  return (
    <article className={`card card-${view}`}>
      <Link to={`/blog/${post.slug}`} className="card-img">
        <img src={post.image} alt={post.title} loading="lazy" />
        <span className="badge">{post.category}</span>
      </Link>
      <div className="card-body">
        <div className="meta">
          <span>◷ {post.readTime}</span>
          <span className="dot">•</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.excerpt}</p>
        <div className="card-foot">
          <div className="author">
            <img src={post.author.avatar} alt={post.author.name} />
            <span>
              <strong>{post.author.name}</strong>
              <small>{post.author.role}</small>
            </span>
          </div>
          <Link to={`/blog/${post.slug}`} className="arrow" aria-label="اقرأ المزيد">‹</Link>
        </div>
      </div>
    </article>
  );
}
