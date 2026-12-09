import { BRAND_CONFIG } from '../config/brand';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', alignItems: 'flex-start' }}>
          <div className="logo-pill">
            <img
              src="/assets/logo.png"
              alt="شعار Riftless"
              width={1024}
              height={341}
              loading="lazy"
            />
          </div>
          <p style={{ margin: 0, color: 'var(--color-silver)', maxWidth: '52ch', fontSize: 'var(--text-sm)' }}>
            {BRAND_CONFIG.companyNameEn} | {BRAND_CONFIG.companyNameAr} — أنظمة أوتوميشن وذكاء اصطناعي للشركات في {BRAND_CONFIG.serviceRegion}.
            <br />
            {BRAND_CONFIG.tagline}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.25rem',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          <a className="navbar-link" href="#before-after">قبل وبعد</a>
          <a className="navbar-link" href="#services">الخدمات</a>
          <a className="navbar-link" href="#projects">مشاريع حقيقية</a>
          <a className="navbar-link" href="#reel">فيديو الريل</a>
          <a className="navbar-link" href="#contact">تواصل معنا</a>
          <span className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-silver)' }}>
            © 2026 RIFTLESS_AI
          </span>
        </div>
      </div>
    </footer>
  );
}
