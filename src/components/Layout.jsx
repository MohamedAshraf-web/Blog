import { NavLink, Link, Outlet, useNavigate } from "react-router-dom";
import { siteInfo } from "../api.js";

export default function Layout() {
  const navigate = useNavigate();
  return (
    <div className="app">
      <header className="header">
        <div className="container header-in">
          <Link to="/" className="brand">
            <span className="brand-logo">◎</span>
            <span>
              <strong>{siteInfo.name}</strong>
              <small>{siteInfo.tagline}</small>
            </span>
          </Link>
          <nav className="nav">
            <NavLink to="/" end>الرئيسية</NavLink>
            <NavLink to="/blog">المدونة</NavLink>
            <NavLink to="/about">من نحن</NavLink>
          </nav>
          <div className="header-actions">
            <button className="icon-btn" aria-label="بحث" onClick={() => navigate("/blog")}>⌕</button>
            <Link to="/blog" className="btn btn-primary">ابدأ القراءة</Link>
          </div>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="container footer-in">
          <div>
            <strong className="footer-brand">{siteInfo.name}</strong>
            <p>{siteInfo.description}</p>
          </div>
          <div className="footer-links">
            <Link to="/blog">المدونة</Link>
            <Link to="/about">من نحن</Link>
            <Link to="/terms">شروط الاستخدام</Link>
            <Link to="/privacy">سياسة الخصوصية</Link>
          </div>
          <div className="footer-links">
            <a href={siteInfo.social.twitter} target="_blank" rel="noreferrer">تويتر</a>
            <a href={siteInfo.social.github} target="_blank" rel="noreferrer">جيت هب</a>
            <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer">لينكد إن</a>
            <a href={siteInfo.social.youtube} target="_blank" rel="noreferrer">يوتيوب</a>
          </div>
        </div>
        <div className="container copy">© {new Date().getFullYear()} {siteInfo.name}. جميع الحقوق محفوظة.</div>
      </footer>
    </div>
  );
}
