import CommunityModal from "./CommunityModal";

export default function Community() {
  return (
    <section className="community-wrap" id="community">
      <div className="community-card">
        <div className="community-grid">
          <div>
            <span className="soon-badge">
              <svg className="spark" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
              </svg>
              قريبــًا
            </span>
            <h2>مجتمع «أكسيليريت»</h2>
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
