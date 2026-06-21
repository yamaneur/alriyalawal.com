import TemplatesModal from "./TemplatesModal";

const templates = [
  { num: "01", img: "/templates/template-5.png", name: "نموذج بناء الفكرة", tag: "صياغة الفكرة وعناصرها الأساسية" },
  { num: "02", img: "/templates/template-6.png", name: "نموذج العميل المثالي", tag: "تحديد شريحتك وفهم احتياجاتها" },
  { num: "03", img: "/templates/template-3.png", name: "خطة المحادثات الاستكشافية", tag: "تجهيز أسئلة مقابلات العملاء" },
  { num: "04", img: "/templates/template-4.png", name: "نموذج اختبار منتج", tag: "تصميم تجربة اختبار للإيراد" },
  { num: "05", img: "/templates/template-2.png", name: "ترتيب أولويات الأفكار", tag: "مصفوفة فرز الأفكار حسب الجدوى" },
  { num: "06", img: "/templates/template-1.png", name: "اختصارات كتابة الملاحظات", tag: "رموز سريعة لتوثيق المحادثات" },
];

export default function Templates() {
  return (
    <section className="section" id="templates" style={{ paddingBottom: 0 }}>
      <div className="templates-head">
        <div>
          <div className="section-eyebrow">أدوات تطبيقية</div>
          <h2 className="section-title">النمـاذج</h2>
          <p className="lede">
            6 نماذج عملية جاهزة للطباعة، ترافقك خطوة بخطوة من تكوين الفكرة
            إلى اختبار الإيراد الأول — مستلهمة من الكتاب.
          </p>
        </div>
        <div className="templates-head-cta">
          <TemplatesModal />
        </div>
      </div>

      <div className="templates-grid">
        {templates.map((t) => (
          <div key={t.num} className="template-card">
            <div className="template-shot">
              <span className="template-num">{t.num}</span>
              <img src={t.img} alt={t.name} />
            </div>
            <div className="template-name">{t.name}</div>
            <div className="template-tag">{t.tag}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
