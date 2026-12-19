const outcomes = [
  {
    title: "تميّز الفكرة الواعدة",
    description: "تحدّد الافتراضات التي يقوم عليها مشروعك، وتعرف أيّها يستحق الاختبار أولًا.",
    icon: (
      <>
        <circle cx="35" cy="23" r="14" fill="var(--yellow)" stroke="none" />
        <path d="M25 46c0-8-9-9-9-20a16 16 0 0 1 32 0c0 11-9 12-9 20H25ZM26 52h12m-10 5h8M32 46V32l-5-5m5 5 5-5M32 2v3M14 8l3 3m33-3-3 3M7 25h4m42 0h4" />
      </>
    ),
  },
  {
    title: "تفهم عميلك بعيدًا عن المجاملات",
    description: "تتعلّم كيف تدير محادثات تكشف احتياجات عملائك الحقيقية وسلوكهم الشرائي.",
    icon: (
      <>
        <path d="M44 25h6a8 8 0 0 1 8 8v9a8 8 0 0 1-8 8v8l-11-8h-9a8 8 0 0 1-8-8v-5" fill="var(--yellow)" />
        <path d="M14 9h22a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H24L13 45v-8a8 8 0 0 1-7-8V17a8 8 0 0 1 8-8Z" />
        <path d="M17 23h.1m8 0h.1m8 0h.1" strokeWidth="4.5" />
      </>
    ),
  },
  {
    title: "تختبر فكرتك بأقل تكلفة",
    description: "تصمّم تجارب بسيطة تقيس استعداد عملائك للدفع قبل الاستثمار في بناء المنتج.",
    icon: (
      <>
        <path d="M20 36c9-6 16 5 25-1l8 14q4 8-5 8H16q-9 0-5-8Z" fill="var(--yellow)" stroke="none" />
        <path d="M21 7h22M25 7v15L11 48q-5 9 5 9h32q10 0 5-9L39 22V7M19 34c11-6 15 6 26 0M25 15h5m-5 7h4" />
        <circle cx="27" cy="45" r="2.5" />
        <path d="M39 48h.1" strokeWidth="4" />
      </>
    ),
  },
  {
    title: "تعرف متى تستمر ومتى تتوقّف",
    description: "تتخذ قرارك بالاستمرار أو التعديل أو التوقف بناءً على أدلة من السوق.",
    icon: (
      <>
        <path d="M29 11V6h6v5m-6 15v5m6-5v5m-6 15v11m6-11v11m-13 0h20" />
        <path d="M14 11h36l8 7.5-8 7.5H14Z" fill="var(--yellow)" />
        <path d="M50 31H14l-8 7.5 8 7.5h36Z" />
      </>
    ),
  },
];

export default function BookOutcomes() {
  return (
    <section className="outcomes" id="outcomes" aria-labelledby="outcomes-title">
      <div className="container outcomes-inner">
        <header>
          <h2 className="section-title" id="outcomes-title">
            ماذا ستتعلم من <span>«الريال الأول»؟</span>
          </h2>
          <p>
            من واقع <strong>تجارب ريادية في السوق السعودي</strong>، يشاركك يمان
            ما تعلّمه من تأسيس المشاريع واختبار الأفكار، وما يمكنك تطبيقه على مشروعك.
          </p>
        </header>

        <ul>
          {outcomes.map(({ title, description, icon }) => (
            <li key={title}>
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icon}
              </svg>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
