import TemplatesModal from "./TemplatesModal";
import { templates } from "./worksheetList";

export default function Templates() {
  return (
    <section className="section" id="templates" style={{ paddingBottom: 0 }}>
      <div className="templates-head">
        <div>
          <div className="section-eyebrow">أدوات تطبيقية</div>
          <h2 className="section-title">النمـاذج</h2>
          <p className="lede">
            {templates.length} نماذج عملية ترافقك خطوة بخطوة من الفكرة إلى الريال الأول.
          </p>
        </div>
        <div className="templates-head-cta">
          <TemplatesModal />
        </div>
      </div>

      <div className="templates-grid">
        {templates.map((t) => (
          <div key={t.num} className="template-card">
            <div className="template-shot" data-orientation={t.orientation}>
              <div className="sheet">
                <img src={t.img} alt={t.name} />
              </div>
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
