import { routePath, sitePath } from "../paths";
import { automation } from "./automation.js";
import { pageSource, splitMessage, whatsappURL } from "./whatsapp.js";
import "./automation.css";

function track(name, source) {
  (window.dataLayer = window.dataLayer || []).push({
    event: name,
    event_source: source,
  });
}
const wa = (lang, text) =>
  whatsappURL(lang, {
    ...splitMessage(text),
    from: pageSource(lang, "automation"),
  });

function Spark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ai-spark">
      <path
        d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"
        fill="currentColor"
      />
    </svg>
  );
}
export function AutomationPage({ lang }) {
  const t = automation[lang];
  const pricingHref = "#pricing";
  return (
    <div className="ai-page" dir={lang === "ar" ? "rtl" : "ltr"}>
      <section className="ai-hero">
        <div className="ai-glow" aria-hidden="true" />
        <div className="ai-wrap">
          <p className="ai-eyebrow">
            <Spark />
            {t.eyebrow}
          </p>
          <h1 className="ai-h1-q">{t.h1}</h1>
          <p className="ai-headline">{t.title}</p>
          <p className="ai-lead">{t.lead}</p>
          <div className="ai-actions">
            <a
              className="ai-btn ai-btn-hot"
              href={wa(lang, t.whatsappText)}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("click_whatsapp_cta", "ai-hero")}
            >
              {t.ctaPrimary}
            </a>
            <a className="ai-btn ai-btn-ghost" href={pricingHref}>
              {t.ctaSecondary}
            </a>
          </div>
          <ul className="ai-stats">
            {t.stats.map(([n, label]) => (
              <li key={label}>
                <strong dir="ltr">{n}</strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ai-wrap ai-qa ai-howto" id="how">
        <h2>{t.howTo.q}</h2>
        <p className="ai-answer">{t.howTo.a}</p>
        <ol className="ai-howto-steps">
          {t.howTo.steps.map(([name, text], i) => (
            <li key={name}>
              <span className="ai-num" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <strong>{name}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ai-wrap ai-video-section">
        <figure className="ai-video ai-video-player" data-video-slot="ai-intro">
          <video
            controls
            playsInline
            preload="none"
            poster={sitePath(
              lang === "ar"
                ? "video/ai-team-poster.jpg"
                : "video/ai-team-poster-en.jpg",
            )}
            aria-label={t.videoLabel}
            onPlay={() => track("play_service_video", "ai-intro")}
          >
            <source
              src={sitePath(
                "video/ai-team-" + (lang === "ar" ? "ar" : "en") + ".mp4",
              )}
              type="video/mp4"
            />
          </video>
        </figure>
        <p className="ai-video-cap">{t.videoNote}</p>
      </section>

      <section className="ai-wrap ai-qa" id={t.sections[0].id}>
        <h2>{t.sections[0].q}</h2>
        <p className="ai-answer">{t.sections[0].a}</p>
        <ol className="ai-layers">
          {t.layers.map(([name, sub], i) => (
            <li key={name} className={i === 5 ? "is-key" : undefined}>
              <span className="ai-num" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <strong>{name}</strong>
              <span>{sub}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="ai-wrap ai-branches">
        <h2>{t.branchesTitle}</h2>
        <div className="ai-branch-grid">
          {t.branches.map(([name, text], i) => (
            <article key={name} className={"ai-branch tone-" + i}>
              <span className="ai-num" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ai-wrap ai-qa ai-gulf" id="gulf">
        <h2>{t.gulf.q}</h2>
        <p className="ai-answer">{t.gulf.a}</p>
        <ul className="ai-gulf-grid">
          {t.gulf.items.map(([name, text]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      {t.sections.slice(1).map((s) => (
        <section className="ai-wrap ai-qa ai-qa-row" id={s.id} key={s.id}>
          <h2>{s.q}</h2>
          <p className="ai-answer">{s.a}</p>
        </section>
      ))}

      <section className="ai-wrap ai-work">
        <h2>{t.workTitle}</h2>
        <div className="ai-work-grid">
          {t.work.map(([name, text, cta], i) => {
            const live = i === 2;
            const Tag = live ? "a" : "article";
            return (
              <Tag
                key={name}
                className={"ai-work-card" + (live ? " is-live" : "")}
                href={live ? routePath("ar", "blog") : undefined}
              >
                <h3>{name}</h3>
                <p>{text}</p>
                <span className="ai-tag">{cta}</span>
              </Tag>
            );
          })}
        </div>
      </section>

      <section className="ai-wrap ai-pricing" id="pricing">
        <h2>{t.pricingQ}</h2>
        <p className="ai-answer">{t.pricingA}</p>
        <article className="ai-plan ai-custom is-popular">
          <h3>{t.custom.name}</h3>
          <p className="ai-plan-for">{t.custom.for}</p>
          <div className="ai-custom-cols">
            <div>
              <p className="ai-setup">{t.custom.itemsTitle}</p>
              <ul>
                {t.custom.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="ai-setup">{t.custom.factorsTitle}</p>
              <ul>
                {t.custom.factors.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <a
            className="ai-btn ai-plan-cta"
            href={wa(lang, t.whatsappText)}
            target="_blank"
            rel="noreferrer"
            onClick={() => track("click_whatsapp_cta", "ai-plan")}
          >
            {t.custom.cta}
          </a>
        </article>
        <p className="ai-offer">{t.launchOffer}</p>
      </section>

      <section className="ai-wrap ai-steps">
        <h2>{t.stepsQ}</h2>
        <ol>
          {t.steps.map(([name, text], i) => (
            <li key={name}>
              <span className="ai-num" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <strong>{name}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ai-wrap ai-faq">
        <h2>{t.faqTitle}</h2>
        {t.faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="ai-final">
        <div className="ai-wrap">
          <h2>{t.finalTitle}</h2>
          <p>{t.finalBody}</p>
          <div className="ai-actions">
            <a
              className="ai-btn ai-btn-hot"
              href={wa(lang, t.whatsappText)}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("click_whatsapp_cta", "ai-final")}
            >
              {t.ctaPrimary}
            </a>
            <a
              className="ai-btn ai-btn-ghost"
              href={wa(lang, t.magnetText)}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("click_lead_magnet", "ai-final")}
            >
              {t.magnet}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
