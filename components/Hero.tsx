import BookLink from "./BookLink";

export default function Hero() {
  return (
    <header className="hero" id="book">
      <div className="hero-inner">
        <div className="hero-cover">
          <div className="stage">
            <div className="book">
              <img src="/book-cover-v2.png" alt="غلاف كتاب الريال الأول" />
            </div>
          </div>
        </div>

        <div className="hero-copy">
          <h1>
            تجارب ريادية
            <br />
            من <span className="accent">السوق المحلي</span>
          </h1>
          <p className="hero-sub">
            3 خطوات عملية لاختبار فكرتك قبل أن تستهلك وقتك ومالك وجهدك، من
            رائد أعمال قاد منتجات وصلت إيراداتها إلى أكثر من ملياري ريال.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="num">10 سنوات</div>
              <div className="lbl">في ريادة الأعمال</div>
            </div>
            <div className="stat">
              <div className="num">+9 ملايين</div>
              <div className="lbl">مستخدم خُدِم</div>
            </div>
            <div className="stat">
              <div className="num">+2 مليار</div>
              <div className="lbl">ريال إيرادات أُدِيرت</div>
            </div>
          </div>
          <div className="hero-ctas">
            <BookLink className="btn btn-primary" />
          </div>
        </div>
      </div>
    </header>
  );
}
