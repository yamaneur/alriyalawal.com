import TemplatesModal from "./TemplatesModal";

const templates = [
  {
    num: "01",
    img: "/templates/template-5.png",
    name: "نموذج بناء الفكرة",
    question: "لماذا يختار العميل حلّك؟",
    action: "حدّد ما يميّز عرضك عن حلّه الحالي.",
  },
  {
    num: "02",
    img: "/templates/template-6.png",
    name: "نموذج العميل المثالي",
    question: "من تقابل أولًا؟",
    action: "ميّز بين المستخدم وصاحب قرار الشراء.",
  },
  {
    num: "03",
    img: "/templates/template-3.png",
    name: "خطة المحادثات الاستكشافية",
    question: "هل المشكلة ملحّة فعلًا؟",
    action: "اسأل عميلك كيف تعامل معها آخر مرة.",
  },
  {
    num: "04",
    img: "/templates/template-4.png",
    name: "نموذج اختبار منتج",
    question: "هل يتحوّل الاهتمام إلى شراء؟",
    action: "جرّب البيع بأقل تكلفة قبل بناء المنتج.",
  },
  {
    num: "05",
    img: "/templates/template-2.png",
    name: "ترتيب أولويات الأفكار",
    question: "بأيّ فكرة تبدأ؟",
    action: "وازن بين الربح وسهولة الوصول للعميل.",
  },
  {
    num: "06",
    img: "/templates/template-1.png",
    name: "اختصارات كتابة الملاحظات",
    question: "أيّ عائق تعالج أولًا؟",
    action: "دوّن ما يعطّل عملاءك ولاحظ ما يتكرّر.",
  },
];

export default function Templates() {
  return (
    <section className="section" id="templates" style={{ paddingBottom: 0 }}>
      <div className="templates-head">
        <div>
          <div className="section-eyebrow">أدوات تطبيقية</div>
          <h2 className="section-title">النمـاذج</h2>
          <p className="lede">
            6 نماذج عملية ترافقك خطوة بخطوة من الفكرة إلى الريال الأول.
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
            <p className="template-tag">
              {t.question}
              <br />
              {t.action}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
