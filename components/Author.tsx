const logos = [
  { src: "/logos/01.png", alt: "سوالف بزنس" },
  { src: "/logos/02.png", alt: "العربية" },
  { src: "/logos/03.png", alt: "Harvard Business Review" },
  { src: "/logos/04.png", alt: "The Stage" },
  { src: "/logos/05.png", alt: "صفر لواحد" },
  { src: "/logos/06.png", alt: "مختلف" },
  { src: "/logos/07.png", alt: "ثمانية" },
  { src: "/logos/08.png", alt: "webook.com" },
  { src: "/logos/09.png", alt: "Saudi Tourism Authority" },
  { src: "/logos/10.png", alt: "السعودية" },
  { src: "/logos/11.png", alt: "nusuk" },
  { src: "/logos/12.png", alt: "Sports For All" },
];

export default function Author() {
  return (
    <section className="section" id="author">
      <div className="author">
        <aside className="author-side">
          <h2 className="name">يمـان العُرضي</h2>
          <div className="author-portrait">
            <div className="frame">
              <img src="/yaman-portrait.png" alt="يمان العُرضي" />
            </div>
            <div className="name-tag">يمان العُرضي</div>
          </div>
        </aside>

        <div className="author-body">
          <p>
            <b>رائد أعمال قاد المنتجات</b> في عدة شركات رائدة وصلت إيراداتها
            الإجمالية إلى أكثر من ملياري ريال، وخدمت أكثر من تسعة ملايين
            مستخدم.
          </p>
          <p>
            شارك يمان في تأسيس عدة مشاريع ناشئة، وروى تجاربه في منصات إعلامية
            مثل قناة العربية وإذاعة ثمانية. وفي ظهوره مع «سوالف بزنس» على
            مسرح «بيبان» في 2024، تحدّث عن أن أحد أهم أسباب فشل مشاريعه هو
            التأخر في إيقاف الأفكار غير القابلة للحياة.
          </p>
          <p>
            ذلك اللقاء كان الشرارة الأولى لهذا الكتاب الذي ينقل فيه تجارب
            وطُرقًا عملية في التحقق المبكر للمشاريع الناشئة.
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
              <img src={logo.src} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
