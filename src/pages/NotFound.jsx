import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <div className="big404">404</div>
        <h1>الصفحة غير موجودة</h1>
        <p>عذراً، الصفحة التي تحاول زيارتها غير موجودة أو تم نقلها.</p>
        <Link to="/" className="btn btn-primary">العودة للرئيسية</Link>
      </div>
    </section>
  );
}
