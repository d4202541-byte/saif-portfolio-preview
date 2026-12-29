// One place for every WhatsApp link on the site. Each link opens WhatsApp
// with a prefilled message that says the visitor came from the website and
// from which page, so a chat that starts from saif-growth.com is easy to tell
// apart from one that starts anywhere else.
export const WHATSAPP_NUMBER = "970597200690";
export const SITE = "saif-growth.com";

const greeting = {
  ar: (from) =>
    `مرحبًا سيف 👋 تواصلت معك من موقعك ${SITE}` +
    (from ? ` (${from})` : "") +
    ".",
  en: (from) =>
    `Hi Saif 👋 I'm reaching out from your website ${SITE}` +
    (from ? ` (${from})` : "") +
    ".",
};

const fallback = {
  ar: "أبغى أعرف أكثر عن خدماتك في الإعلانات والتسويق.",
  en: "I'd like to know more about your ads and marketing services.",
};

// Where on the site the visitor pressed the button, in the visitor's language.
const pages = {
  ar: {
    home: "الصفحة الرئيسية",
    about: "صفحة من أنا",
    services: "صفحة الخدمات",
    service: "صفحة الخدمة",
    city: "صفحة المدينة",
    industry: "صفحة الخدمة",
    work: "صفحة الأعمال",
    automation: "صفحة فريق التسويق بالذكاء الاصطناعي",
    video: "صفحة فيديوهات الذكاء الاصطناعي والموشن",
    blog: "مختبر النمو",
    category: "مختبر النمو",
    article: "مقال في مختبر النمو",
  },
  en: {
    home: "homepage",
    about: "about page",
    services: "services page",
    service: "service page",
    city: "city page",
    industry: "service page",
    work: "work page",
    automation: "AI Marketing Team page",
    video: "AI video and motion page",
    blog: "Growth Lab",
    category: "Growth Lab",
    article: "Growth Lab article",
  },
};

export function pageSource(lang, page, detail = "") {
  const base = (pages[lang] || pages.ar)[page] || "";
  return detail ? `${base}: ${detail}` : base;
}

// keyword: an optional code such as AUTOMATE or AUDIT, kept on the first line.
// body: what the visitor wants; the site's default line is used when empty.
// from: the page or section the visitor was on.
export function whatsappText(
  lang,
  { keyword = "", body = "", from = "" } = {},
) {
  const l = lang === "en" ? "en" : "ar";
  return [keyword, greeting[l](from), body || fallback[l]]
    .filter(Boolean)
    .join("\n");
}

// Splits a stored message such as "AUTOMATE: ..." or "TRACKING\n..." into its
// keyword and body, so the greeting can sit between them.
export function splitMessage(message = "") {
  const match = /^([A-Z]{3,})(?::\s*|\n)([\s\S]*)$/.exec(
    message.replace(/^\s+/, ""),
  );
  if (match)
    return { keyword: match[1], body: match[2].trim() ? match[2] : "" };
  if (/^[A-Z]{3,}$/.test(message.trim())) return { keyword: message.trim() };
  return { body: message };
}

export function whatsappURL(lang, options = {}) {
  return (
    `https://wa.me/${WHATSAPP_NUMBER}?text=` +
    encodeURIComponent(whatsappText(lang, options))
  );
}
