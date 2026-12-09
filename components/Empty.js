import Link from 'next/link';

export default function Empty({ title, children }) {
  return (
    <div className="wrap page">
      <div className="empty">
        <h1 className="page-title">{title}</h1>
        <p>{children}</p>
        <Link className="btn" href="/katalog">Lihat katalog</Link>
      </div>
    </div>
  );
}
