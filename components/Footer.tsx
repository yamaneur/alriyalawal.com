import SectionLinks from "./SectionLinks";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="brand">
          <img src="/logo-wordmark.svg" alt="الريال الأول" />
        </div>
        <nav className="links" aria-label="أقسام الموقع">
          <SectionLinks />
        </nav>
        <div className="copyright">© 2026 يمان العُرضي · جميع الحقوق محفوظة</div>
      </div>
    </footer>
  );
}
