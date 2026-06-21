export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="brand">
          <img
            src="/logo-wordmark.svg"
            alt="الريال الأول"
            style={{ height: "22px", width: "auto", display: "block", filter: "brightness(0) invert(1)" }}
          />
        </div>
        <div className="links">
          <a href="#book">الكتاب</a>
          <a href="#training">التدريب</a>
          <a href="#community">المجتمع</a>
          <a href="#contact">تواصل</a>
        </div>
        <div>© 2026 يمان العُرضي · جميع الحقوق محفوظة</div>
      </div>
    </footer>
  );
}
