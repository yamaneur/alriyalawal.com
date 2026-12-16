import TemplatesModal from "./TemplatesModal";

const templates = [
  {
    num: "01",
    img: "/templates/template-5.png",
    name: "نموذج بناء الفكرة",
    description: [
      "نموذج يساعدك على تحديد ما ستبيعه،",
      "ولمن ستبيعه، وكيف ستربح منه.",
    ],
  },
  {
    num: "02",
    img: "/templates/template-6.png",
    name: "نموذج العميل المثالي",
    description: [
      "يوضّح لك من يستخدم منتجك",
      "ومن يقرّر شراءه لتوجّه عرضك إليه.",
    ],
  },
  {
    num: "03",
    img: "/templates/template-3.png",
    name: "خطة المحادثات الاستكشافية",
    description: [
      "خطّة تساعدك على اختيار من تقابل",
      "وإعداد أسئلة تكشف احتياجات عملائك.",
    ],
  },
  {
    num: "04",
    img: "/templates/template-4.png",
    name: "نموذج اختبار منتج",
    description: [
      "يساعدك على تصميم تجربة بيع بسيطة",
      "تقيس بها استعداد عملائك للدفع.",
    ],
  },
  {
    num: "05",
    img: "/templates/template-2.png",
    name: "ترتيب أولويات الأفكار",
    description: [
      "يساعدك على اختيار الفكرة الأنسب للبدء",
      "بحسب الربح وسهولة الوصول للعملاء.",
    ],
  },
  {
    num: "06",
    img: "/templates/template-1.png",
    name: "اختصارات كتابة الملاحظات",
    description: [
      "رموز تختصر وقت التدوين وتساعدك",
      "على رصد مشكلات العملاء المتكرّرة.",
    ],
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
              {t.description[0]}
              <br />
              {t.description[1]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
