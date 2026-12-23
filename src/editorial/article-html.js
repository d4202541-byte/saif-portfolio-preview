// Server-only: builds the inner HTML of an article page from its metadata
// (articles.meta.js) and content (articles.body.js), in the order the
// article spec defines. Used by entry-server.jsx and the prerender script.
import { content } from "./articles.body.js";
import { blog, articles } from "./articles.meta.js";
import { platforms } from "./copy.js";
import { automationSlug } from "./automation.js";
import { pageSource, whatsappURL } from "./whatsapp.js";

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const stripTags = (html) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function withHeadingIds(body) {
  const toc = [];
  let i = 0;
  const html = body.replace(/<h2>(.*?)<\/h2>/g, (_, inner) => {
    i += 1;
    const id = "section-" + i;
    toc.push({ id, text: stripTags(inner) });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html, toc };
}

export function articleData(slug) {
  const article = articles.find((a) => a.slug === slug);
  const c = content[slug];
  if (!article || !c) return null;
  const { html: body, toc } = withHeadingIds(c.body);
  const faq = (c.faq || []).map(([q, a]) => ({ q, a }));
  const text = [
    c.summary,
    ...c.takeaways,
    stripTags(body),
    ...faq.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return {
    article,
    summary: c.summary,
    takeaways: c.takeaways,
    body,
    toc,
    faq,
    sources: (c.sources || []).map(([title, url]) => ({ title, url })),
    hasExperience: body.includes('class="experience"'),
    wordCount: text.split(/\s+/).filter(Boolean).length,
  };
}

export function articleHtml(slug, base = "/") {
  const d = articleData(slug);
  if (!d) return "";
  const { article } = d;
  const ai = article.service === automationSlug;
  const service = ai
    ? { slug: automationSlug, name: "فريق التسويق بالذكاء الاصطناعي" }
    : platforms.find((p) => p.slug === article.service);
  const servicePath = base + "services/" + service.slug + "/";
  // Vary the author-box anchor by service instead of one repeated phrase.
  const serviceAnchor =
    {
      "meta-ads": "إدارة إعلانات فيسبوك وإنستغرام",
      "google-ads": "إدارة إعلانات جوجل",
      "snapchat-ads": "إدارة إعلانات سناب شات",
    }[service.slug] || service.name;
  const cta = ai
    ? `
<aside class="article-cta">
  <p class="eyebrow">${esc(service.name)}</p>
  <p class="article-cta-title">تبي النظام كله يشتغل عندك جاهز؟</p>
  <p>بحث، خطة محتوى فيها ريلز وفيديوهات، كتابة وتصميم، فحص جودة، موافقة، نشر مجدول، وتنبيهات لإعلاناتك. وما ينزل شي إلا بموافقتك.</p>
  <a class="article-cta-link" href="${servicePath}">شوف الخدمة والفيديو</a>
</aside>`
    : `
<aside class="article-cta">
  <p class="eyebrow">${esc(service.name)}</p>
  <p class="article-cta-title">تريد أن أراجع هذا في حسابك؟</p>
  <p>أدير حملات ${esc(service.name)} للمتاجر والشركات في السعودية والخليج، وأبدأ دائمًا بالتأكد من أن القياس صحيح.</p>
  <a class="article-cta-link" href="${servicePath}">تعرّف على خدمة إدارة ${esc(service.name)}</a>
</aside>`;
  const keyword = ai ? "AUTOMATE" : "AUDIT";
  const waBody = ai
    ? `قرأت مقال «${article.title}» وأبغى أعرف أكثر عن فريق التسويق بالذكاء الاصطناعي.`
    : `قرأت مقال «${article.title}» وأريد مراجعة حسابي. رابط متجري أو حسابي: `;
  const waURL = whatsappURL("ar", {
    keyword,
    body: waBody,
    from: pageSource("ar", "article"),
  });
  const finalText = ai
    ? "إذا تبي نشوف وين يوفر لك النظام وقت، أرسل «AUTOMATE» على واتساب ونحدد مكالمة قصيرة."
    : "إذا تبي أراجع حسابك، أرسل «AUDIT» على واتساب مع رابط متجرك، وأحدد لك أهم 3 نقاط تبدأ فيها.";
  const body = d.body
    .replace("<!--cta-->", cta)
    .replaceAll('href="/', `href="${base}`)
    .replaceAll('src="/', `src="${base}`);
  return `
<div class="article-summary">
  <p class="eyebrow">الخلاصة السريعة</p>
  <p>${esc(d.summary)}</p>
</div>
<figure class="article-cover">
  <img src="${base + article.cover.src}" width="${article.cover.width}" height="${article.cover.height}" alt="${esc(article.cover.alt)}" fetchpriority="high" />
</figure>
<section class="article-takeaways" aria-labelledby="takeaways-title">
  <h2 id="takeaways-title">أهم النقاط</h2>
  <ul>${d.takeaways.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</section>
<details class="article-toc" open>
  <summary>محتويات المقال</summary>
  <ol>${d.toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join("")}${d.faq.length ? '<li><a href="#faq">الأسئلة الشائعة</a></li>' : ""}</ol>
</details>
<div class="article-body">${body}</div>
${
  d.faq.length
    ? `<section class="article-faq" aria-labelledby="faq">
  <h2 id="faq">الأسئلة الشائعة</h2>
  ${d.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("\n  ")}
</section>`
    : ""
}
${
  d.sources.length
    ? `<section class="article-sources" aria-labelledby="sources-title">
  <h2 id="sources-title">المصادر</h2>
  <ul>${d.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.title)}</a></li>`).join("")}</ul>
</section>`
    : ""
}
<aside class="article-author">
  <img src="${base}brand/saif-portrait-current.webp" width="96" height="120" alt="سيف الشرفا" loading="lazy" />
  <div>
    <p class="article-author-name"><a href="${base}about/">${esc(blog.author)}</a></p>
    <p>${esc(blog.authorRole)} مستقل. أدير حملات المتاجر والعيادات والشركات وأتحقق من قياسها، في السعودية والخليج، بالعربية والإنجليزية.</p>
    <p class="article-author-links"><a class="text-link" href="${base}about/">المزيد عن سيف</a> · <a class="text-link" href="${servicePath}">${esc(serviceAnchor)}</a></p>
  </div>
</aside>
<div class="article-final-cta">
  <p>${finalText}</p>
  <a class="button" href="${esc(waURL)}" target="_blank" rel="noreferrer" data-track="click_whatsapp_cta">أرسل ${keyword} على واتساب</a>
</div>`;
}
