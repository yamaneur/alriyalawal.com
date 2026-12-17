import { templates } from "./worksheetList";

export default function Training() {
  return (
    <section className="section" id="training">
      <div className="container" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <div className="training-card">
          <div className="training-content">
            <div className="head">
              <h2 className="section-title">التـدريب للجهـات</h2>
            </div>
            <p className="lede">
              برنامج عملي تطبيقي بالتعاون مع جهات تمكين ريادة الأعمال، يبدأ
              من الفكرة وينتهي بالإيراد الأول.
            </p>

            <ul className="bullets">
              <li>
                <span className="check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  اختبار إيرادات المشروع خلال <b>أسبوع</b>
                </span>
              </li>
              <li>
                <span className="check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <b>{templates.length} نماذج تطبيقية</b> عملية من تكوين الفكرة إلى الإيرادات
                </span>
              </li>
              <li>
                <span className="check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <b>8 ساعات تدريبية</b> عملية «يوم كامل»
                </span>
              </li>
              <li>
                <span className="check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  جلسة استشارية لكل مشروع «<b>حال الحاجة</b>»
                </span>
              </li>
            </ul>

            <div className="partners">
              <div className="partners-label">جهات سعدت بالعمل معها</div>
              <div className="partners-row">
                <div className="partner-logo">
                  <img src="/partners/culture.png" alt="وزارة الثقافة" />
                </div>
                <div className="partner-logo">
                  <img src="/partners/energy.png" alt="وزارة الطاقة" />
                </div>
                <div className="partner-logo">
                  <img src="/partners/imam.png" alt="سحابة الإمام" />
                </div>
              </div>
            </div>

            <div className="training-cta">
              <a href="#contact" className="btn btn-primary">
                تواصل معي
              </a>
              <a
                href="#training"
                className="btn btn-ghost"
                style={{ padding: "14px 22px", fontSize: "14px" }}
              >
                حمّل البروشور
              </a>
            </div>
          </div>

          <div className="training-media">
            <div className="collage">
              <div
                className="ph big"
                style={{ backgroundImage: "url('/training-hero.png')" }}
              />
              <div
                className="ph"
                style={{ backgroundImage: "url('/training-2.jpg')" }}
              />
              <div
                className="ph"
                style={{ backgroundImage: "url('/training-3.jpg')" }}
              />
            </div>
            <div className="collage-caption">من جلسات التدريب الحديثة</div>
          </div>
        </div>
      </div>
    </section>
  );
}
