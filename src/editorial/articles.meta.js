// Shared, light article metadata for مختبر النمو (Growth Lab). It ships in
// the client bundle, so keep long text (summary, FAQ, body) in
// articles.body.js, which is server-rendered only.
export const blog = {
  name: "مختبر النمو",
  title: "مختبر النمو: إعلانات وقياس للشركات والمتاجر في الخليج",
  description:
    "أدلة عملية من إدارة حسابات Google وMeta تساعدك على فهم النتائج، وتشخيص مشكلات القياس، واتخاذ قرار الإعلان التالي.",
  author: "سيف الشرفا",
  authorRole: "متخصص Meta Ads وGoogle Ads",
};

// Exactly four categories, each with its own written introduction.
export const categories = [
  {
    slug: "meta-ads",
    name: "Meta Ads",
    title: "مقالات Meta Ads: فيسبوك وإنستغرام للشركات والمتاجر",
    intro:
      "أدلة عن إعلانات فيسبوك وإنستغرام وحملات الرسائل وواتساب: كيف تقرأ النتائج، وكيف تفرّق بين محادثة رخيصة وعميل حقيقي، وماذا تراجع قبل زيادة الميزانية.",
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    title: "مقالات Google Ads: البحث والتسوق وPerformance Max",
    intro:
      "أدلة عن حملات البحث والتسوق وPerformance Max للمتاجر والشركات في السعودية والخليج: من اختيار نوع الحملة إلى قراءة عبارات البحث والتحويلات.",
  },
  {
    slug: "tracking",
    name: "التتبع والقياس",
    title: "مقالات التتبع والقياس: GA4 وGTM وPixel",
    intro:
      "قبل أي قرار إعلاني يجب أن يكون الرقم صحيحًا. هنا أشرح أسباب اختلاف أرقام المنصات والمتجر، وتكرار الأحداث، وطريقة التحقق من أن ما تقيسه هو ما يحدث فعلًا.",
  },
  {
    slug: "strategy",
    name: "الاستراتيجية",
    title: "مقالات استراتيجية الإعلانات: الميزانية والعائد والقرار",
    intro:
      "حسابات وقرارات تسبق إدارة الحملة: كم عائدًا تحتاج لتربح، وكيف تضع الميزانية، ومتى توسّع أو تتوقف.",
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
);

export const articles = [
  {
    slug: "google-ads-vs-salla-sales",
    title: "لماذا تختلف مبيعات Google Ads عن طلبات سلة؟",
    seoTitle: "لماذا تختلف مبيعات Google Ads عن طلبات سلة؟",
    description:
      "سبعة أسباب تجعل قيمة المبيعات في Google Ads لا تطابق تقرير متجرك على سلة، وطريقة مطابقة الرقمين خطوة بخطوة قبل أن تحكم على الحملة.",
    targetKeyword: "اختلاف مبيعات Google Ads عن سلة",
    secondaryKeywords: ["مطابقة تحويلات Google Ads", "نافذة التحويل"],
    category: "tracking",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-09",
    updated: "2026-11-10",
    readMinutes: 7,
  },
  {
    slug: "ga4-duplicate-purchase-events",
    title: "كيف تكتشف تكرار حدث الشراء في GA4 وتصلحه",
    seoTitle: "تكرار حدث purchase في GA4: كيف تكتشفه وتصلحه",
    description:
      "إذا كانت مشتريات GA4 أعلى من طلبات المتجر فغالبًا هناك حدث شراء يُرسل مرتين. هذه طريقة كشف التكرار ومصادره الشائعة وكيف تمنعه.",
    targetKeyword: "تكرار حدث الشراء GA4",
    secondaryKeywords: ["transaction_id", "purchase مكرر"],
    category: "tracking",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-09",
    updated: "2026-11-10",
    readMinutes: 6,
  },
  {
    slug: "whatsapp-leads-measurement",
    title: "نقرة واتساب ليست عميلًا: كيف تقيس الطلبات الحقيقية من إعلاناتك",
    seoTitle: "قياس طلبات واتساب من الإعلانات: من النقرة إلى العميل",
    description:
      "النقرة على زر واتساب وبدء المحادثة والعميل المؤهل ثلاثة أشياء مختلفة. إليك طريقة عملية لقياس كل مستوى وربطه بالحملة التي جلبته.",
    targetKeyword: "قياس طلبات واتساب من الإعلانات",
    secondaryKeywords: ["إعلانات النقر إلى واتساب", "عميل مؤهل"],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-09",
    updated: "2026-11-10",
    readMinutes: 6,
  },
  {
    slug: "break-even-roas",
    title: "كيف تحسب ROAS الذي يغطي تكاليف متجرك فعلًا",
    seoTitle: "حساب ROAS التعادل لمتجرك: متى تربح الحملة؟",
    description:
      "ROAS بقيمة 3 قد يكون ربحًا لمتجر وخسارة لمتجر آخر. هذه معادلة ROAS التعادل مع مثال بالريال، وكيف تحوّلها إلى هدف واضح للحملات.",
    targetKeyword: "حساب ROAS التعادل",
    secondaryKeywords: ["العائد على الإنفاق الإعلاني", "هامش المساهمة"],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-09",
    updated: "2026-11-10",
    readMinutes: 6,
  },
  {
    slug: "search-vs-performance-max",
    title: "Search أم Performance Max: بأيهما يبدأ متجرك على Google Ads؟",
    seoTitle: "Search أم Performance Max لمتجر سلة: بأيهما تبدأ؟",
    description:
      "لا توجد إجابة واحدة لكل متجر. هذه شروط القرار بين حملات البحث وPerformance Max حسب القياس وملف المنتجات والميزانية، مع خطة بداية عملية.",
    targetKeyword: "Search أم Performance Max",
    secondaryKeywords: [
      "حملات Performance Max للمتاجر",
      "Google Merchant Center",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-09",
    updated: "2026-11-10",
    readMinutes: 7,
  },
  {
    slug: "best-marketing-services-saudi-2027",
    title:
      "أفضل خدمات التسويق الإلكتروني في السعودية 2027: كيف تختار الجهة المناسبة؟",
    seoTitle: "أفضل شركة تسويق إلكتروني في السعودية 2027: كيف تختار؟",
    description:
      "وكالة شاملة أم وكالة أداء أم مستقل متخصص؟ معايير عملية لاختيار أفضل خدمة تسويق إلكتروني وإعلانات في السعودية عام 2027، مع أسئلة تطرحها قبل التعاقد وعلامات تحذير.",
    targetKeyword: "أفضل خدمات التسويق الإلكتروني في السعودية",
    secondaryKeywords: [
      "أفضل شركة تسويق في السعودية 2027",
      "شركة إعلانات ممولة",
      "مسوق إعلانات مستقل",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 9,
    coverStat: {
      value: "2027",
      label: "دليل اختيار خدمة التسويق",
    },
  },
  {
    slug: "ads-specialist-riyadh",
    title: "إدارة إعلانات Google وMeta للشركات والمتاجر في الرياض",
    seoTitle: "مسوق إعلانات Google وMeta في الرياض | سيف الشرفا",
    description:
      "كيف أدير حملات Google وMeta لشركات ومتاجر الرياض: الاستهداف الجغرافي داخل المدينة، وقياس اتصالات وواتساب الفروع، ونتائج موثقة من حسابات سعودية، وطريقة العمل عن بُعد.",
    targetKeyword: "مسوق إعلانات في الرياض",
    secondaryKeywords: [
      "شركة إعلانات جوجل الرياض",
      "إعلانات سناب وانستقرام الرياض",
      "تسويق إلكتروني الرياض",
    ],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 7,
    coverStat: {
      value: "الرياض",
      label: "Google Ads · Meta Ads",
    },
  },
  {
    slug: "ads-specialist-jeddah",
    title: "إدارة إعلانات Google وMeta للشركات والمتاجر في جدة",
    seoTitle: "مسوق إعلانات Google وMeta في جدة | سيف الشرفا",
    description:
      "حملات Google وMeta لشركات ومتاجر جدة: التخطيط حول المواسم، والاستهداف داخل جدة ومكة، وقياس طلبات واتساب، ونتائج موثقة من حسابات سعودية، مع طريقة العمل عن بُعد.",
    targetKeyword: "مسوق إعلانات في جدة",
    secondaryKeywords: [
      "شركة تسويق إلكتروني جدة",
      "إعلانات جوجل جدة",
      "إعلانات انستقرام جدة",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 7,
    coverStat: {
      value: "جدة",
      label: "Google Ads · Meta Ads",
    },
  },
  {
    slug: "clinic-google-ads-case-study",
    title:
      "دراسة حالة: 464 تحويلًا لعيادة سعودية بتكلفة 4.03 ريال من Google Ads",
    seoTitle:
      "إعلانات العيادات في السعودية: دراسة حالة 464 تحويلًا بـ4.03 ريال",
    description:
      "أرقام حقيقية من حساب عيادة متعددة التخصصات في السعودية: 464 تحويلًا بـ4.03 ريال على Google Ads، ثم 814 تحويلًا عند التوسع، و602 محادثة من Meta بأقل من 4 ريالات. ماذا تعني الأرقام وكيف تقرأها.",
    targetKeyword: "إعلانات العيادات في السعودية",
    secondaryKeywords: [
      "إعلانات جوجل للعيادات",
      "إعلانات قوقل للعيادات",
      "تسويق العيادات الطبية",
      "تكلفة العميل للعيادة",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-23",
    readMinutes: 8,
    coverStat: {
      value: "464 × 4.03",
      label: "تحويلًا · ريال للتحويل",
    },
  },
  {
    slug: "google-ads-cost-saudi-arabia",
    title: "تكلفة إعلانات جوجل في السعودية: كم ميزانية تحتاج فعلًا؟",
    seoTitle: "تكلفة إعلانات جوجل في السعودية 2027: النقرة والميزانية بالريال",
    description:
      "كم تكلفة إعلانات جوجل في السعودية؟ تكلفة النقرة الفعلية من حسابات سعودية بالريال، وأسعار نقرة كلمات التسويق من Semrush، وطريقة حساب ميزانيتك الشهرية من هدفك وليس من رقم عشوائي.",
    targetKeyword: "تكلفة إعلانات جوجل في السعودية",
    secondaryKeywords: [
      "اسعار اعلانات جوجل",
      "اعلانات جوجل",
      "ميزانية اعلانات جوجل",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 8,
    coverStat: {
      value: "0.64–0.77",
      label: "ريال للنقرة في حسابين سعوديين",
    },
  },
  {
    slug: "whatsapp-ads-saudi-guide",
    title: "إعلانات واتساب من ميتا: الدليل العملي للشركات في السعودية",
    seoTitle: "إعلانات واتساب (Click-to-WhatsApp) في السعودية: الدليل الكامل",
    description:
      "كيف تعمل إعلانات النقر للانتقال إلى واتساب على فيسبوك وإنستغرام، وأي هدف حملة تختار، وكم تكلفة المحادثة (602 محادثة لعيادة سعودية بأقل من 4 ريالات)، وكيف تقيس العميل الحقيقي وليس المحادثة فقط.",
    targetKeyword: "إعلانات واتساب",
    secondaryKeywords: [
      "اعلانات واتساب فيسبوك",
      "Click to WhatsApp",
      "تكلفة المحادثة",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 9,
    coverStat: {
      value: "602",
      label: "محادثة · 3.72 إلى 3.83 ريال",
    },
  },
  {
    slug: "meta-pixel-capi-salla",
    title: "ربط بكسل ميتا وConversions API مع متجر سلة: الإعداد والفحص",
    seoTitle:
      "ربط بكسل ميتا مع سلة وConversions API: خطوات الإعداد والفحص 2027",
    description:
      "كيف تربط بكسل Meta وConversions API والكتالوج بمتجرك في سلة خطوة بخطوة، وكيف تتأكد أن حدث الشراء لا يُحسب مرتين، وما الذي تفحصه في Events Manager قبل أن تثق بأرقام حملاتك.",
    targetKeyword: "ربط بكسل ميتا مع سلة",
    secondaryKeywords: [
      "Conversions API سلة",
      "بكسل فيسبوك سلة",
      "ربط سلة مع ميتا",
    ],
    category: "tracking",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 8,
    coverStat: {
      value: "7",
      label: "خطوات للربط من لوحة سلة",
    },
  },
  {
    slug: "google-ads-conversion-tracking-salla",
    title:
      "تتبع تحويلات إعلانات جوجل في متجر سلة: الإعداد الصحيح وأخطاء التكرار",
    seoTitle: "ربط إعلانات جوجل مع سلة وتتبع التحويلات: الدليل العملي 2027",
    description:
      "خطوات ربط Google Ads بمتجر سلة عبر تطبيق Google AdWords (معرّف التحويل وتسمية الشراء)، وكيف تمنع تكرار التحويل بين التطبيق وGTM وGA4، وكيف تطابق أرقام جوجل مع طلبات سلة.",
    targetKeyword: "ربط اعلانات جوجل مع سلة",
    secondaryKeywords: [
      "تتبع التحويلات سلة",
      "Google Ads سلة",
      "Conversion ID سلة",
    ],
    category: "tracking",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 8,
    coverStat: {
      value: "4",
      label: "تحويلات يدعمها تطبيق سلة",
    },
  },
  {
    slug: "instagram-facebook-ads-cost-saudi",
    title: "أسعار إعلانات إنستغرام وفيسبوك في السعودية: كم تدفع فعلًا؟",
    seoTitle: "أسعار إعلانات انستقرام وفيسبوك في السعودية 2027 بالريال",
    description:
      "كم تكلفة إعلانات إنستغرام وفيسبوك في السعودية؟ أرقام حقيقية بالريال من حسابات سعودية: 3.72 إلى 3.83 ريال للمحادثة لعيادة، و120.75 ريال للشراء لمتجر، وطريقة حساب ميزانيتك من الهدف.",
    targetKeyword: "اسعار اعلانات انستقرام",
    secondaryKeywords: [
      "تكلفة اعلانات فيسبوك",
      "اعلانات انستقرام الممولة",
      "سعر اعلانات الانستقرام",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 8,
    coverStat: {
      value: "3.72",
      label: "ريال للمحادثة في حساب عيادة سعودية",
    },
  },
  {
    slug: "snapchat-ads-saudi-guide",
    title: "إعلانات سناب شات في السعودية: متى تنجح وكيف تبدأ؟",
    seoTitle: "إعلانات سناب شات في السعودية 2027: الدليل العملي للشركات",
    description:
      "دليل إعلانات سناب شات للشركات والمتاجر في السعودية: لماذا سناب مهم في المملكة (26 مليون مستخدم)، وأي هدف حملة تختار، وكيف تربط Snap Pixel مع سلة، وكيف تقيس النتيجة الحقيقية.",
    targetKeyword: "اعلانات سناب شات",
    secondaryKeywords: [
      "مدير اعلانات سناب شات",
      "اعلانات سناب",
      "اسعار اعلانات سناب شات",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-21",
    updated: "2026-11-21",
    readMinutes: 8,
    coverStat: {
      value: "26M",
      label: "مستخدم لسناب شات في السعودية",
    },
  },
  {
    slug: "google-ads-guide-saudi",
    title: "إعلانات جوجل: الدليل العملي للشركات والمتاجر في السعودية",
    seoTitle: "اعلانات جوجل 2027: دليل عملي للشركات والمتاجر في السعودية",
    description:
      "دليل إعلانات جوجل للشركات في السعودية: أنواع الحملات وأيها تبدأ به، وخطوات الإعداد الصحيح، وأرقام حقيقية من عيادة سعودية (464 تحويلًا بتكلفة 4.03 ريال)، وأكثر الأخطاء التي تحرق الميزانية.",
    targetKeyword: "اعلانات جوجل",
    secondaryKeywords: ["اعلانات قوقل", "Google Ads", "حملات جوجل الاعلانية"],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-22",
    updated: "2026-11-22",
    readMinutes: 10,
    coverStat: {
      value: "15.97%",
      label: "نسبة تحويل حملة بحث لعيادة سعودية",
    },
  },
  {
    slug: "meta-ads-manager-guide",
    title: "مدير إعلانات فيسبوك (Meta Ads Manager): شرح عملي خطوة بخطوة",
    seoTitle: "مدير اعلانات فيس بوك 2027: شرح Meta Ads Manager بالعربي",
    description:
      "شرح عملي لمدير إعلانات فيسبوك وإنستغرام: الحملة ومجموعة الإعلانات والإعلان، واختيار الهدف والجمهور والميزانية، والأعمدة التي تقرأها لتعرف هل الحملة تربح، مع أرقام حقيقية من حسابات سعودية.",
    targetKeyword: "مدير اعلانات فيس بوك",
    secondaryKeywords: [
      "Meta Ads Manager",
      "مدير الاعلانات فيسبوك",
      "شرح مدير الاعلانات",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-22",
    updated: "2026-11-22",
    readMinutes: 9,
    coverStat: {
      value: "3",
      label: "مستويات: الحملة، المجموعة، الإعلان",
    },
  },
  {
    slug: "marketing-agency-vs-freelancer-saudi",
    title: "شركة تسويق أم مسوّق مستقل؟ كيف تختار في السعودية",
    seoTitle: "شركة تسويق أم مسوق مستقل في السعودية؟ مقارنة عملية 2027",
    description:
      "مقارنة عملية بين التعاقد مع شركة تسويق، أو متخصص إعلانات مستقل، أو موظف داخلي في السعودية: التكلفة، ومن ينفّذ فعليًا، والقياس، ومتى يناسبك كل خيار، و8 أسئلة تسألها قبل التوقيع.",
    targetKeyword: "شركة تسويق",
    secondaryKeywords: [
      "مسوق مستقل",
      "شركة تسويق الكتروني",
      "متخصص اعلانات ممولة",
    ],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 8,
    coverStat: {
      value: "8",
      label: "أسئلة قبل أن توقّع مع أي جهة",
    },
  },
  {
    slug: "digital-marketing-saudi-start",
    title: "التسويق الإلكتروني للشركات في السعودية: من أين تبدأ؟",
    seoTitle:
      "التسويق الإلكتروني في السعودية 2027: خطة البداية للشركات والمتاجر",
    description:
      "خطة عملية للتسويق الإلكتروني للشركات والمتاجر في السعودية: القياس أولًا، ثم اختيار القناة (جوجل، ميتا، سناب)، ثم الميزانية من الهدف، مع أرقام حقيقية من عيادة ومتاجر سعودية.",
    targetKeyword: "تسويق الكتروني",
    secondaryKeywords: [
      "التسويق الالكتروني في السعودية",
      "خطة تسويق الكتروني",
      "تسويق الكتروني للشركات",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 9,
    coverStat: {
      value: "4",
      label: "خطوات قبل أول ريال إعلاني",
    },
  },
  {
    slug: "store-visits-no-sales",
    title: "ليش متجري يجيب زيارات وما يبيع؟ 7 أسباب وكيف تعرف أيها عندك",
    seoTitle: "متجر فيه زيارات بدون مبيعات؟ 7 أسباب وكيف تعرف السبب عندك",
    description:
      "متجرك يجيب زيارات وما يبيع؟ هذي 7 أسباب أشيك عليها قبل ما ألمس الإعلانات، ومع كل سبب طريقة تعرف فيها إذا هو عندك، بأرقام حقيقية من متاجر سعودية.",
    targetKeyword: "متجر زيارات بدون مبيعات",
    secondaryKeywords: [
      "ليش متجري ما يبيع",
      "زيارات بدون مبيعات سلة",
      "متجر الكتروني بدون مبيعات",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "7",
      label: "أسباب تشيك عليها قبل ما ترفع الميزانية",
    },
  },
  {
    slug: "abandoned-cart-shipping-salla",
    title: "الشحن اللي يطلع في آخر خطوة: ليش العميل يترك السلة عند الدفع",
    seoTitle: "ترك السلة في سلة: ليش العميل يطلع عند الدفع وكيف توقفه",
    description:
      "العميل يضيف للسلة ويطلع عند الدفع؟ غالبًا الشحن أو السعر يظهر له متأخر. هنا كيف تعرف وين يطلع العميل من متجرك على سلة، وكيف تصلحها خطوة بخطوة.",
    targetKeyword: "ترك السلة سلة",
    secondaryKeywords: [
      "السلات المتروكة سلة",
      "العميل يترك السلة عند الدفع",
      "تكلفة الشحن متجر سلة",
    ],
    category: "tracking",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "180",
      label: "شراء من 5.6 ألف إضافة للسلة",
    },
  },
  {
    slug: "influencer-ads-no-sales",
    title: "دفعت 25 ألف لمشهور وجاني 38 طلب: كيف تختبر المشاهير قبل ما تدفع",
    seoTitle: "إعلان مشاهير ما جاب مبيعات؟ كيف تختبر المشهور قبل ما تدفع",
    description:
      "إعلان مشاهير ما جاب مبيعات؟ قبل ما تدفع لمشهور ثاني، هذي طريقة تختبر فيها جمهوره بمبلغ صغير، وتحسب كم طلب لازم يجيب عشان الإعلان يغطي نفسه.",
    targetKeyword: "إعلان مشاهير ما جاب مبيعات",
    secondaryKeywords: [
      "اعلانات المشاهير",
      "تسويق المشاهير للمتاجر",
      "سناب المشاهير مبيعات",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "38",
      label: "طلب مقابل 25 ألف ريال لمشهور",
    },
  },
  {
    slug: "fake-roas-google-ads",
    title: "ROAS من 50 إلى 90 ضعف؟ كيف إجراء شراء مكرر ينفخ نتائج Google Ads",
    seoTitle: "ROAS غير حقيقي في Google Ads؟ كيف تكشف إجراء الشراء المكرر",
    description:
      "حسابك في Google Ads يعرض ROAS خيالي؟ غالبًا فيه إجراء شراء مكرر. هنا كيف تكشفه في 10 دقايق وتصلحه، مع مثال من متجر سعودي على سلة.",
    targetKeyword: "ROAS غير حقيقي Google Ads",
    secondaryKeywords: [
      "تحويلات مكررة جوجل ادز",
      "ROAS عالي بدون مبيعات",
      "إجراء التحويل الأساسي Google Ads",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 7,
    coverStat: {
      value: "50-90x",
      label: "ROAS معروض، والسبب شراء مكرر",
    },
  },
  {
    slug: "clothing-store-returns-rate",
    title: "30% من الطلبات ترجع: كيف تعرف وين المشكلة قبل ما تلوم الإعلان",
    seoTitle: "نسبة المرتجع عالية في متجر ملابس؟ كيف تعرف السبب وتقللها",
    description:
      "نسبة المرتجع في متجر الملابس عندك 30%؟ قبل ما تلوم الإعلان، صنّف المرتجعات حسب السبب والمنتج والقناة. هنا فحص بسيط وخطوات تقلل المرتجع بدون ما توقف البيع.",
    targetKeyword: "نسبة المرتجع متجر ملابس",
    secondaryKeywords: [
      "تقليل المرتجعات متجر الكتروني",
      "مرتجعات متجر ملابس نسائية",
      "سياسة الاسترجاع متجر",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "71/240",
      label: "طلب رجع من متجر ملابس نسائية",
    },
  },
  {
    slug: "whatsapp-ads-no-orders",
    title: "13,248 محادثة واتساب و2% بس صارت طلبات",
    seoTitle:
      "إعلانات واتساب ما تجيب طلبات؟ ليش المحادثات ما تتحول وكيف تصلحها",
    description:
      "إعلانات واتساب تجيب محادثات رخيصة وما تجيب طلبات؟ المشكلة غالبًا بعد الإعلان: سرعة الرد، السكربت، والمتابعة. هنا كيف تعرف وين تضيع المحادثات وكيف ترفع نسبة التحويل.",
    targetKeyword: "إعلانات واتساب ما تجيب طلبات",
    secondaryKeywords: [
      "محادثات واتساب بدون طلبات",
      "تحويل محادثات الواتساب لطلبات",
      "سرعة الرد واتساب مبيعات",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "2%",
      label: "من 13,248 محادثة صارت طلبات",
    },
  },
  {
    slug: "restaurant-delivery-apps-commission",
    title: "مطعمي يدفع 42 ألف شهريًا لتطبيقات التوصيل: كيف تنقل العميل لقناتك",
    seoTitle: "عمولة تطبيقات التوصيل تاكل ربح المطعم؟ كيف تنقل العميل لقناتك",
    description:
      "عمولة تطبيقات التوصيل تاكل ربح مطعمك؟ لا تطلع منها فجأة. هنا كيف تحسب كم تكلفك فعلًا، وكيف تنقل العملاء المتكررين لطلب مباشر خطوة بخطوة.",
    targetKeyword: "عمولة تطبيقات التوصيل مطعم",
    secondaryKeywords: [
      "تطبيقات التوصيل السعودية مطاعم",
      "طلب مباشر مطعم",
      "تسويق مطعم",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "42K",
      label: "ريال شهريًا عمولات توصيل",
    },
  },
  {
    slug: "when-to-increase-ad-budget",
    title: "متى ترفع ميزانية الإعلانات؟ 3 أرقام لازم تعرفها قبل",
    seoTitle: "متى أزيد ميزانية الإعلانات؟ 3 أرقام تعرفها قبل ما ترفع",
    description:
      "متى أزيد ميزانية الإعلانات؟ مو لما الحملة «تبين حلوة». هنا 3 أرقام تحسبها قبل ما ترفع: تكلفة الطلب، أعلى تكلفة تتحملها، وثبات النتائج، وكيف ترفع بدون ما تخرب الحملة.",
    targetKeyword: "متى أزيد ميزانية الإعلانات",
    secondaryKeywords: [
      "رفع ميزانية الحملة",
      "زيادة ميزانية اعلانات ميتا",
      "توسيع الحملات الإعلانية",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "3",
      label: "أرقام قبل ما ترفع الميزانية",
    },
  },
  {
    slug: "abaya-store-size-chart",
    title:
      "جدول المقاسات: أرخص طريقة تقلل المرتجع وترفع الطلبات في متاجر العبايات",
    seoTitle: "جدول مقاسات العبايات لمتجرك: كيف تسويه صح وتقلل المرتجع",
    description:
      "جدول مقاسات العبايات في متجرك ناقص؟ هنا كيف تسوي جدول مقاسات واضح بالسنتيمتر، وش تكتب جنبه، وكيف تعرف إنه قلل المرتجع ورفع الطلبات.",
    targetKeyword: "جدول مقاسات عبايات متجر",
    secondaryKeywords: [
      "مقاسات العبايات",
      "متجر عبايات الكتروني",
      "تقليل المرتجع عبايات",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 5,
    coverStat: {
      value: "1",
      label: "جدول يوفر عليك مرتجعات كثيرة",
    },
  },
  {
    slug: "google-ads-vs-appsflyer-conversions",
    title: "Google Ads قال 751 تحويل وAppsFlyer قال 191: أي رقم تصدق؟",
    seoTitle: "فرق أرقام Google Ads وAppsFlyer: ليش يختلفون وأي رقم تعتمد",
    description:
      "Google Ads يعرض تحويلات أكثر بكثير من AppsFlyer؟ هنا ليش يصير الفرق، وكيف تختار مصدر واحد للأرقام، ومثال من تطبيق حجوزات سعودي: 751 مقابل 191.",
    targetKeyword: "فرق أرقام Google Ads و AppsFlyer",
    secondaryKeywords: [
      "Google Ads AppsFlyer",
      "قياس اعلانات التطبيقات",
      "تحويلات تطبيق جوجل ادز",
    ],
    category: "tracking",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "751 / 191",
      label: "Google Ads مقابل AppsFlyer",
    },
  },
  {
    slug: "cash-on-delivery-refused-orders",
    title: "الرفض عند الباب: 3 طرق تقلل خسارة الدفع عند الاستلام بدون ما تلغيه",
    seoTitle: "رفض الطلب عند الاستلام: 3 طرق تقلل خسارة الدفع عند الاستلام",
    description:
      "رفض الطلب عند الاستلام يخسرك شحن رايح وجاي ومخزون معلق. بدون ما تلغي الدفع عند الاستلام، هذي 3 طرق تقلل الرفض: تأكيد الطلب، رسوم أو عربون ذكي، وتنظيف مصادر الطلبات.",
    targetKeyword: "رفض الطلب الدفع عند الاستلام",
    secondaryKeywords: [
      "الدفع عند الاستلام متجر سلة",
      "تقليل رفض الطلبات",
      "تأكيد الطلب واتساب",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "3",
      label: "طرق تقلل الرفض عند الباب",
    },
  },
  {
    slug: "roas-with-discounts",
    title: "ROAS 2 مع خصم 40%: ليش ممكن تخسر وانت شايف نفسك تربح",
    seoTitle: "ROAS كم لازم يكون مع الخصومات؟ ليش خصم 40% ممكن يخسرك",
    description:
      "ROAS كم لازم يكون؟ يعتمد على هامشك بعد الخصم. هنا ليش ROAS 2 مع خصم 40% ممكن يعني خسارة، وكيف تحسب ROAS التعادل لكل عرض قبل ما تطلقه.",
    targetKeyword: "ROAS كم لازم يكون",
    secondaryKeywords: [
      "ROAS مع الخصم",
      "الخصومات تاكل الربح",
      "حساب ROAS التعادل",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "2x",
      label: "ROAS ممكن يكون خسارة مع خصم 40%",
    },
  },
  {
    slug: "tiktok-views-no-sales",
    title: "30 مقطع تيك توك بدون مبيعات: الفرق بين محتوى مشاهدات ومحتوى يبيع",
    seoTitle:
      "تيك توك مشاهدات بدون مبيعات؟ الفرق بين محتوى يجيب مشاهدات ومحتوى يبيع",
    description:
      "تيك توك يجيب مشاهدات بدون مبيعات؟ المشكلة غالبًا في نوع المحتوى ومسار الشراء بعده. هنا كيف تعرف وش ناقص، وكيف تحول المقاطع لمحتوى يبيع.",
    targetKeyword: "تيك توك مشاهدات بدون مبيعات",
    secondaryKeywords: [
      "محتوى تيك توك يبيع",
      "تيك توك للمتاجر",
      "اعلانات تيك توك مبيعات",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "30",
      label: "مقطع بدون ولا طلب",
    },
  },
  {
    slug: "store-marketing-no-budget",
    title: "متجر بدون ميزانية إعلانات: 3 قنوات مجانية تبدأ فيها",
    seoTitle: "تسويق متجر بدون ميزانية: 3 قنوات مجانية تبدأ فيها اليوم",
    description:
      "تبي تسوق متجرك بدون ميزانية إعلانات؟ هذي 3 قنوات مجانية تبدأ فيها: بحث قوقل، المحتوى القصير، والعملاء الحاليين، مع طريقة تعرف فيها أي قناة تستاهل وقتك.",
    targetKeyword: "تسويق متجر بدون ميزانية",
    secondaryKeywords: [
      "تسويق متجر الكتروني مجانا",
      "زيادة مبيعات المتجر بدون اعلانات",
      "تسويق مجاني للمتاجر",
    ],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "3",
      label: "قنوات مجانية تبدأ فيها",
    },
  },
  {
    slug: "losing-restaurant-branch",
    title: "فرع ثالث مبيعاته 85 ألف ويصفي 3 آلاف: تقفله أو تصلحه؟",
    seoTitle: "فرع مطعم خسران أو ربحه ضعيف: تقفله أو تصلحه؟ كيف تقرر بالأرقام",
    description:
      "فرع مطعم خسران أو ربحه ضعيف؟ قبل ما تقفله، افصل تكاليفه، وقارنه بالفروع الثانية، واعرف وش يصلح في 90 يوم. هنا طريقة تقرر فيها بالأرقام.",
    targetKeyword: "فرع مطعم خسران",
    secondaryKeywords: [
      "إغلاق فرع مطعم",
      "ربحية فروع المطعم",
      "تسويق فرع مطعم جديد",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "85K / 3K",
      label: "مبيعات الفرع مقابل صافي ربحه",
    },
  },
  {
    slug: "roas-drops-when-scaling",
    title: "ROAS نزل من 8 إلى 4.5 لما رفعنا الميزانية، وكان القرار صح",
    seoTitle: "ROAS ينزل مع زيادة الميزانية؟ ليش هذا طبيعي ومتى يكون مشكلة",
    description:
      "ROAS ينزل لما ترفع الميزانية؟ هذا طبيعي غالبًا. السؤال هل الربح الكلي زاد. مثال من متجر شنط سعودي: ROAS نزل من 8 إلى 4.5، وكان القرار صح.",
    targetKeyword: "ROAS ينزل مع زيادة الميزانية",
    secondaryKeywords: [
      "انخفاض ROAS بعد رفع الميزانية",
      "توسيع حملات جوجل",
      "ROAS والربح",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "8 → 4.5",
      label: "ROAS بعد رفع الميزانية",
    },
  },
  {
    slug: "tabby-tamara-fees-stores",
    title: "تابي وتمارا: متى ترفع المبيعات ومتى تاكل الربح",
    seoTitle: "رسوم تابي وتمارا للمتاجر: متى ترفع المبيعات ومتى تاكل الربح",
    description:
      "رسوم تابي وتمارا تاكل ربح متجرك؟ هنا كيف تحسب كم تكلفك فعلًا على كل طلب، ومتى ترفع المبيعات بما يكفي يغطي الرسوم، ومتى تحتاج تعيد التسعير.",
    targetKeyword: "رسوم تابي تمارا للمتاجر",
    secondaryKeywords: [
      "تابي للمتاجر",
      "تمارا للتجار",
      "اشتر الآن وادفع لاحقا متجر",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "126K / 9K",
      label: "مبيعات مقابل اللي باقي",
    },
  },
  {
    slug: "high-ctr-no-sales",
    title: "CTR ارتفع والمبيعات نزلت: ليش إعلانك صار يجيب الشخص الغلط",
    seoTitle: "CTR عالي بدون مبيعات؟ ليش إعلانك يجيب الشخص الغلط وكيف تصلحه",
    description:
      "CTR عالي بدون مبيعات؟ الإعلان اللي يجيب نقرات كثيرة ممكن يجيب الشخص الغلط. هنا كيف تعرف إذا نقراتك فضول، وكيف تكتب إعلان يفلتر قبل ما يجيب.",
    targetKeyword: "CTR عالي بدون مبيعات",
    secondaryKeywords: [
      "نسبة النقر عالية بدون مبيعات",
      "اعلان يجيب نقرات بدون شراء",
      "تحسين CTR",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "CTR ↑",
      label: "والمبيعات ↓",
    },
  },
  {
    slug: "meta-ads-new-store-start",
    title: "متجر جديد على Meta: كيف تبدأ أول حملة بيع بدون ما تحرق الميزانية",
    seoTitle: "بداية إعلانات ميتا لمتجر جديد: أول حملة بيع خطوة بخطوة",
    description:
      "تبدأ إعلانات ميتا لمتجر جديد؟ هنا الترتيب الصح: القياس أول، حملة بيع وحدة، كم إعلان تختبر، ومتى تحكم على النتيجة، مع أرقام حقيقية من متجر سعودي.",
    targetKeyword: "بداية إعلانات ميتا لمتجر جديد",
    secondaryKeywords: [
      "اعلانات فيسبوك لمتجر جديد",
      "أول حملة ميتا",
      "اعلانات انستقرام متجر جديد",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 7,
    coverStat: {
      value: "1",
      label: "حملة بيع وحدة تبدأ فيها",
    },
  },
  {
    slug: "google-merchant-center-salla",
    title: "ربط سلة مع Google Merchant: هل لازم 100 ريال باليوم؟",
    seoTitle:
      "Google Merchant Center مع سلة: الربط، القوائم المجانية، وكم ميزانية تحتاج",
    description:
      "تبي تربط سلة مع Google Merchant Center؟ الربط والقوائم المجانية ما تحتاج ميزانية. هنا خطوات الربط، أشهر أسباب رفض المنتجات، وكم تحتاج فعلًا لما تبدأ إعلانات التسوق.",
    targetKeyword: "Google Merchant Center سلة",
    secondaryKeywords: [
      "ربط سلة مع جوجل ميرشنت",
      "اعلانات جوجل شوبنج سلة",
      "القوائم المجانية جوجل",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "0",
      label: "ريال للقوائم المجانية",
    },
  },
  {
    slug: "clinic-whatsapp-ads",
    title:
      "إعلانات واتساب للعيادات: 602 محادثة بـ3.8 ريال، وش يصير بعد المحادثة؟",
    seoTitle: "إعلانات واتساب للعيادات: كيف تحول المحادثة لموعد يحضر",
    description:
      "إعلانات واتساب للعيادات تجيب محادثات رخيصة، لكن الموعد يصير بعد المحادثة. هنا سكربت الرد، المتابعة، وكيف تقيس من المحادثة للحضور، مع أرقام عيادة سعودية.",
    targetKeyword: "إعلانات واتساب للعيادات",
    secondaryKeywords: [
      "اعلانات العيادات واتساب",
      "حجز مواعيد العيادة واتساب",
      "تسويق العيادات",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "602",
      label: "محادثة بـ3.72 إلى 3.83 ريال",
    },
  },
  {
    slug: "international-shipping-salla-profit",
    title: "الشحن الدولي: احسب ربح الطلب قبل ما تفتح دولة جديدة",
    seoTitle: "الشحن الدولي لمتجر سلة: احسب ربح الطلب قبل ما تفتح دولة جديدة",
    description:
      "تفكر تفتح الشحن الدولي في متجر سلة؟ أو وقفته لأنه يخسر؟ هنا كيف تحسب ربح الطلب لكل دولة: الشحن، الجمارك، المرتجع، والإعلان، قبل ما تقرر.",
    targetKeyword: "الشحن الدولي متجر سلة",
    secondaryKeywords: [
      "شحن دولي سلة",
      "البيع لدول الخليج متجر",
      "تكلفة الشحن الدولي",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "1",
      label: "دولة كل مرة، بحساب واضح",
    },
  },
  {
    slug: "tiktok-ad-rejected-trademark",
    title: "تيك توك قيّد إعلاناتك بسبب «تقليد»: وش تسوي",
    seoTitle: "تيك توك رفض الإعلان بسبب علامة تجارية أو تقليد؟ وش تسوي",
    description:
      "تيك توك رفض إعلانك أو قيّد حسابك بسبب علامة تجارية أو «تقليد»؟ هنا أشهر الأسباب، وكيف تراجع إعلاناتك، وكيف تقدم اعتراض بالمستندات الصح.",
    targetKeyword: "تيك توك رفض الإعلان علامة تجارية",
    secondaryKeywords: [
      "تقييد حساب اعلانات تيك توك",
      "اعتراض رفض اعلان تيك توك",
      "سياسات اعلانات تيك توك",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 5,
    coverStat: {
      value: "3",
      label: "خطوات قبل ما تعترض",
    },
  },
  {
    slug: "ad-revenue-vs-profit",
    title: "963 طلب من صفحات فيسبوك: ليش الإيراد مو هو الربح",
    seoTitle: "حساب ربح الإعلانات: ليش الإيراد مو هو الربح وكيف تحسبه صح",
    description:
      "كيف تحسب ربح الإعلانات؟ مو من الإيراد ولا من ROAS. مثال حقيقي: 963 طلب و21,373 دينار مبيعات من صفحات فيسبوك، وليش هذا مو ربح، وكيف تحسب الربح خطوة بخطوة.",
    targetKeyword: "حساب ربح الإعلانات",
    secondaryKeywords: [
      "الإيراد والربح الإعلانات",
      "ربح اعلانات فيسبوك",
      "حساب صافي الربح متجر",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "963",
      label: "طلب، والسؤال كم ربح",
    },
  },
  {
    slug: "google-maps-ads-restaurants",
    title:
      "إعلانات Google Maps للمطاعم والمحلات: دليل البداية بنطاق 3 إلى 5 كم",
    seoTitle: "إعلانات قوقل ماب للمطاعم والمحلات: دليل البداية خطوة بخطوة",
    description:
      "تبي تطلع إعلانك في قوقل ماب لما أحد يدور مطعم قريب؟ هنا دليل البداية: ملف Google التجاري، ربطه مع Google Ads، استهداف 3 إلى 5 كم، وكيف تقيس الزيارات والاتصالات.",
    targetKeyword: "إعلانات قوقل ماب للمطاعم",
    secondaryKeywords: [
      "اعلانات خرائط جوجل",
      "ظهور المطعم في قوقل ماب",
      "اعلانات محلية للمحلات",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "3-5 كم",
      label: "نطاق تبدأ فيه",
    },
  },
  {
    slug: "salon-or-online-store-test-demand",
    title: "صالون أو متجر إلكتروني؟ كيف تختبر الطلب قبل ما تدفع إيجار",
    seoTitle: "فتح صالون نسائي أو متجر إلكتروني؟ كيف تختبر الطلب قبل الإيجار",
    description:
      "تفكرين تفتحين صالون نسائي؟ قبل ما تدفعين إيجار وتجهيز، اختبري الطلب بإعلان صغير وصفحة حجز وواتساب. هنا خطة 4 أسابيع تعطيك أرقام حقيقية قبل القرار.",
    targetKeyword: "فتح صالون نسائي",
    secondaryKeywords: [
      "اختبار فكرة مشروع",
      "صالون منزلي أو محل",
      "دراسة الطلب قبل فتح مشروع",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "4",
      label: "أسابيع اختبار قبل الإيجار",
    },
  },
  {
    slug: "app-ads-cost-per-registration",
    title: "تطبيق حجوزات: أندرويد أرخص تثبيت، بس 7% بس سجّلوا",
    seoTitle: "إعلانات التطبيقات: تكلفة التسجيل أهم من تكلفة التثبيت",
    description:
      "إعلانات تطبيقك تجيب تثبيتات رخيصة بدون تسجيلات؟ مثال من تطبيق حجوزات سعودي: أندرويد أرخص تثبيت لكن 7% بس سجّلوا، وiOS على Meta حوّل 45%. هنا كيف تقيس وتوزع الميزانية.",
    targetKeyword: "إعلانات تطبيقات تكلفة التسجيل",
    secondaryKeywords: [
      "اعلانات التطبيقات السعودية",
      "تكلفة التثبيت",
      "اعلانات تطبيق اندرويد ايفون",
    ],
    category: "tracking",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "7% / 45%",
      label: "تسجيل من التثبيت: Android مقابل iOS",
    },
  },
  {
    slug: "constant-discounts-eat-margin",
    title: "العروض المستمرة: متى تجيب عملاء جدد ومتى تاكل الهامش",
    seoTitle: "العروض والخصومات تاكل الربح؟ متى العرض يجيب عملاء جدد ومتى يضرك",
    description:
      "سنة عروض بدون نتيجة؟ العروض المستمرة تعوّد العميل ما يشتري إلا بخصم وتاكل الهامش. هنا كيف تعرف إذا عرضك يجيب عملاء جدد أو يخصم لعملاء كانوا بيشترون أصلًا.",
    targetKeyword: "العروض والخصومات تاكل الربح",
    secondaryKeywords: [
      "العروض المستمرة مطعم",
      "خصومات المتاجر",
      "عرض يجيب عملاء جدد",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "12",
      label: "شهر عروض بدون نتيجة",
    },
  },
  {
    slug: "seo-organic-traffic-growth",
    title: "الزيارات من قوقل بدون إعلانات: +195% نقرات لمنصة دورات",
    seoTitle: "زيادة زيارات الموقع من قوقل بدون إعلانات: مثال +195% نقرات",
    description:
      "تبي تزيد زيارات موقعك من قوقل بدون إعلانات؟ مثال حقيقي من منصة دورات عربية: النقرات زادت 195% في 4 أسابيع. هنا وش اشتغلنا عليه وكيف تبدأ في موقعك.",
    targetKeyword: "زيادة زيارات الموقع من قوقل",
    secondaryKeywords: [
      "SEO للمواقع العربية",
      "تحسين محركات البحث",
      "Google Search Console",
    ],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "+195%",
      label: "نقرات من بحث قوقل",
    },
  },
  {
    slug: "tiktok-ads-saudi-guide",
    title: "إعلانات تيك توك في السعودية: دليل البداية للمتاجر خطوة بخطوة",
    seoTitle: "اعلانات تيك توك في السعودية: دليل البداية للمتاجر 2027",
    description:
      "تبي تبدأ اعلانات تيك توك لمتجرك في السعودية؟ هنا الترتيب الصح: البكسل والقياس، نوع الحملة، المحتوى اللي يشتغل كإعلان، الميزانية، ومتى تحكم على النتيجة.",
    targetKeyword: "اعلانات تيك توك",
    secondaryKeywords: [
      "اعلانات تيك توك السعودية",
      "تيك توك للمتاجر",
      "بكسل تيك توك سلة",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 7,
    coverStat: {
      value: "6",
      label: "خطوات قبل أول ريال على تيك توك",
    },
  },
  {
    slug: "zid-store-tracking-setup",
    title:
      "متجر زد: كيف تربط بكسل ميتا وتيك توك وقوقل وتتأكد إن الشراء ينحسب صح",
    seoTitle: "ربط بكسل ميتا وتيك توك وقوقل مع متجر زد: خطوات القياس الصحيح",
    description:
      "عندك متجر على زد وتبي تعلن؟ قبل أي حملة، اربط بكسل ميتا وتيك توك وتتبع قوقل صح. هنا الخطوات، وكيف تختبر إن الشراء ينحسب مرة وحدة، وكيف تطابق مع طلبات زد.",
    targetKeyword: "ربط بكسل ميتا مع زد",
    secondaryKeywords: [
      "متجر زد اعلانات",
      "بكسل تيك توك زد",
      "تتبع التحويلات متجر زد",
    ],
    category: "tracking",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 6,
    coverStat: {
      value: "1",
      label: "شراء = حدث واحد، مو اثنين",
    },
  },
  {
    slug: "google-ads-ecommerce-saudi",
    title: "إعلانات قوقل للمتاجر الإلكترونية في السعودية: وش تشغّل أول",
    seoTitle:
      "إعلانات قوقل للمتاجر الإلكترونية في السعودية: Search أو Shopping أو PMax؟",
    description:
      "تبي تبدأ إعلانات قوقل لمتجرك الإلكتروني في السعودية؟ هنا وش تشغّل أول: بحث باسم المنتج، تسوق، أو Performance Max، وكيف تقيس على طلبات المتجر، مع مثال متجر شنط على سلة.",
    targetKeyword: "إعلانات قوقل للمتاجر الإلكترونية",
    secondaryKeywords: [
      "اعلانات جوجل شوبنج السعودية",
      "Performance Max متجر",
      "اعلانات جوجل لمتجر سلة",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-23",
    updated: "2026-11-23",
    readMinutes: 7,
    coverStat: {
      value: "234",
      label: "طلب في 30 يوم لمتجر شنط على سلة",
    },
  },
  {
    slug: "google-ads-real-estate-saudi",
    title:
      "إعلانات قوقل للعقارات في السعودية: كيف تجيب عميل جاد مو رقم جوال وبس",
    seoTitle: "إعلانات قوقل للعقارات في السعودية: دليل المكاتب والمطورين",
    description:
      "تعلن عن عقارات في الرياض أو جدة على قوقل وتجيك أرقام ما ترد؟ هنا كيف تختار الكلمات، وتبني صفحة الهبوط، وتقيس العميل الجاد مو مجرد نموذج، وكيف تقرأ تكلفة الليد صح.",
    targetKeyword: "اعلانات قوقل للعقارات",
    secondaryKeywords: [
      "تسويق عقاري قوقل",
      "اعلانات عقارات الرياض",
      "ليدات عقارية",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-25",
    updated: "2026-11-25",
    readMinutes: 7,
    coverStat: {
      value: "3",
      label: "مراحل بين النقرة والعميل الجاد",
    },
  },
  {
    slug: "cost-per-lead-saudi",
    title: "كم تدفع على الليد؟ كيف تحسب تكلفة العميل المحتمل المقبولة لنشاطك",
    seoTitle: "تكلفة العميل المحتمل (CPL) في السعودية: كيف تعرف إنها مقبولة",
    description:
      "ليد رخيص ما يعني إعلان ناجح. هنا كيف تحسب أعلى تكلفة ليد تقدر تدفعها من نسبة الإغلاق وقيمة العميل، مع أمثلة حقيقية من عيادة سعودية وحسابات محادثات.",
    targetKeyword: "تكلفة العميل المحتمل",
    secondaryKeywords: ["تكلفة الليد", "CPL", "حساب تكلفة العميل المحتمل"],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-25",
    updated: "2026-11-25",
    readMinutes: 6,
    coverStat: {
      value: "2%",
      label: "من 13,248 محادثة صارت طلبات",
    },
  },
  {
    slug: "black-friday-results-review",
    title: "البلاك فرايدي خلص: 5 أسئلة تسألها لأرقامك قبل ما تحكم وش نجح",
    seoTitle:
      "تقييم نتائج البلاك فرايدي لمتجرك: 5 أسئلة قبل ما تحكم على إعلاناتك",
    description:
      "خلص البلاك فرايدي وصار عندك أرقام من كل منصة. قبل ما تقرر وش نجح ووش تزيد له الميزانية، اسأل أرقامك هالخمسة أسئلة، بأمثلة حقيقية من حسابات سعودية.",
    targetKeyword: "نتائج البلاك فرايدي متجر",
    secondaryKeywords: [
      "تقييم حملات البلاك فرايدي",
      "تحليل مبيعات البلاك فرايدي",
      "هل نجحت إعلانات البلاك فرايدي",
    ],
    category: "tracking",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-29",
    updated: "2026-11-29",
    readMinutes: 6,
    coverStat: {
      value: "191 من 751",
      label: "تثبيت حقيقي من تحويلات المنصة",
    },
  },
  {
    slug: "google-ads-education-saudi",
    title: "إعلانات قوقل للمعاهد ومراكز التدريب: كيف تجيب طالب يسجل مو بس يسأل",
    seoTitle: "إعلانات قوقل للمعاهد ومراكز التدريب في السعودية: دليل عملي",
    description:
      "عندك معهد أو منصة دورات وتبي طلاب من قوقل؟ هنا كيف تختار الكلمات حسب الدورة، وتبني صفحة تسجيل واضحة، وتقيس التسجيل الحقيقي، وليش البحث المجاني يكمل الإعلان.",
    targetKeyword: "اعلانات قوقل للمعاهد",
    secondaryKeywords: [
      "تسويق مراكز التدريب",
      "اعلانات الدورات التدريبية",
      "تسويق منصة تعليمية",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-25",
    updated: "2026-11-25",
    readMinutes: 6,
    coverStat: {
      value: "+195%",
      label: "نقرات بحث مجانية لمنصة دورات عربية",
    },
  },
  {
    slug: "meta-lead-forms-vs-whatsapp",
    title: "نموذج ليد في ميتا أو محادثة واتساب: وش الأنسب لنشاطك؟",
    seoTitle:
      "نماذج العملاء المحتملين في ميتا أو واتساب: أيهم أفضل لنشاطك في السعودية",
    description:
      "تتردد بين نموذج العملاء المحتملين داخل فيسبوك وإنستغرام وبين إعلان يفتح محادثة واتساب؟ هنا الفرق، ومتى يناسب كل واحد، وكيف تقيس الاثنين على العميل الحقيقي.",
    targetKeyword: "نموذج العملاء المحتملين ميتا",
    secondaryKeywords: [
      "lead form فيسبوك",
      "اعلانات واتساب او نماذج",
      "حملات العملاء المحتملين",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-25",
    updated: "2026-11-25",
    readMinutes: 6,
    coverStat: {
      value: "602",
      label: "محادثة واتساب لعيادة سعودية في 22 يوم",
    },
  },
  {
    slug: "static-ad-formats-gulf",
    title:
      "وش أفضل تصاميم إعلانات الصور اللي تبيع لمتجر في السعودية والخليج؟ 12 مثال مع برومبت لكل واحد",
    seoTitle:
      "وش أفضل تصاميم إعلانات الصور (Static Ads) اللي تبيع في السعودية والخليج؟ 12 مثال + برومبت",
    description:
      "12 فكرة إعلان ثابت (Static Ad) مجرّبة عند براندات عالمية، مع شرح ليش تشتغل وكيف تطبقها على متجرك في السعودية والخليج، وبرومبت ذكاء اصطناعي لكل فكرة.",
    targetKeyword: "امثلة اعلانات ثابتة",
    secondaryKeywords: [
      "static ads",
      "تصاميم اعلانات سوشيال ميديا",
      "اعلانات صور ميتا",
      "افكار اعلانات للمتاجر",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-26",
    updated: "2026-11-26",
    readMinutes: 9,
  },
  {
    slug: "ai-static-ads-in-one-hour",
    title:
      "كيف أصمم إعلانات لمتجري بالذكاء الاصطناعي بدون مصمم؟ 20 إعلان في ساعة مع البرومبتات",
    seoTitle:
      "كيف أصمم إعلانات لمتجري بالذكاء الاصطناعي بدون مصمم؟ برومبتات جاهزة لمتاجر الخليج",
    description:
      "كيف تطلع 20 نسخة إعلان ثابت لمتجرك في ساعة باستخدام الذكاء الاصطناعي: 5 زوايا × 4 نسخ، برومبتات جاهزة، وأمثلة من Pinterest، وكيف تختبرها في ميتا بدون ما تحرق الميزانية.",
    targetKeyword: "تصميم اعلانات بالذكاء الاصطناعي",
    secondaryKeywords: [
      "برومبت تصميم اعلان",
      "AI static ads",
      "اعلانات ميتا بالذكاء الاصطناعي",
      "تصميم اعلانات للمتاجر",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-26",
    updated: "2026-11-26",
    readMinutes: 8,
  },
  {
    slug: "static-vs-video-ads-saudi",
    title:
      "إعلان صورة ولا فيديو: أيهم أفضل لمتجري في السعودية والخليج على ميتا وتيك توك وسناب؟",
    seoTitle:
      "إعلان صورة ولا فيديو؟ أيهم أفضل لمتجر في السعودية والخليج (ميتا، تيك توك، سناب)",
    description:
      "تحتار بين إعلان الصورة (Static) وإعلان الفيديو لمتجرك في السعودية والخليج؟ متى يكسب كل واحد، وكيف تختبرهم بدون ما تحرق الميزانية، وأي منصة تناسب أي نوع.",
    targetKeyword: "اعلان صورة ولا فيديو",
    secondaryKeywords: [
      "static ads vs video ads",
      "افضل نوع اعلان للمتجر",
      "اعلانات فيديو للمتاجر السعودية",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-26",
    updated: "2026-11-26",
    readMinutes: 7,
  },
  {
    slug: "gen-z-ads-saudi-gulf",
    title:
      "كيف أعلن لجيل Z في السعودية والخليج؟ وش اللي يخليهم يشترون من إعلان على تيك توك وسناب وإنستغرام",
    seoTitle:
      "كيف أعلن لجيل Z في السعودية والخليج؟ دليل عملي للمتاجر على تيك توك وسناب وإنستغرام",
    description:
      "تبي توصل لجيل Z في السعودية والخليج؟ وش نوع الإعلان اللي يوقفهم، وكيف تكتب لهم، وأي منصة تبدأ فيها، وكيف تقيس إذا الإعلان جاب مبيعات فعلًا مو بس مشاهدات.",
    targetKeyword: "اعلانات جيل z السعودية",
    secondaryKeywords: [
      "التسويق لجيل زد",
      "اعلانات تيك توك للشباب",
      "كيف اسوق لجيل z",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-26",
    updated: "2026-11-26",
    readMinutes: 7,
  },
  {
    slug: "static-ad-mistakes-saudi",
    title:
      "ليش إعلان الصورة حقي ما يبيع؟ أشهر أخطاء الإعلانات الثابتة اللي تحرق ميزانية المتاجر في السعودية والخليج",
    seoTitle:
      "ليش إعلان الصورة ما يبيع؟ أخطاء الإعلانات الثابتة اللي تحرق ميزانية متجرك في السعودية والخليج",
    description:
      "إعلانك الثابت ياخذ ظهور وما يجيب طلبات؟ هذي أشهر الأخطاء في تصميم وكتابة واختبار إعلانات الصور للمتاجر في السعودية والخليج، وكيف تصلح كل واحد خطوة بخطوة.",
    targetKeyword: "ليش الاعلان ما يبيع",
    secondaryKeywords: [
      "اخطاء الاعلانات الممولة",
      "اعلان صورة بدون مبيعات",
      "تصميم اعلان ممول للمتجر",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-27",
    updated: "2026-11-27",
    readMinutes: 7,
  },
  {
    slug: "competitor-ads-research-saudi",
    title:
      "كيف أشوف إعلانات المنافسين في السعودية والخليج وأحللها بالذكاء الاصطناعي في 15 دقيقة؟",
    seoTitle:
      "كيف أشوف إعلانات المنافسين في السعودية؟ مكتبة إعلانات ميتا + Pinterest + الذكاء الاصطناعي",
    description:
      "طريقة عملية تشوف فيها إعلانات منافسيك في السعودية والخليج من مكتبة إعلانات ميتا، وتجمع أفكار من Pinterest، وتحللها بالذكاء الاصطناعي عشان تطلع بزوايا إعلان جديدة لمتجرك.",
    targetKeyword: "كيف اشوف اعلانات المنافسين",
    secondaryKeywords: [
      "مكتبة اعلانات ميتا",
      "meta ad library السعودية",
      "تحليل اعلانات المنافسين",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-27",
    updated: "2026-11-27",
    readMinutes: 7,
  },
  {
    slug: "ai-ugc-ads-gulf",
    title:
      "هل إعلانات UGC بالذكاء الاصطناعي تنفع لمتجري في السعودية والخليج؟ وكيف أسويها بدون ما تبان مزيفة؟",
    seoTitle:
      "إعلانات UGC بالذكاء الاصطناعي لمتاجر السعودية والخليج: متى تنفع وكيف تسويها صح",
    description:
      "تفكر تسوي إعلانات UGC بالذكاء الاصطناعي بدل صناع المحتوى؟ متى تنفع لمتجرك في السعودية والخليج، ومتى تضرك، وكيف تكتب السكربت وتختار الأداة وتلتزم بسياسات المنصات.",
    targetKeyword: "اعلانات ugc بالذكاء الاصطناعي",
    secondaryKeywords: [
      "AI UGC ads",
      "محتوى UGC للمتاجر",
      "اعلانات صناع محتوى بالذكاء الاصطناعي",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-28",
    updated: "2026-11-28",
    readMinutes: 7,
  },
  {
    slug: "ramadan-ads-prep-saudi",
    title:
      "متى أبدأ أجهز إعلانات رمضان لمتجري في السعودية والخليج؟ وش أسوي قبل الموسم بشهر",
    seoTitle:
      "متى أبدأ تجهيز إعلانات رمضان لمتجري في السعودية والخليج؟ خطة قبل الموسم",
    description:
      "رمضان من أقوى مواسم البيع في السعودية والخليج، بس اللي يبدأ متأخر يدفع أكثر. متى تبدأ التجهيز، وش تجهز من إعلانات وعروض وقياس، وكيف توزع الميزانية قبل وخلال العشر الأواخر والعيد.",
    targetKeyword: "اعلانات رمضان للمتاجر",
    secondaryKeywords: [
      "تجهيز حملات رمضان",
      "تسويق رمضان السعودية",
      "عروض رمضان للمتاجر",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-28",
    updated: "2026-11-28",
    readMinutes: 7,
  },
  {
    slug: "google-vs-meta-ads-saudi",
    title:
      "إعلانات جوجل ولا ميتا: أيهم أفضل لمتجري أو عيادتي في السعودية والخليج؟ وكيف أقسم الميزانية بينهم",
    seoTitle:
      "إعلانات جوجل أو ميتا: أيهم أفضل لمتجرك أو عيادتك في السعودية والخليج؟",
    description:
      "محتار بين إعلانات جوجل وإعلانات ميتا (انستقرام وفيسبوك)؟ الفرق بينهم، متى تختار كل وحدة لمتجر أو عيادة في السعودية والخليج، وكيف تقسم الميزانية وتقيس النتيجة الحقيقية.",
    targetKeyword: "اعلانات جوجل ام ميتا",
    secondaryKeywords: [
      "الفرق بين اعلانات جوجل وفيسبوك",
      "افضل منصة اعلانات في السعودية",
      "جوجل ادز ولا انستقرام",
    ],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-11-29",
    updated: "2026-11-29",
    readMinutes: 7,
  },
  {
    slug: "meta-ad-account-disabled-saudi",
    title:
      "ليش انقفل حساب إعلانات ميتا عندي في السعودية والخليج؟ وكيف أرجعه وأحمي حسابي الجاي",
    seoTitle:
      "حساب إعلانات ميتا انقفل؟ الأسباب وطريقة الاستئناف لمتاجر السعودية والخليج",
    description:
      "انقفل حساب إعلانات فيسبوك وانستقرام فجأة؟ أشهر الأسباب عند متاجر السعودية والخليج، كيف تقدم طلب مراجعة صح، ووش تسوي عشان ما يتكرر وما تخسر شغلك كله في حساب واحد.",
    targetKeyword: "حساب اعلانات فيسبوك مقفول",
    secondaryKeywords: [
      "تعطيل حساب اعلانات ميتا",
      "استرجاع حساب اعلانات انستقرام",
      "ad account disabled",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-29",
    updated: "2026-11-29",
    readMinutes: 7,
  },
  {
    slug: "hire-media-buyer-saudi",
    title:
      "كيف أختار مختص إعلانات (ميديا باير) لمتجري في السعودية والخليج؟ وش الأسئلة اللي أسألها قبل ما أدفع",
    seoTitle:
      "كيف تختار مختص إعلانات ممولة (ميديا باير) في السعودية والخليج: أسئلة قبل التعاقد",
    description:
      "تدور مختص إعلانات ممولة أو ميديا باير لمتجرك أو عيادتك في السعودية والخليج؟ وش تسأله قبل ما تدفع، وش العلامات اللي تحذرك، وكيف تتأكد إن نتائجه حقيقية مو أرقام لوحة إعلانات.",
    targetKeyword: "مختص اعلانات ممولة",
    secondaryKeywords: [
      "ميديا باير السعودية",
      "كيف اختار مسوق اعلانات",
      "مدير حملات اعلانية",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 7,
  },
  {
    slug: "snapchat-vs-tiktok-ads-saudi",
    title:
      "إعلانات سناب شات ولا تيك توك: أيهم أفضل لمتجري في السعودية والخليج؟ ومتى أختار كل وحدة",
    seoTitle:
      "سناب شات أو تيك توك: أي منصة إعلانات أفضل لمتجرك في السعودية والخليج؟",
    description:
      "محتار بين إعلانات سناب شات وتيك توك لمتجرك في السعودية والخليج؟ الفرق بين المنصتين، نوع المحتوى اللي ينجح في كل وحدة، متى تختار كل منصة، وكيف تختبرهم بدون ما تضيع الميزانية.",
    targetKeyword: "اعلانات سناب ام تيك توك",
    secondaryKeywords: [
      "الفرق بين اعلانات سناب وتيك توك",
      "افضل منصة اعلانات للمتاجر في السعودية",
      "اعلانات تيك توك للمتاجر",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 7,
  },
  {
    slug: "ad-creative-fatigue-saudi",
    title:
      "متى أغير إعلاناتي؟ كيف أعرف إن الإعلان تعب في ميتا وتيك توك لمتجري في السعودية والخليج",
    seoTitle:
      "متى تغير إعلاناتك؟ علامات تعب الإعلان (Creative Fatigue) لمتاجر السعودية والخليج",
    description:
      "إعلانك كان يبيع وفجأة غلي وقلت الطلبات؟ كيف تعرف إن الإعلان تعب في ميتا أو تيك توك أو سناب، ومتى تغيره، وكيف تجهز إعلانات جديدة قبل ما تنهار النتائج في متجرك بالسعودية أو الخليج.",
    targetKeyword: "متى اغير الاعلان",
    secondaryKeywords: [
      "تعب الاعلان creative fatigue",
      "الاعلان وقف يبيع",
      "تجديد الاعلانات للمتاجر",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 6,
  },
  {
    slug: "expand-ads-to-gcc",
    title:
      "كيف أوسع إعلانات متجري من السعودية للكويت والإمارات وقطر وباقي الخليج؟ وش أجهز قبل ما أصرف",
    seoTitle:
      "توسيع إعلانات متجرك من السعودية لباقي الخليج: الكويت والإمارات وقطر والبحرين وعمان",
    description:
      "متجرك يبيع في السعودية وتبي تفتح الكويت والإمارات وقطر والبحرين وعمان؟ وش تجهز في الشحن والأسعار والدفع قبل الإعلان، وكيف تقسم الحملات حسب الدولة، وكيف تعرف إن التوسع مربح فعلًا.",
    targetKeyword: "اعلانات المتجر في الخليج",
    secondaryKeywords: [
      "التوسع للكويت والامارات",
      "اعلانات ممولة الكويت",
      "اعلانات ممولة الامارات",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 7,
  },
  {
    slug: "founding-day-ads-saudi",
    title: "كيف أجهز إعلانات يوم التأسيس لمتجري في السعودية؟ ومتى أبدأ وش أعرض",
    seoTitle: "إعلانات يوم التأسيس السعودي لمتجرك: متى تبدأ ووش تعرض وكيف تقيس",
    description:
      "يوم التأسيس السعودي في 22 فبراير موسم قصير بس قوي للمتاجر. متى تبدأ تجهيز الإعلانات، وش نوع العروض والمحتوى اللي يناسب المناسبة، وكيف تتجنب الأخطاء اللي تضيع الميزانية.",
    targetKeyword: "اعلانات يوم التأسيس",
    secondaryKeywords: [
      "عروض يوم التأسيس للمتاجر",
      "تسويق يوم التأسيس",
      "حملات يوم التأسيس",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-11-30",
    updated: "2026-11-30",
    readMinutes: 6,
  },
  {
    slug: "retargeting-ads-saudi",
    title:
      "كيف أسوي إعادة استهداف (ريتارجتنق) للي زاروا متجري أو تركوا السلة في السعودية والخليج؟ وكم أصرف عليها",
    seoTitle:
      "إعادة الاستهداف (Retargeting) لمتاجر السعودية والخليج: لمين، بكم، وبأي إعلان",
    description:
      "زوار كثير يدخلون متجرك ويضيفون للسلة وما يشترون؟ كيف تسوي إعادة استهداف في ميتا وجوجل وسناب وتيك توك، مين تستهدف، كم من الميزانية تحط عليها، ووش تعرض لهم عشان يرجعون ويكملون الطلب.",
    targetKeyword: "اعادة الاستهداف",
    secondaryKeywords: [
      "ريتارجتنق للمتاجر",
      "استهداف اللي تركوا السلة",
      "اعلانات اعادة الاستهداف ميتا",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMinutes: 6,
  },
  {
    slug: "google-ads-negative-keywords-saudi",
    title:
      "ليش Google Ads يصرف ميزانيتي على كلمات ما لها علاقة بنشاطي في السعودية والخليج؟ وكيف أوقف الهدر بالكلمات السلبية",
    seoTitle:
      "الكلمات السلبية في Google Ads: كيف توقف هدر الميزانية على بحث ما يخصك في السعودية والخليج",
    description:
      "تفتح تقرير مصطلحات البحث وتلقى إعلانك ظهر لكلمات بعيدة عن نشاطك؟ ليش يصير هذا في Google Ads، كيف تقرأ مصطلحات البحث، وكيف تبني قائمة كلمات سلبية تحمي ميزانية متجرك أو عيادتك في السعودية والخليج.",
    targetKeyword: "الكلمات السلبية في جوجل ادز",
    secondaryKeywords: [
      "مصطلحات البحث جوجل ادز",
      "هدر ميزانية جوجل ادز",
      "انواع مطابقة الكلمات",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMinutes: 6,
  },
  {
    slug: "meta-advantage-plus-sales-saudi",
    title:
      "هل أستخدم حملات Advantage+ للمبيعات في ميتا لمتجري في السعودية والخليج؟ ومتى تنفع ومتى تخرب",
    seoTitle:
      "حملات Advantage+ للمبيعات في ميتا: متى تنفع متجرك في السعودية والخليج ومتى لا",
    description:
      "ميتا تدفعك لحملات Advantage+ للمبيعات وتقول إنها أذكى. متى تنفع متجرك في السعودية والخليج، وش تحتاج قبل ما تشغلها، وكيف تتأكد إنها تجيب عملاء جدد مو بس نفس اللي كانوا بيشترون.",
    targetKeyword: "حملات advantage+ ميتا",
    secondaryKeywords: [
      "advantage plus shopping",
      "حملات المبيعات ميتا للمتاجر",
      "اعلانات ميتا التلقائية",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMinutes: 6,
  },
  {
    slug: "ai-marketing-team-saudi",
    title:
      "كيف أبني فريق تسويق بالذكاء الاصطناعي لمتجري أو شركتي في السعودية والخليج؟ الأدوار الثمانية وكيف تشتغل",
    seoTitle:
      "فريق تسويق بالذكاء الاصطناعي في السعودية والخليج: 8 أدوار من البحث للنشر",
    description:
      "كيف تبني فريق تسويق بالذكاء الاصطناعي يشتغل من بحث السوق لخطة المحتوى والكتابة وفحص الجودة والنشر وتنبيهات الإعلانات، وما ينزل شي بدون موافقتك. مع دليل مجاني فيه 20 برومبت جاهز.",
    targetKeyword: "فريق تسويق بالذكاء الاصطناعي",
    secondaryKeywords: [
      "أتمتة التسويق بالذكاء الاصطناعي",
      "أتمتة المحتوى السعودية",
      "برومبتات تسويق",
    ],
    category: "strategy",
    service: "ai-marketing-automation",
    cta: "whatsapp",
    published: "2026-12-02",
    updated: "2026-12-02",
    readMinutes: 7,
  },
  {
    slug: "read-monthly-ads-report-saudi",
    title:
      "كيف أقرأ تقرير الإعلانات الشهري من المسوق أو الوكالة في السعودية والخليج؟ وش الأرقام اللي لازم أسأل عنها",
    seoTitle:
      "كيف تقرأ تقرير الإعلانات الشهري من المسوق: الأرقام المهمة وأسئلة لازم تسألها (السعودية والخليج)",
    description:
      "يجيك تقرير شهري فيه نقرات وظهور وROAS وما تعرف هل الشغل ماشي صح؟ كيف تقرأ تقرير الإعلانات من المسوق أو الوكالة في السعودية والخليج، وش الأرقام اللي تهم فعلًا، وكيف تطابقها مع طلبات متجرك أو عملاء عيادتك.",
    targetKeyword: "تقرير الاعلانات الشهري",
    secondaryKeywords: [
      "كيف اقرا تقرير الاعلانات",
      "تقرير الوكالة التسويقية",
      "مؤشرات اداء الاعلانات",
    ],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-12-02",
    updated: "2026-12-02",
    readMinutes: 6,
  },
  {
    slug: "youtube-ads-saudi",
    title:
      "هل إعلانات يوتيوب تنفع متجري أو نشاطي في السعودية والخليج؟ وكيف أبدأها بدون ما أضيع الميزانية",
    seoTitle:
      "إعلانات يوتيوب في السعودية والخليج: متى تنفع، أنواعها، وكيف تبدأ بدون هدر",
    description:
      "تفكر تعلن في يوتيوب لمتجرك أو عيادتك في السعودية أو الخليج؟ متى تنفع إعلانات يوتيوب ومتى لا، وش أنواعها، وكيف تجهز فيديو يشد من أول ثواني، وكيف تقيس إذا جابت عملاء فعلًا مو بس مشاهدات.",
    targetKeyword: "اعلانات يوتيوب السعودية",
    secondaryKeywords: [
      "اعلانات يوتيوب للمتاجر",
      "كيف اعلن في يوتيوب",
      "تكلفة اعلانات يوتيوب",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-12-02",
    updated: "2026-12-02",
    readMinutes: 6,
  },
  {
    slug: "perfume-store-ads-saudi",
    title:
      "كيف أعلن لمتجر عطور في السعودية والخليج؟ وأي منصة تبيع العطور أكثر: سناب ولا ميتا ولا جوجل",
    seoTitle:
      "إعلانات متاجر العطور في السعودية والخليج: المنصة، الإعلان، والعروض اللي تبيع",
    description:
      "العطر منتج ما ينشم أونلاين، فكيف تقنع العميل يشتري من إعلان؟ دليل إعلانات متجر العطور في السعودية والخليج: أي منصة تبدأ فيها، وش يحط في الإعلان بدل الرائحة، وكيف تتعامل مع المواسم والعينات والهدايا.",
    targetKeyword: "اعلانات متجر عطور",
    secondaryKeywords: [
      "تسويق متجر عطور السعودية",
      "اعلانات العطور سناب",
      "كيف ابيع عطور اونلاين",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-02",
    updated: "2026-12-02",
    readMinutes: 6,
  },
  {
    slug: "clinic-booking-no-show-saudi",
    title:
      "ليش عملاء العيادة يتواصلون من الإعلان ويحجزون وما يحضرون في السعودية والخليج؟ وكيف أقلل الغياب",
    seoTitle:
      "عملاء العيادة يحجزون وما يحضرون: كيف تقلل الغياب من إعلانات العيادات في السعودية والخليج",
    description:
      "إعلانات العيادة تجيب محادثات وحجوزات، بس نص المواعيد ما يحضر؟ ليش يصير هذا في عيادات السعودية والخليج، كيف تعرف إذا المشكلة في الإعلان ولا في الاستقبال، وخطوات عملية تقلل الغياب وترفع الحضور.",
    targetKeyword: "عملاء العيادة ما يحضرون",
    secondaryKeywords: [
      "تقليل الغياب عن المواعيد",
      "اعلانات العيادات حجوزات",
      "تسويق العيادات السعودية",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "meta-lookalike-audience-saudi",
    title:
      "هل الجمهور المشابه (Lookalike) في ميتا لسه ينفع لمتجري في السعودية والخليج؟ وكيف أسويه صح",
    seoTitle:
      "الجمهور المشابه Lookalike في ميتا: هل لسه ينفع وكيف تسويه لمتجرك في السعودية والخليج",
    description:
      "الجمهور المشابه كان أقوى أداة في ميتا، والحين الكل يقول الاستهداف الواسع أفضل. متى ينفع Lookalike لمتجرك في السعودية والخليج، وش أفضل مصدر تبنيه منه، وكيف تختبره ضد الاستهداف الواسع بطريقة عادلة.",
    targetKeyword: "الجمهور المشابه ميتا",
    secondaryKeywords: [
      "lookalike audience",
      "استهداف الجمهور المشابه",
      "الاستهداف الواسع ميتا",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "linkedin-ads-saudi-b2b",
    title:
      "هل إعلانات لينكدإن تنفع الشركات اللي تبيع لشركات (B2B) في السعودية والخليج؟ ومتى تكون أغلى من اللازم",
    seoTitle:
      "إعلانات لينكدإن لشركات B2B في السعودية والخليج: متى تنفع، الاستهداف، وكيف تقيس",
    description:
      "تبيع خدمة أو برنامج لشركات في السعودية أو الخليج وتفكر في إعلانات لينكدإن؟ متى تستاهل تكلفتها، كيف تستهدف حسب المسمى الوظيفي والشركة، وش تعرض بدل «احجز عرض توضيحي»، وكيف تقيس العملاء الحقيقيين مو النماذج.",
    targetKeyword: "اعلانات لينكدان السعودية",
    secondaryKeywords: [
      "تسويق b2b السعودية",
      "اعلانات لينكد ان للشركات",
      "جلب عملاء شركات",
    ],
    category: "strategy",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "customer-acquisition-cost-saudi",
    coverStyle: "editorial-v2",
    coverTheme: "ink",
    coverIcon: "wallet",
    coverSubtitle: "افهم تكلفة الاستحواذ قبل ما توسّع إعلانك",
    coverRefreshed: "2026-12-04",
    coverTitle: "تكلفة العميل\nتاكل ربحك؟",
    title:
      "كيف أحسب تكلفة الاستحواذ على العميل (CAC) لمتجري في السعودية وأعرف هل الإعلانات مربحة؟",
    seoTitle: "تكلفة الاستحواذ تاكل ربحك؟ احسب CAC لمتجرك في السعودية",
    description:
      "عملاء جدد وربح أقل؟ احسب تكلفة الاستحواذ على العميل لمتجرك في السعودية بعد الإعلانات والإدارة والتصاميم. وحدد كم تقدر تدفع قبل ما تزيد الميزانية.",
    targetKeyword: "تكلفة الاستحواذ على العميل في السعودية",
    secondaryKeywords: [
      "حساب CAC للمتاجر الإلكترونية",
      "الفرق بين CAC وتكلفة الشراء",
      "تكلفة اكتساب العميل الجديد",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "increase-average-order-value-saudi",
    coverStyle: "editorial-v2",
    coverTheme: "cobalt",
    coverIcon: "basket",
    coverSubtitle: "كبّر قيمة السلة مع الحفاظ على الهامش",
    coverRefreshed: "2026-12-04",
    coverTitle: "السلة صغيرة\nوالإعلان مكلف؟",
    title:
      "كيف أرفع متوسط قيمة الطلب في متجري على سلة أو زد في السعودية بدون ما أرفع الأسعار؟",
    seoTitle: "السلة صغيرة والإعلان مكلف؟ ارفع متوسط الطلب في السعودية",
    description:
      "السلة صغيرة والإعلان مكلف؟ تعلّم كيف ترفع متوسط قيمة الطلب لمتجرك السعودي بالباقات والإضافات المناسبة. وافحص هامش الطلب قبل تقديم شحن مجاني أو خصم جديد.",
    targetKeyword: "رفع متوسط قيمة الطلب",
    secondaryKeywords: [
      "متوسط الطلب في سلة",
      "زيادة قيمة السلة",
      "باقات المنتجات للمتاجر السعودية",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "whatsapp-abandoned-cart-recovery-saudi",
    coverStyle: "editorial-v2",
    coverTheme: "paper",
    coverIcon: "message",
    coverSubtitle: "ساعد العميل يرجع بدون رسائل مزعجة",
    coverRefreshed: "2026-12-04",
    coverTitle: "السلة متروكة\nوالعميل متردد؟",
    title:
      "كيف أسترجع السلات المتروكة بالواتساب لمتجري في السعودية بدون ما أزعج العميل أو أوزع خصومات؟",
    seoTitle: "السلات المتروكة تضيع مبيعاتك؟ استرجاعها بالواتساب في السعودية",
    description:
      "السلات المتروكة تضيع مبيعاتك؟ جهز رسائل واتساب واضحة لمتجرك السعودي تعالج التردد وتحترم موافقة العميل. وافحص رابط السلة وإيقاف التذكير بعد الشراء قبل تشغيل الأتمتة.",
    targetKeyword: "استرجاع السلات المتروكة بالواتساب",
    secondaryKeywords: [
      "رسائل السلات المتروكة سلة",
      "تذكير السلة واتساب",
      "استعادة السلات المتروكة السعودية",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "best-ad-schedule-saudi",
    coverStyle: "editorial-v2",
    coverTheme: "sand",
    coverIcon: "clock",
    coverSubtitle: "اختبر التوقيت من طلبات متجرك الفعلية",
    coverRefreshed: "2026-12-04",
    coverTitle: "تصرف بوقت غلط؟\nافحص جدول إعلانك",
    title:
      "وش أفضل وقت لتشغيل إعلانات متجري في السعودية، وكيف أعرف إذا جدولة الإعلانات توفر أو تضيع مبيعات؟",
    seoTitle: "تصرف بوقت غلط؟ اختبر أفضل وقت للإعلانات في السعودية",
    description:
      "تصرف بوقت غلط؟ اعرف كيف تختبر توقيت إعلانات متجرك السعودي من الطلبات وتوفر الخدمة. افصل وقت النقرة عن وقت الشراء قبل ما توقف ساعات كاملة من الحملة.",
    targetKeyword: "أفضل وقت للإعلانات في السعودية",
    secondaryKeywords: [
      "جدولة الإعلانات",
      "توقيت إعلانات ميتا",
      "أفضل وقت لإعلانات المتاجر",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "product-page-for-ads-saudi",
    coverStyle: "editorial-v2",
    coverTheme: "cobalt",
    coverIcon: "page",
    coverSubtitle: "خل الصفحة تكمل الوعد اللي في الإعلان",
    coverRefreshed: "2026-12-04",
    coverTitle: "الإعلان يجيب زيارات\nوالصفحة ما تقنع؟",
    title:
      "كيف أسوي صفحة منتج تقنع الزائر اللي جاء من الإعلان ويكمل شراءه من متجري في السعودية؟",
    seoTitle: "زيارات إعلانك تروح؟ جهز صفحة منتج تبيع في السعودية",
    description:
      "زيارات إعلانك تروح؟ افحص صفحة المنتج في متجرك السعودي من الجوال: الوعد، الصور، الخيارات، والتوصيل. أصلح سبب تردد المشتري قبل ما ترفع ميزانية الإعلان.",
    targetKeyword: "صفحة منتج تبيع",
    secondaryKeywords: [
      "تحسين صفحة المنتج",
      "صفحة هبوط إعلانات المتجر",
      "رفع تحويل المتجر السعودي",
    ],
    category: "strategy",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "furniture-store-ads-saudi",
    coverTitle: "يعجبهم الأثاث\nوما يشترون؟",
    title:
      "كيف أعلن لمتجر أثاث ومفروشات في السعودية إذا المنتج غالي والعميل يسأل ويطول قبل ما يشتري؟",
    seoTitle: "الأثاث غالي والبيع بطيء؟ إعلانات الأثاث في السعودية",
    description:
      "الأثاث يعجبهم وما يشترون؟ جهز إعلانات متجر الأثاث السعودي حول المقاس والخامة والتوصيل. واعرف متى توجه العميل للشراء أو استشارة تساعده يحسم اختياره.",
    targetKeyword: "إعلانات متجر أثاث في السعودية",
    secondaryKeywords: [
      "تسويق الأثاث والمفروشات",
      "إعلانات الأثاث على ميتا",
      "زيادة مبيعات متجر الأثاث",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "gifts-flowers-ads-saudi",
    coverTitle: "الهدية تعجبهم\nوالتوصيل يضيّعها؟",
    title:
      "كيف أعلن لمتجر هدايا وورد في السعودية وأستغل المناسبات بدون ما تضيع الطلبات بسبب التوصيل والتجهيز؟",
    seoTitle: "الورد يعجبهم والطلب يضيع؟ إعلانات الهدايا في السعودية",
    description:
      "الهدية تعجبهم والطلب يضيع؟ جهز إعلانات الورد والهدايا في السعودية حول المناسبة ونطاق التوصيل والموعد. وخطط للمخزون والتخصيص قبل زيادة الطلب في الموسم.",
    targetKeyword: "إعلانات متجر هدايا وورد في السعودية",
    secondaryKeywords: [
      "تسويق محلات الورد",
      "إعلانات الهدايا والمناسبات",
      "زيادة طلبات متجر هدايا سعودي",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "menswear-store-ads-saudi",
    coverTitle: "الثوب يعجبهم\nوالمقاس يوقفهم؟",
    title:
      "كيف أعلن لمتجر ثياب وأشمغة وملابس رجالية في السعودية وأجيب طلبات مناسبة بدل أسئلة ومرتجعات؟",
    seoTitle: "المقاس يوقف الطلب؟ إعلانات الثياب والملابس الرجالية بالسعودية",
    description:
      "الثوب يعجبهم والمقاس يوقفهم؟ جهز إعلانات الملابس الرجالية لمتجرك السعودي بصور الخامة والقصّة والمقاسات. ووضح خيارات الشراء والتوصيل لتقليل الطلبات غير المناسبة.",
    targetKeyword: "إعلانات متجر ملابس رجالية في السعودية",
    secondaryKeywords: [
      "تسويق متجر ثياب",
      "إعلانات الأشمغة",
      "زيادة مبيعات الملابس الرجالية",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "specialty-coffee-store-ads-saudi",
    coverTitle: "يشتري القهوة\nوما يرجع يطلب؟",
    title:
      "كيف أعلن لمتجر قهوة مختصة في السعودية وأساعد العميل يختار محصولًا يناسبه ويرجع يشتري؟",
    seoTitle: "يشتري القهوة ويختفي؟ إعلانات متجر قهوة مختصة بالسعودية",
    description:
      "يشتري القهوة ويختفي؟ جهز إعلانات متجر القهوة المختصة السعودي حسب الذائقة وطريقة التحضير. واربط أول طلب بتجربة واضحة وتذكير إعادة شراء مناسب بدل خصم مستمر.",
    targetKeyword: "إعلانات متجر قهوة مختصة في السعودية",
    secondaryKeywords: [
      "تسويق متجر بن",
      "زيادة مبيعات القهوة المختصة",
      "تكرار شراء القهوة",
    ],
    category: "meta-ads",
    service: "meta-ads",
    cta: "whatsapp",
    published: "2026-12-03",
    updated: "2026-12-03",
    readMinutes: 6,
  },
  {
    slug: "google-tag-manager-salla-zid",
    title:
      "كيف أربط Google Tag Manager بمتجري على سلة أو زد في السعودية؟ ومتى أحتاجه أصلًا",
    seoTitle:
      "ربط Google Tag Manager بمتجر سلة أو زد: متى تحتاجه وكيف تتجنب تكرار التتبع",
    coverTitle: "التتبع مكرر\nأو ناقص؟",
    description:
      "تفكر تستخدم Google Tag Manager في متجرك على سلة أو زد؟ متى تحتاجه ومتى يكفي الربط الجاهز، كيف تتجنب تكرار أحداث الشراء، وكيف تتأكد إن التتبع شغال صح قبل ما تصرف على الإعلانات في السعودية والخليج.",
    targetKeyword: "ربط جوجل تاق مانجر بسلة",
    secondaryKeywords: [
      "google tag manager سلة",
      "تاق مانجر زد",
      "تتبع المتجر جوجل",
    ],
    category: "tracking",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-12-04",
    updated: "2026-12-04",
    readMinutes: 6,
  },
  {
    slug: "google-ads-call-tracking-saudi",
    title:
      "كيف أتتبع المكالمات اللي تجي من إعلانات جوجل لعيادتي أو شركتي في السعودية والخليج؟",
    seoTitle:
      "تتبع المكالمات من Google Ads للعيادات والشركات في السعودية والخليج",
    coverTitle: "المكالمات تجي\nوما تنحسب؟",
    description:
      "إعلانات جوجل تجيب اتصالات لعيادتك أو شركتك بس ما تعرف أي حملة جابتها؟ كيف تتبع المكالمات في Google Ads في السعودية والخليج، الفرق بين أنواع تتبع الاتصال، وكيف تحسب المكالمة اللي تستاهل بدل كل رنة.",
    targetKeyword: "تتبع المكالمات جوجل ادز",
    secondaryKeywords: [
      "اعلانات الاتصال جوجل",
      "call tracking السعودية",
      "قياس المكالمات من الاعلانات",
    ],
    category: "tracking",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-12-04",
    updated: "2026-12-04",
    readMinutes: 6,
  },
  {
    slug: "dental-clinic-ads-saudi",
    title:
      "كيف أسوي إعلانات لعيادة أسنان في الرياض أو جدة أو باقي الخليج وتجيب مرضى فعلًا؟",
    seoTitle:
      "إعلانات عيادات الأسنان في الرياض وجدة والخليج: جوجل ولا ميتا وكيف تجيب حجوزات",
    coverTitle: "عيادة أسنان\nبدون حجوزات؟",
    description:
      "عيادة أسنان في الرياض أو جدة أو الخليج وتبي حجوزات من الإعلانات؟ أي منصة تبدأ فيها، كيف تكتب إعلان يحترم سياسات الإعلانات الطبية، وش الخدمات اللي تعلن عنها أول، وكيف تقيس الحجز الحقيقي مو بس الاتصال.",
    targetKeyword: "اعلانات عيادة اسنان",
    secondaryKeywords: [
      "تسويق عيادة اسنان الرياض",
      "اعلانات عيادات الاسنان جدة",
      "جلب مرضى لعيادة اسنان",
    ],
    category: "google-ads",
    service: "google-ads",
    cta: "whatsapp",
    published: "2026-12-04",
    updated: "2026-12-04",
    readMinutes: 6,
  },
].map((a) => ({
  ...a,
  cover: {
    src: `blog/covers/${a.slug}.webp`,
    width: 1200,
    height: 630,
    alt: `غلاف مقال «${a.title}» من مختبر النمو، بقلم سيف الشرفا`,
  },
}));

export const articleSlugs = articles.map((a) => a.slug);

export function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}
