const logos = [
  { src: "/logos/01.png", alt: "سوالف بزنس" },
  { src: "/logos/02.png", alt: "العربية" },
  { src: "/logos/03.png", alt: "Harvard Business Review" },
  { src: "/logos/04.png", alt: "The Stage" },
  { src: "/logos/05.png", alt: "صفر لواحد" },
  { src: "/logos/06.png", alt: "مختلف" },
  { src: "/logos/07.png", alt: "ثمانية" },
  { src: "/logos/08.png", alt: "webook.com", inColor: true },
  { src: "/logos/09.png", alt: "Saudi Tourism Authority", inColor: true },
  { src: "/logos/10.png", alt: "السعودية", inColor: true },
  { src: "/logos/11.png", alt: "nusuk", inColor: true },
  { src: "/logos/12.png", alt: "Sports For All", inColor: true },
];

export default function Author() {
  return (
    <section className="section author-section" id="author" aria-labelledby="author-name">
      <div className="feature-panel author">
        <header className="author-heading">
          <span className="feature-badge">المؤلف</span>
          <h2 id="author-name">يمـان العُرضي</h2>
        </header>

        <div className="author-portrait">
          <img src="/yaman-portrait.png" alt="يمان العُرضي" width={1254} height={1254} />
        </div>

        <div className="author-body">
          <p>
            <b>رائد أعمال قاد المنتجات</b> في عدة شركات رائدة وصلت إيراداتها
            الإجمالية إلى أكثر من ملياري ريال، وخدمت أكثر من تسعة ملايين
            مستخدم.
          </p>
          <p>
            شارك يمان في تأسيس عدة مشاريع ناشئة، وروى تجاربه في منصات إعلامية
            مثل قناة العربية وإذاعة ثمانية. وكان لقاؤه مع «سوالف بزنس» على
            مسرح «بيبان» عام 2024 الشرارة الأولى لهذا الكتاب الذي ينقل فيه
            تجارب وطُرقًا عملية في التحقق المبكر للمشاريع الناشئة.
          </p>

          <div className="author-stats">
            <div className="s">
              <div className="n">
                +2<span className="unit">مليار ر.س</span>
              </div>
              <div className="l">إيرادات أُدِيرت</div>
            </div>
            <div className="s">
              <div className="n">
                +9<span className="unit">ملايين</span>
              </div>
              <div className="l">مستخدم خُدِم</div>
            </div>
            <div className="s">
              <div className="n">
                10<span className="unit">سنوات</span>
              </div>
              <div className="l">في القطاع</div>
            </div>
          </div>
        </div>
      </div>

      <div className="media-strip">
        <div className="media-grid">
          {logos.map((logo) => (
            <div key={logo.src} className="cell">
              <img
                src={logo.src}
                alt={logo.alt}
                className={logo.inColor ? "color-logo" : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
