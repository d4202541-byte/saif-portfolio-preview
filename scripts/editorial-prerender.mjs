import fs from "node:fs";
import {
  render,
  platforms,
  articles,
  blog,
  categories,
  articleData,
  automation,
  videoPage,
  servicePages,
  cityPages,
  industryPages,
  workPage,
  hiddenFromSearch,
  mergedInto,
} from "../.ssr/entry-server.js";
const base = process.env.VITE_BASE_PATH || "/";
const template = fs.readFileSync("dist/index.html", "utf8");
const preview = process.env.VITE_PREVIEW_MODE === "true";
if (preview && !process.env.VITE_PREVIEW_URL)
  throw new Error("VITE_PREVIEW_URL is required for previews.");
const origin = (
  preview
    ? process.env.VITE_PREVIEW_URL
    : process.env.VITE_SITE_URL || "https://saif-growth.com/"
).replace(/\/?$/, "/");
if (!/^https?:\/\//.test(origin)) throw new Error("Invalid site origin.");
const person = JSON.parse(fs.readFileSync("src/person.json", "utf8"));
const portfolio = Object.fromEntries(
  ["ar", "en"].map((l) => [
    l,
    JSON.parse(fs.readFileSync(`src/editorial/portfolio.${l}.json`, "utf8")),
  ]),
);
person.url = origin;
person.jobTitle = "Independent Meta Ads & Google Ads Specialist";
person.knowsAbout = [
  "Meta Ads",
  "Google Ads",
  "Paid acquisition",
  "Conversion tracking",
  "Google Analytics 4",
  "Google Tag Manager",
  "Meta Pixel and Conversions API",
];
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
// Articles hidden from search stay live but get noindex and leave the
// sitemap, RSS and llms.txt (see hiddenFromSearch in articles.meta.js).
const hidden = (route) => route.article && hiddenFromSearch.has(route.slug);
const listed = articles.filter((a) => !hiddenFromSearch.has(a.slug));
// Arabic is the default language at the site root; English lives under /en/.
const prefixFor = (lang) => (lang === "en" ? "en/" : "");
const routes = [];
for (const lang of ["ar", "en"]) {
  const prefix = prefixFor(lang);
  routes.push(
    { lang, page: "home", path: prefix, local: "" },
    { lang, page: "services", path: prefix + "services/", local: "services/" },
    { lang, page: "about", path: prefix + "about/", local: "about/" },
    { lang, page: "work", path: prefix + "work/", local: "work/" },
    {
      lang,
      page: "automation",
      path: prefix + "services/ai-marketing-automation/",
      local: "services/ai-marketing-automation/",
    },
  );
  for (const platform of platforms)
    routes.push({
      lang,
      page: "service",
      slug: platform.slug,
      path: prefix + "services/" + platform.slug + "/",
      local: "services/" + platform.slug + "/",
      platform,
    });
}
for (const slug of Object.keys(cityPages))
  routes.push({
    lang: "ar",
    page: "city",
    slug,
    path: slug + "/",
    local: slug + "/",
    arOnly: true,
    city: cityPages[slug].ar,
  });
for (const slug of Object.keys(industryPages))
  routes.push({
    lang: "ar",
    page: "industry",
    slug,
    path: "services/" + slug + "/",
    local: "services/" + slug + "/",
    arOnly: true,
    industry: industryPages[slug].ar,
  });
routes.push({
  lang: "ar",
  page: "video",
  path: "services/ai-video-motion/",
  local: "services/ai-video-motion/",
  arOnly: true,
});
routes.push({ lang: "ar", page: "blog", path: "blog/", arOnly: true });
for (const category of categories)
  routes.push({
    lang: "ar",
    page: "category",
    slug: category.slug,
    path: "blog/category/" + category.slug + "/",
    arOnly: true,
    category,
  });
for (const article of articles)
  routes.push({
    lang: "ar",
    page: "article",
    slug: article.slug,
    path: "blog/" + article.slug + "/",
    arOnly: true,
    article,
  });
const seo = {
  ar: {
    home: [
      "مسوق إلكتروني وإدارة إعلانات في السعودية | سيف الشرفا",
      "متخصص مستقل في إدارة إعلانات Google وMeta (فيسبوك وإنستغرام) للشركات والمتاجر في السعودية والخليج، مع قياس تحويلات موثوق ونتائج موثقة بلقطات.",
    ],
    about: [
      "عن سيف الشرفا: متخصص إعلانات Meta وGoogle Ads | سيف الشرفا",
      "سيف الشرفا متخصص مستقل في إدارة إعلانات Meta وGoogle وقياس التحويلات للشركات والمتاجر والعيادات في السعودية والخليج، بنتائج موثقة بلقطات.",
    ],
    services: [
      "خدمات التسويق الإلكتروني وإدارة الإعلانات في السعودية | سيف الشرفا",
      "فريق تسويق بالذكاء الاصطناعي، وإدارة إعلانات Google وMeta، وإعداد القياس، واستشارات للمتاجر والعيادات والشركات في السعودية والخليج. السعر حسب احتياجك.",
    ],
    video: [videoPage.seoTitle + " | سيف الشرفا", videoPage.description],
    automation: [
      "كيف تأتمت المحتوى والإعلانات بالذكاء الاصطناعي في الخليج؟",
      "أتمتة المحتوى والإعلانات بالذكاء الاصطناعي في السعودية والخليج بست خطوات: صوت براند بلهجة جمهورك، بحث وكتابة وفحص جودة، موافقتك قبل النشر، نشر مجدول، وتقارير ميتا وقوقل تلقائية.",
    ],
    "meta-ads":
      "إدارة إعلانات فيسبوك وإنستغرام في السعودية والخليج | سيف الشرفا",
    "google-ads": "خبير إعلانات جوجل في السعودية والخليج | سيف الشرفا",
    "snapchat-ads": "إعلانات سناب شات في السعودية: إدارة الحملات | سيف الشرفا",
  },
  en: {
    home: [
      "Saif Shorfa | Meta & Google Ads Specialist, Saudi Arabia & GCC",
      "Independent Meta Ads and Google Ads specialist for businesses and online stores in Saudi Arabia and the GCC, with reliable tracking and documented results.",
    ],
    about: [
      "About Saif Shorfa: Meta Ads & Google Ads Specialist",
      "Saif Shorfa is an independent Meta Ads and Google Ads specialist working with stores, clinics and businesses in Saudi Arabia and the GCC, with documented results.",
    ],
    services: [
      "AI Marketing & Paid Ads Services in Saudi Arabia | Saif Shorfa",
      "An AI marketing team, Google Ads and Meta Ads management, tracking setup and consultations for stores, clinics and businesses in Saudi Arabia and the GCC. Priced to your needs.",
    ],
    automation: [
      "How can GCC businesses automate content and ads with AI?",
      "Automate content and ads with AI in Saudi Arabia and the GCC in six steps: brand voice in your audience's dialect, research, writing and QA, your approval, scheduled publishing and automatic Meta and Google reports.",
    ],
    "meta-ads": "Meta Ads Management for Saudi & GCC Businesses | Saif Shorfa",
    "google-ads":
      "Google Ads Management for Saudi & GCC Businesses | Saif Shorfa",
    "snapchat-ads":
      "Snapchat Ads Management for Saudi & GCC Businesses | Saif Shorfa",
  },
};
function htmlFor(route) {
  const {
    lang,
    page,
    path,
    local = "",
    platform,
    article,
    category,
    city,
    industry,
  } = route;
  const data = article ? articleData(article.slug) : null;
  const ar = lang === "ar";
  // Keep the title tag within ~65 characters so Google shows it whole: the
  // brand suffix is added only when it still fits.
  const brandSuffix = ar ? " | سيف الشرفا" : " | Saif Shorfa";
  const withBrand = (text) =>
    (text + brandSuffix).length <= 65 ? text + brandSuffix : text;
  const title = article
    ? withBrand(article.seoTitle)
    : category
      ? (category.title + " | " + blog.name).length <= 65
        ? `${category.title} | ${blog.name}`
        : category.title
      : page === "blog"
        ? `${blog.name}: أدلة إعلانات Google وMeta والقياس | سيف الشرفا`
        : platform
          ? seo[lang][platform.slug]
          : city || industry
            ? withBrand((city || industry).seoTitle.replace(brandSuffix, ""))
            : page === "work"
              ? withBrand(workPage[lang].seoTitle)
              : page === "notfound"
                ? ar
                  ? "الصفحة غير موجودة | سيف الشرفا"
                  : "Page not found | Saif Shorfa"
                : seo[lang][page][0];
  const description = article
    ? article.description
    : category
      ? category.intro
      : page === "blog"
        ? blog.description
        : city?.description ||
          industry?.description ||
          (page === "work" && workPage[lang].description) ||
          platform?.[lang].description ||
          (seo[lang][page] || seo[lang].home)[1];
  let html = template
    .replace("<!--app-->", render(lang, page, route.slug || "", base))
    .replace(
      'lang="ar" dir="rtl"',
      `lang="${lang}" dir="${ar ? "rtl" : "ltr"}"`,
    )
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`);
  // LinkedIn (and some other scrapers) cannot read WebP, so share images use
  // the JPEG copies in blog/og/ (generated from blog/covers/*.webp).
  const shareImage = article
    ? article.cover.src
        .replace("blog/covers/", "blog/og/")
        .replace(/\.webp$/, ".jpg")
    : "brand/og-image.jpg";
  const metas = {
    description,
    "og:title": title,
    "og:description": description,
    "og:url": origin + path,
    "og:locale": ar ? "ar_SA" : "en_SA",
    "og:image": origin + shareImage,
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": origin + shareImage,
  };
  for (const [name, value] of Object.entries(metas)) {
    const type = name.startsWith("og:") ? "property" : "name";
    html = html.replace(
      new RegExp(`<meta ${type}="${name}"[^>]*>`),
      `<meta ${type}="${name}" content="${escape(value)}" />`,
    );
  }
  html = html.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${origin + path}" />`,
  );
  // Saudi Arabia is the target market: hreflang uses ar-SA / en-SA.
  // Arabic-only pages (articles, blog) declare themselves as ar-SA.
  html = html.replace(/<link rel="alternate" hreflang="[^"]*"[^>]*>\n?/g, "");
  if (page !== "notfound") {
    const alternates = route.arOnly
      ? [
          ["ar-SA", origin + path],
          ["x-default", origin + path],
        ]
      : [
          ["ar-SA", origin + local],
          ["en-SA", origin + "en/" + local],
          ["x-default", origin + local],
        ];
    html = html.replace(
      "</head>",
      alternates
        .map(
          ([code, href]) =>
            `<link rel="alternate" hreflang="${code}" href="${href}" />\n`,
        )
        .join("") + "</head>",
    );
  }
  if (article)
    html = html
      .replace(
        '<meta property="og:type" content="website" />',
        '<meta property="og:type" content="article" />',
      )
      .replace(
        "</head>",
        `<meta property="article:published_time" content="${article.published}T09:00:00+03:00" />\n<meta property="article:modified_time" content="${article.updated || article.published}T09:00:00+03:00" />\n<meta property="og:image:alt" content="${escape(article.cover.alt)}" />\n</head>`,
      );
  // One @graph per page. The same Person @id appears on every page so the
  // whole site reads as one person with a defined expertise.
  const personId = origin + "#saif";
  const websiteId = origin + "#website";
  const graph = [
    {
      ...person,
      "@context": undefined,
      "@id": personId,
      url: origin + "about/",
      image: origin + "brand/saif-portrait-current.webp",
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Saif Shorfa",
      url: origin,
      inLanguage: ["ar", "en"],
      publisher: { "@id": personId },
    },
  ];
  if (page === "home")
    graph.push({
      "@type": "ProfessionalService",
      name: "Saif Shorfa | Meta Ads & Google Ads",
      url: origin + path,
      description,
      image: origin + "brand/og-image.jpg",
      email: person.email,
      telephone: person.telephone,
      founder: { "@id": personId },
      areaServed: ["Saudi Arabia", "Riyadh", "Jeddah", "Dammam", "GCC"],
      knowsLanguage: ["ar", "en"],
      serviceType: [
        "Meta Ads management",
        "Google Ads management",
        "Conversion tracking",
      ],
    });
  if (page === "about")
    graph.push({
      "@type": "ProfilePage",
      url: origin + path,
      mainEntity: { "@id": personId },
      inLanguage: lang,
    });
  const faqPage = (faqs) => ({
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  });
  const gcc = [
    "Saudi Arabia",
    "Riyadh",
    "Jeddah",
    "Dammam",
    "Kuwait",
    "United Arab Emirates",
    "Qatar",
    "Bahrain",
    "Oman",
  ];
  if (platform) {
    const copy = servicePages[platform.slug][lang];
    graph.push({
      "@type": "Service",
      "@id": origin + "services/" + platform.slug + "/#service",
      name: copy.h1,
      serviceType: platform.name + " management",
      description,
      url: origin + path,
      provider: { "@id": personId },
      areaServed: gcc,
      availableLanguage: ["ar", "en"],
    });
    graph.push(faqPage(copy.faqs));
  }
  if (page === "video") {
    graph.push({
      "@type": "Service",
      "@id": origin + path + "#service",
      name: videoPage.seoTitle,
      serviceType: "AI video production and motion graphics",
      description,
      url: origin + path,
      provider: { "@id": personId },
      areaServed: gcc,
      availableLanguage: ["ar"],
    });
    graph.push(faqPage(videoPage.faqs));
  }
  if (city) {
    graph.push({
      "@type": "Service",
      "@id": origin + path + "#service",
      name: city.h1,
      serviceType: "Digital marketing and paid advertising management",
      description,
      url: origin + path,
      provider: { "@id": personId },
      areaServed: [
        { "@type": "City", name: city.cityName },
        { "@type": "Country", name: "Saudi Arabia" },
      ],
      availableLanguage: ["ar"],
    });
    graph.push(faqPage(city.faqs));
  }
  if (page === "work") {
    // Each case study is one list item that points at its section on the
    // page, so search engines and AI assistants can read the cases as a set.
    const copy = workPage[lang];
    const pageUrl = origin + path;
    const cases = [
      {
        id: "clinic-google",
        name: copy.clinicTitle,
        description: copy.clinicIntro,
        about: "Google Ads",
        url: copy.clinicArticle
          ? origin + "blog/" + copy.clinicArticle + "/"
          : pageUrl + "#clinic-google",
      },
      ...portfolio[lang].work.cases.map((c) => ({
        id: c.id,
        name: `${c.industry}: ${c.metric} ${c.metricLabel}`,
        description: [c.title || c.headline, c.secondaryMetric]
          .filter(Boolean)
          .join(" "),
        about: c.category.split("·")[0].trim(),
        url: pageUrl + "#" + c.id,
      })),
    ];
    graph.push({
      "@type": "CollectionPage",
      "@id": pageUrl + "#page",
      url: pageUrl,
      name: copy.h1,
      description,
      inLanguage: lang,
      isPartOf: { "@id": websiteId },
      author: { "@id": personId },
      mainEntity: {
        "@type": "ItemList",
        name: copy.h1,
        numberOfItems: cases.length,
        itemListElement: cases.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            "@id": pageUrl + "#" + c.id,
            name: c.name,
            description: c.description,
            url: c.url,
            about: c.about,
            inLanguage: lang,
            author: { "@id": personId },
          },
        })),
      },
    });
  }
  if (industry) {
    graph.push({
      "@type": "Service",
      "@id": origin + path + "#service",
      name: industry.h1,
      serviceType: industry.serviceType,
      description,
      url: origin + path,
      provider: { "@id": personId },
      audience: { "@type": "BusinessAudience", name: industry.audience },
      areaServed: gcc,
      availableLanguage: ["ar"],
    });
    graph.push(faqPage(industry.faqs));
  }
  if (page === "services") {
    const copy = servicePages.hub[lang];
    graph.push({
      "@type": "Service",
      "@id": origin + path + "#service",
      name: copy.h1,
      serviceType: "Paid advertising management",
      description,
      url: origin + path,
      provider: { "@id": personId },
      areaServed: gcc,
      availableLanguage: ["ar", "en"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: copy.h1,
        itemListElement: [
          ...platforms.map((p) => ({
            "@type": "Offer",
            itemOffered: {
              "@id": origin + "services/" + p.slug + "/#service",
            },
            url: origin + (ar ? "" : "en/") + "services/" + p.slug + "/",
          })),
          {
            "@type": "Offer",
            itemOffered: {
              "@id": origin + "services/ai-marketing-automation/#service",
            },
            url:
              origin + (ar ? "" : "en/") + "services/ai-marketing-automation/",
          },
        ],
      },
    });
    graph.push(faqPage(copy.faqs));
  }
  if (page === "automation") {
    const t = automation[lang];
    const serviceId = origin + "services/ai-marketing-automation/#service";
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      name: ar ? "فريق تسويق بالذكاء الاصطناعي" : "AI Marketing Team",
      serviceType: "AI marketing automation",
      description,
      url: origin + path,
      provider: { "@id": personId },
      areaServed: [
        "Saudi Arabia",
        "Kuwait",
        "United Arab Emirates",
        "Qatar",
        "Bahrain",
        "Oman",
      ],
      availableLanguage: ["ar", "en"],
      offers: {
        "@type": "Offer",
        name: t.custom.name,
        description: t.pricingA,
        availability: "https://schema.org/InStock",
      },
    });
    graph.push({
      "@type": "VideoObject",
      "@id": origin + "services/ai-marketing-automation/#video",
      name: ar
        ? "كيف يشتغل فريق التسويق بالذكاء الاصطناعي في دقيقة"
        : "How the AI Marketing Team works, in one minute",
      description: ar
        ? "جولة 60 ثانية: بحث وتحليل منافسين، كتابة بالخليجي والإنجليزي، فحص جودة، موافقة الإدارة، نشر تلقائي، وتقارير وتنبيهات الإعلانات."
        : "A one-minute tour: research and competitor analysis, Gulf Arabic and English writing, QA, management approval, auto-publishing, and ad reports and alerts.",
      thumbnailUrl:
        origin +
        (ar ? "video/ai-team-poster.jpg" : "video/ai-team-poster-en.jpg"),
      contentUrl:
        origin + (ar ? "video/ai-team-ar.mp4" : "video/ai-team-en.mp4"),
      uploadDate: ar ? "2026-12-01" : "2026-12-04",
      duration: ar ? "PT1M" : "PT1M3S",
      inLanguage: ar ? "ar" : "en",
    });
    graph.push({
      "@type": "HowTo",
      "@id": origin + path + "#how",
      name: t.h1,
      description: t.howTo.a,
      inLanguage: lang,
      step: t.howTo.steps.map(([name, text], i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name,
        text,
        url: origin + path + "#how",
      })),
    });
    graph.push({
      "@type": "FAQPage",
      mainEntity: [
        [t.howTo.q, t.howTo.a],
        [t.gulf.q, t.gulf.a],
        ...t.sections.map((x) => [x.q, x.a]),
        [t.pricingQ, t.pricingA],
        ...t.faqs,
      ].map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  if (page === "blog" || category || article) {
    const crumbs = [
      ["الرئيسية", origin],
      [blog.name, origin + "blog/"],
    ];
    const cat =
      category || categories.find((c) => c.slug === article?.category);
    if (cat)
      crumbs.push([cat.name, origin + "blog/category/" + cat.slug + "/"]);
    if (article) crumbs.push([article.title, origin + path]);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item,
      })),
    });
  }
  if (article) {
    const service = platforms.find((p) => p.slug === article.service) || {
      slug: article.service,
    };
    graph.push({
      "@type": "BlogPosting",
      "@id": origin + path + "#article",
      headline: article.title,
      description: article.description,
      image: {
        "@type": "ImageObject",
        url: origin + article.cover.src,
        width: article.cover.width,
        height: article.cover.height,
      },
      datePublished: article.published + "T09:00:00+03:00",
      dateModified: (article.updated || article.published) + "T09:00:00+03:00",
      inLanguage: "ar",
      articleSection: categories.find((c) => c.slug === article.category).name,
      keywords: [article.targetKeyword, ...article.secondaryKeywords].join(
        ", ",
      ),
      wordCount: data.wordCount,
      author: { "@id": personId },
      publisher: { "@id": personId },
      isPartOf: { "@id": websiteId },
      mainEntityOfPage: origin + path,
      about: { "@id": origin + "services/" + service.slug + "/#service" },
    });
    if (data.faq.length)
      graph.push({
        "@type": "FAQPage",
        mainEntity: data.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
  }
  const schema = {
    "@context": "https://schema.org",
    "@graph": JSON.parse(JSON.stringify(graph)),
  };
  html = html.replace(
    "<!--person-->",
    '<script type="application/ld+json">' +
      JSON.stringify(schema).replaceAll("<", "\\u003c") +
      "</script>",
  );
  html = html.replace(
    "</head>",
    preview || page === "notfound"
      ? '<meta name="robots" content="noindex, nofollow" /></head>'
      : hidden(route)
        ? '<meta name="robots" content="noindex, follow" /></head>'
        : '<meta name="robots" content="index, follow, max-image-preview:large" /></head>',
  );
  if (page === "blog" || category || article)
    html = html.replace(
      "</head>",
      `<link rel="alternate" type="application/rss+xml" title="${escape(blog.name)}" href="${origin}blog/rss.xml" /></head>`,
    );
  return html;
}
for (const route of routes) {
  fs.mkdirSync("dist/" + route.path, { recursive: true });
  fs.writeFileSync("dist/" + route.path + "index.html", htmlFor(route));
}
fs.writeFileSync(
  "dist/404.html",
  htmlFor({ lang: "ar", page: "notfound", path: "404.html" }),
);
// The Arabic site used to live under /ar/. Keep those URLs working with an
// instant redirect (treated by Google as permanent) to the new root URLs.
const legacy = [
  "",
  "services/",
  ...platforms.map((p) => "services/" + p.slug + "/"),
];
// Merged articles: their old URLs redirect to the article that replaced them.
for (const [from, to] of Object.entries(mergedInto))
  legacyRedirect(
    "blog/" + from + "/",
    origin + (to.startsWith("/") ? to.slice(1) : "blog/" + to + "/"),
  );
function legacyRedirect(path, target) {
  fs.mkdirSync("dist/" + path, { recursive: true });
  fs.writeFileSync(
    "dist/" + path + "index.html",
    `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8" /><title>تم نقل الصفحة</title><link rel="canonical" href="${target}" /><meta http-equiv="refresh" content="0; url=${target}" /><script>location.replace(${JSON.stringify(target)} + location.hash)</script></head><body><p>تم نقل هذه الصفحة إلى <a href="${target}">${target}</a>.</p></body></html>\n`,
  );
}
for (const local of legacy) legacyRedirect("ar/" + local, origin + local);
fs.writeFileSync(
  "dist/robots.txt",
  preview
    ? "User-agent: *\nDisallow: /\n"
    : [
        "User-agent: *",
        "Allow: /",
        "",
        "# AI search and answer engines are welcome to read this site.",
        ...[
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
        ].map((bot) => `User-agent: ${bot}\nAllow: /\n`),
        `Sitemap: ${origin}sitemap.xml`,
        "",
      ].join("\n"),
);
if (preview) fs.rmSync("dist/sitemap.xml", { force: true });
else
  fs.writeFileSync(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      routes
        .filter((r) => !hidden(r))
        .map((r) => {
          const en = origin + "en/" + (r.local || "");
          const ar = origin + (r.local || "");
          const self = origin + r.path;
          const alternates = r.arOnly
            ? `<xhtml:link rel="alternate" hreflang="ar-SA" href="${escape(self)}"/>` +
              `<xhtml:link rel="alternate" hreflang="x-default" href="${escape(self)}"/>`
            : `<xhtml:link rel="alternate" hreflang="ar-SA" href="${escape(ar)}"/>` +
              `<xhtml:link rel="alternate" hreflang="en-SA" href="${escape(en)}"/>` +
              `<xhtml:link rel="alternate" hreflang="x-default" href="${escape(ar)}"/>`;
          return (
            "<url><loc>" +
            escape(origin + r.path) +
            "</loc><lastmod>" +
            (r.article?.updated ||
              r.article?.published ||
              new Date().toISOString().slice(0, 10)) +
            "</lastmod>" +
            alternates +
            "</url>"
          );
        })
        .join("\n") +
      "\n</urlset>\n",
  );
if (!preview) {
  const rss = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${escape(blog.name)} | سيف الشرفا</title>`,
    `<link>${origin}blog/</link>`,
    `<description>${escape(blog.description)}</description>`,
    "<language>ar</language>",
    `<atom:link href="${origin}blog/rss.xml" rel="self" type="application/rss+xml" />`,
    ...listed.map(
      (a) =>
        `<item><title>${escape(a.title)}</title><link>${origin}blog/${a.slug}/</link><guid>${origin}blog/${a.slug}/</guid><pubDate>${new Date(a.published + "T09:00:00+03:00").toUTCString()}</pubDate><description>${escape(a.description)}</description></item>`,
    ),
    "</channel>",
    "</rss>",
    "",
  ].join("\n");
  fs.writeFileSync("dist/blog/rss.xml", rss);
  const en = JSON.parse(
    fs.readFileSync("src/editorial/portfolio.en.json", "utf8"),
  );
  const lines = [
    "# Saif Shorfa",
    "",
    `> ${en.positioning} for ${en.markets}, working in Arabic and English. Meta Ads and Google Ads management with reliable conversion tracking (GA4, Google Tag Manager, Meta Pixel and Conversions API).`,
    "",
    "## Pages",
    `- [Home (Arabic, default)](${origin}): selected work, approach and contact`,
    `- [Home (English)](${origin}en/): the same site in English`,
    `- [About Saif Shorfa](${origin}en/about/): who writes the articles and runs the campaigns`,
    `- [About Saif Shorfa (Arabic)](${origin}about/): the same page in Arabic`,
    `- [Case studies](${origin}en/work/): ${workPage.en.description}`,
    `- [Case studies (Arabic)](${origin}work/): the same page in Arabic`,
    `- [Services (English)](${origin}en/services/): Meta Ads and Google Ads management for KSA and GCC`,
    `- [Services (Arabic)](${origin}services/): the same page in Arabic`,
    ...platforms.map(
      (p) =>
        `- [${p.name}](${origin}en/services/${p.slug}/): ${p.en.description}`,
    ),
    ...platforms.map(
      (p) =>
        `- [${p.name} (Arabic)](${origin}services/${p.slug}/): the ${p.name} service page in Arabic`,
    ),
    ...Object.entries(cityPages).map(
      ([slug, { ar: c }]) =>
        `- [${c.seoTitle} (Arabic)](${origin}${slug}/): ${c.description}`,
    ),
    ...Object.entries(industryPages).map(
      ([slug, { ar: c }]) =>
        `- [${c.seoTitle} (Arabic)](${origin}services/${slug}/): ${c.description}`,
    ),
    "",
    "## Growth Lab articles (Arabic)",
    `- [${blog.name}](${origin}blog/): ${blog.description}`,
    ...categories.map(
      (c) => `- [${c.title}](${origin}blog/category/${c.slug}/): ${c.intro}`,
    ),
    ...listed.map(
      (a) => `- [${a.title}](${origin}blog/${a.slug}/): ${a.description}`,
    ),
    "",
    "## Selected results",
    "Each result is shown on the site with a blurred screenshot as proof. Client names are withheld.",
    ...en.work.cases
      .filter((c) => !/norway|europe/i.test(c.industry + " " + c.category))
      .map(
        (c) =>
          `- ${c.industry}, ${c.category}: ${c.metric} ${c.metricLabel} (${c.secondaryMetric}). ${c.finePrint}`,
      ),
    "",
    "## Contact",
    `- Email: ${en.contacts.email}`,
    `- WhatsApp: https://wa.me/${en.contacts.whatsapp}`,
    "",
  ];
  fs.writeFileSync("dist/llms.txt", lines.join("\n"));
}
console.log(
  `Prerendered ${routes.length} editorial pages. ${preview ? "Preview is noindex." : "Origin: " + origin}`,
);
