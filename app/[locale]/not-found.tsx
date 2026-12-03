import Link from 'next/link';
import { RosetteArt } from '@/components/art/Art';

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', display: 'block' }}>
        <div style={{ width: 160, margin: '0 auto 24px' }}>
          <RosetteArt size={160} />
        </div>
        <h1>404</h1>
        <p className="lead" style={{ margin: '0 auto 28px' }}>Sayfa bulunamadı · Page not found · الصفحة غير موجودة</p>
        <Link href="/tr/" className="btn btn--gold">Ana sayfa</Link>
      </div>
    </section>
  );
}
