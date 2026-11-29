import { useSearchParams } from "react-router-dom";
import PostCard from "../components/PostCard.jsx";
import { posts, categories, PAGE_SIZE } from "../api.js";

const ALL = "الكل";

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const category = params.get("category") || ALL;
  const view = params.get("view") === "list" ? "list" : "grid";
  const pageParam = parseInt(params.get("page"), 10);

  const update = (changes, resetPage = true) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (resetPage) next.delete("page");
    setParams(next);
  };

  const term = q.trim().toLowerCase();
  const filtered = posts.filter((p) => {
    if (category !== ALL && p.category !== category) return false;
    if (!term) return true;
    return [p.title, p.excerpt, p.category, p.author.name, ...(p.tags || [])]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(pageParam || 1, 1), totalPages);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const goPage = (n) => {
    update({ page: n > 1 ? String(n) : "" }, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">▤ مدونتنا</span>
          <h1>استكشف <span className="accent">مقالاتنا</span></h1>
          <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>
      </section>

      <section className="toolbar">
        <div className="container toolbar-in">
          <label className="cat-select">
            <span>التصنيف</span>
            <select
              aria-label="التصنيف"
              value={category}
              onChange={(e) => update({ category: e.target.value === ALL ? "" : e.target.value })}
            >
              <option value={ALL}>جميع التصنيفات</option>
              {categories.map((c) => (
                <option key={c.name} value={c.name}>{c.name} ({c.count})</option>
              ))}
            </select>
          </label>
          <label className="search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="ابحث في المقالات..."
              value={q}
              onChange={(e) => update({ q: e.target.value })}
            />
          </label>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="results-bar">
            <p>عرض <b>{filtered.length}</b> مقالات</p>
            <div className="view-toggle">
              <button
                aria-label="عرض شبكي"
                title="Grid"
                className={view === "grid" ? "active" : ""}
                onClick={() => update({ view: "" }, false)}
              >▦</button>
              <button
                aria-label="عرض قائمة"
                title="List"
                className={view === "list" ? "active" : ""}
                onClick={() => update({ view: "list" }, false)}
              >☰</button>
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="empty">
              <h3>لا توجد نتائج</h3>
              <p>جرّب كلمات بحث مختلفة أو تصنيفاً آخر.</p>
              <button className="btn btn-primary" onClick={() => setParams({})}>إعادة ضبط</button>
            </div>
          ) : (
            <div className={view === "grid" ? "grid" : "list"} data-testid="posts">
              {visible.map((p) => <PostCard key={p.id} post={p} view={view} />)}
            </div>
          )}

          {filtered.length > PAGE_SIZE && (
            <nav className="pagination" aria-label="الصفحات">
              <button className="pg" disabled={page === 1} onClick={() => goPage(page - 1)} aria-label="السابق">›</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} className={`pg ${n === page ? "active" : ""}`} aria-current={n === page ? "page" : undefined} onClick={() => goPage(n)}>
                  {n}
                </button>
              ))}
              <button className="pg" disabled={page === totalPages} onClick={() => goPage(page + 1)} aria-label="التالي">‹</button>
            </nav>
          )}
          {filtered.length > PAGE_SIZE && <p className="page-note">صفحة {page} من {totalPages}</p>}
        </div>
      </section>
    </>
  );
}
