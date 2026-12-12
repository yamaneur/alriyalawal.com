import CommunityModal from "./CommunityModal";

export default function Community() {
  return (
    <section id="community">
      <div className="feature-panel">
        <div className="community-grid">
          <div>
            <span className="feature-badge">قريبــًا</span>
            <h2>مجتمع «الريال الأول»</h2>
            <p>
              عندك منتج أولي؟ تواصل مع خبراء حقيقيين في قطاعك يساعدونك في
              النمو والشراكات والتسويق — مجتمع مغلق لرواد الأعمال الذين
              تجاوزوا مرحلة الفكرة.
            </p>
            <div className="community-features">
              <div className="feat">
                <span className="k">جلسات</span>
                <span className="v">شهرية مع خبراء</span>
              </div>
              <div className="feat">
                <span className="k">شبكة</span>
                <span className="v">رواد أعمال نشطين</span>
              </div>
              <div className="feat">
                <span className="k">عضوية</span>
                <span className="v">بدعوة فقط</span>
              </div>
            </div>
          </div>
          <div>
            <CommunityModal />
          </div>
        </div>
      </div>
    </section>
  );
}
