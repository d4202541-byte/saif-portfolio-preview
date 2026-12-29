import { useEffect, useRef, useState } from "react";
import { content, labels, platforms } from "./copy";
import { routePath, sitePath } from "../paths";
import {
  articles,
  blog,
  categories,
  categoryBySlug,
  formatDate,
} from "./articles.meta.js";
import { AutomationPage } from "./Automation.jsx";
import { VideoServicePage } from "./VideoService.jsx";
import {
  aboutDetails,
  cityPages,
  consultation,
  industryPages,
  workPage,
  servicePages,
  serviceMenu,
} from "./services-content.js";
import { pageSource, splitMessage, whatsappURL } from "./whatsapp.js";

const formSuffix = { ar: "، نموذج التواصل", en: ", contact form" };

function Arrow({ diagonal = false }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.8 9.8 0 0 0-8.45 14.76L2.2 22l5.37-1.4A9.8 9.8 0 1 0 12.04 2Zm0 17.9a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.18.83.85-3.1-.2-.32a8.1 8.1 0 1 1 6.96 3.9Zm4.46-6.06c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49l.36-.42.24-.4c.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.79-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.58.25 1.03.4 1.38.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}
function track(name, source) {
  (window.dataLayer = window.dataLayer || []).push({
    event: name,
    event_source: source,
  });
  window.dispatchEvent(
    new CustomEvent("portfolio:event", { detail: { name, source } }),
  );
}
function Wordmark({ light = false }) {
  return (
    <img
      className={"wordmark" + (light ? " wordmark-light" : "")}
      src={sitePath("brand/logo-integrated.svg")}
      width="223"
      height="40"
      alt="Saif Shorfa"
    />
  );
}
function Button({ children, href, secondary = false, ...props }) {
  return (
    <a className={secondary ? "text-link" : "button"} href={href} {...props}>
      {children}
      <Arrow diagonal={secondary} />
    </a>
  );
}
function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span>{children}</span>
    </div>
  );
}

function Header({ lang, page, serviceSlug, l }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const toggle = useRef(null);
  const section = (id) =>
    page === "home" ? "#" + id : routePath(lang) + "#" + id;
  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <header className="site-header" ref={ref}>
      <div className="header-inner">
        <a
          className="brand-link"
          href={routePath(lang)}
          aria-label={
            lang === "ar" ? "سيف الشرفا, الرئيسية" : "Saif Shorfa, home"
          }
        >
          <Wordmark />
        </a>
        <nav
          id="navigation"
          className={open ? "navigation is-open" : "navigation"}
          aria-label={lang === "ar" ? "القائمة الرئيسية" : "Main navigation"}
        >
          <a
            href={routePath(lang, "work")}
            aria-current={page === "work" ? "page" : undefined}
            className={page === "work" ? "is-current" : undefined}
            onClick={() => setOpen(false)}
          >
            {l.work}
          </a>
          {[
            ["approach", l.approach],
            ["about", l.about],
          ].map(([id, text]) => (
            <a key={id} href={section(id)} onClick={() => setOpen(false)}>
              {text}
            </a>
          ))}
          <a
            href={routePath(lang, "services")}
            aria-current={
              page === "services" || page === "service" ? "page" : undefined
            }
            className={
              page === "services" || page === "service"
                ? "is-current"
                : undefined
            }
            onClick={() => setOpen(false)}
          >
            {l.services}
          </a>
          <a
            href={routePath(lang, "automation")}
            aria-current={page === "automation" ? "page" : undefined}
            className={"nav-ai" + (page === "automation" ? " is-current" : "")}
            onClick={() => setOpen(false)}
          >
            {lang === "ar" ? "أتمتة AI" : "AI automation"}
          </a>
          {lang === "ar" && (
            <a
              href={routePath("ar", "blog")}
              aria-current={page === "blog" ? "page" : undefined}
              className={
                ["blog", "category", "article"].includes(page)
                  ? "is-current"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {blog.name}
            </a>
          )}
          <a
            className="mobile-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            {l.talk}
          </a>
        </nav>
        <div className="header-actions">
          <a
            className="language-link"
            href={routePath(
              lang === "en" ? "ar" : "en",
              [
                "notfound",
                "blog",
                "article",
                "category",
                "city",
                "industry",
                "video",
              ].includes(page)
                ? "home"
                : page,
              serviceSlug,
            )}
            lang={lang === "en" ? "ar" : "en"}
            onClick={() => track("language_switch", "header")}
          >
            {lang === "en" ? "عربي" : "EN"}
          </a>
          <a
            className="header-cta"
            href={page === "automation" ? "#contact" : "#consultation"}
          >
            {page === "automation" ? l.talk : l.consult}
            <Arrow diagonal />
          </a>
          <button
            className="menu-toggle"
            ref={toggle}
            aria-label={open ? l.close : l.menu}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
function FloatingGrid() {
  return (
    <div className="floating-grid" aria-hidden="true">
      <div className="grid-lines" />
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <i key={n} className={"square square-" + n} />
      ))}
    </div>
  );
}
function Hero({ c, l, lang }) {
  const hero = useRef(null);
  useEffect(() => {
    const el = hero.current;
    const media = window.matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference) and (min-width:900px)",
    );
    let frame = 0,
      targetX = 0,
      targetY = 0,
      x = 0,
      y = 0;
    const animate = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      el.style.setProperty("--pointer-x", x + "px");
      el.style.setProperty("--pointer-y", y + "px");
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.05)
        frame = requestAnimationFrame(animate);
      else frame = 0;
    };
    const move = (e) => {
      if (!media.matches) return;
      const bounds = el.getBoundingClientRect();
      targetX = ((e.clientX - bounds.left) / bounds.width - 0.5) * 20;
      targetY = ((e.clientY - bounds.top) / bounds.height - 0.5) * 16;
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const reset = () => {
      targetX = targetY = 0;
      if (!frame) frame = requestAnimationFrame(animate);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    media.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
      media.removeEventListener("change", reset);
    };
  }, []);
  return (
    <section
      className="hero container"
      ref={hero}
      aria-labelledby="hero-heading"
    >
      <FloatingGrid />
      <div className="hero-copy">
        <div className="hero-title">
          <h1 id="hero-heading">
            <span className="eyebrow hero-kicker">
              {lang === "en"
                ? "Saif Shorfa · Freelance Google, Meta & Snapchat Ads manager in Saudi Arabia & the GCC"
                : "سيف الشرفا · مسوق إلكتروني مستقل لإدارة إعلانات Google وMeta وسناب في السعودية"}
            </span>
          </h1>{" "}
          <span className="hero-name">
            {lang === "en" ? (
              <>
                Meet <em>Saif</em>
              </>
            ) : (
              <>
                تعرّف على <em>سيف</em>
              </>
            )}
          </span>
        </div>
        <p className="hero-role">
          <span dir="ltr">Meta Ads</span>
          <span className="role-dot">·</span>
          <span dir="ltr">Google Ads</span>
          <span className="role-extra">
            <span className="role-dot">·</span>
            {lang === "ar" ? "تسويق الأداء" : "Performance Marketing"}
          </span>
        </p>
        <p className="hero-description">{l.hero}</p>
        <div className="hero-buttons">
          <Button href="#work">{c.hero.primaryCta}</Button>
          <Button href="#contact" secondary>
            {c.hero.secondaryCta}
          </Button>
        </div>
        <p className="hero-location">
          <span className="status-dot" />
          {l.location}
        </p>
      </div>
      <div className="hero-portrait">
        <img
          src={sitePath("brand/saif-portrait-current.webp")}
          draggable={false}
          onContextMenu={(event) => event.preventDefault()}
          width="1122"
          height="1402"
          fetchPriority="high"
          alt={
            lang === "ar"
              ? "سيف الشرفا جالسًا على كرسي، يرتدي الأسود"
              : "Saif Shorfa seated in a chair, wearing black"
          }
        />
      </div>
    </section>
  );
}
function ProofStrip({ c }) {
  return (
    <div className="proof-section container">
      <div className="proof-strip">
        {c.trustStrip.map((item) => (
          <div className="proof-item" key={item.metric}>
            <strong dir="ltr">{item.metric}</strong>
            <div>
              <span>{item.label}</span>
              <small>{item.scope}</small>
            </div>
          </div>
        ))}
      </div>
      <p className="fine-print">{c.trustDisclaimer}</p>
    </div>
  );
}
function ResultShot({ item, r, onOpen }) {
  return (
    <button
      type="button"
      className="result-shot"
      onClick={() => onOpen(item)}
      aria-label={r.zoom + ": " + item.headline}
    >
      <img
        src={sitePath(item.src)}
        width={item.width}
        height={item.height}
        loading="lazy"
        draggable={false}
        onContextMenu={(event) => event.preventDefault()}
        alt={item.headline + " · " + item.platform}
      />
      <span className="result-zoom">
        {r.zoom}
        <Arrow diagonal />
      </span>
    </button>
  );
}
function Results({ c }) {
  const r = c.results;
  const dialog = useRef(null);
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  if (!r) return null;
  const close = () => {
    dialog.current?.close();
    setOpen(null);
  };
  const show = (item) => {
    setOpen(item);
    track("view_result_proof", item.id);
  };
  const [featured, ...rest] = r.items;
  return (
    <section
      id="results"
      className="results-section section"
      aria-labelledby="results-heading"
    >
      <div className="container">
        <div className="results-head">
          <div>
            <SectionLabel>{r.label}</SectionLabel>
            <h2 id="results-heading">{r.heading}</h2>
          </div>
          <p>{r.intro}</p>
        </div>
        <article className="result-card result-featured" data-reveal>
          <div className="result-text">
            <p className="result-meta">
              <i aria-hidden="true" />
              {featured.platform} · {featured.sector}
            </p>
            <h3>{featured.headline}</h3>
            <ol className="result-marks">
              {featured.marks.map(([label, value], i) => (
                <li key={label}>
                  <span className="mark-num">{i + 1}</span>
                  {label}: <strong dir="auto">{value}</strong>
                </li>
              ))}
            </ol>
            <dl className="result-facts">
              <div>
                <dt>{r.periodLabel}</dt>
                <dd>{featured.period}</dd>
              </div>
              <div>
                <dt>{r.spendLabel}</dt>
                <dd>{featured.spend}</dd>
              </div>
            </dl>
            {featured.note && <p className="result-note">{featured.note}</p>}
          </div>
          <ResultShot item={featured} r={r} onOpen={show} />
        </article>
        <div className="result-grid">
          {rest.map((item) => (
            <article className="result-card" key={item.id} data-reveal>
              <ResultShot item={item} r={r} onOpen={show} />
              <p className="result-meta">
                <i aria-hidden="true" />
                {item.platform} · {item.sector}
              </p>
              <h3>{item.headline}</h3>
              <p className="result-sub">
                {item.marks
                  .map(([label, value]) => label + " " + value)
                  .join(" · ")}
                <br />
                {item.period}
              </p>
              {item.note && <p className="result-note">{item.note}</p>}
            </article>
          ))}
        </div>
      </div>
      <dialog
        className="result-dialog"
        ref={dialog}
        onCancel={close}
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
      >
        {open && (
          <figure>
            <button
              className="dialog-close"
              aria-label={r.close}
              onClick={close}
            >
              ×
            </button>
            <img
              src={sitePath(open.src)}
              width={open.width}
              height={open.height}
              draggable={false}
              onContextMenu={(event) => event.preventDefault()}
              alt={open.headline}
            />
            <figcaption>
              {open.headline} · {open.period}
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
function ProofFigure({ proof, l }) {
  return (
    <figure className="proof-figure">
      <a href={sitePath(proof.src)} target="_blank" rel="noreferrer">
        <img
          src={sitePath(proof.src)}
          draggable={false}
          onContextMenu={(event) => event.preventDefault()}
          width={proof.width}
          height={proof.height}
          loading="lazy"
          alt={proof.caption}
        />
        <span className="proof-open">
          {l.openProof}
          <Arrow diagonal />
        </span>
      </a>
      <figcaption>{proof.caption}</figcaption>
    </figure>
  );
}
function Measurement({ c, l }) {
  const m = c.measurement;
  return (
    <section
      id="measurement"
      className="measurement-section section container"
      aria-labelledby="measurement-heading"
    >
      <SectionLabel>{l.measurement}</SectionLabel>
      <div className="section-heading">
        <h2 id="measurement-heading">{m.heading}</h2>
        <p>{m.intro}</p>
      </div>
      <div className="measurement-grid">
        {m.items.map((entry) => (
          <article className="measurement-item" key={entry.title} data-reveal>
            <ProofFigure proof={entry.proof} l={l} />
            <h3>{entry.title}</h3>
            <p>{entry.body}</p>
          </article>
        ))}
      </div>
      <p className="fine-print">{l.evidence}</p>
    </section>
  );
}
function Work({ c, l }) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const close = () => {
    dialog.current?.close();
    setSelected(null);
    opener.current?.focus();
  };
  const choose = (event, index) => {
    opener.current = event.currentTarget;
    setSelected(index);
    track("view_case_study", c.work.cases[index].id);
  };
  useEffect(() => {
    if (selected !== null) dialog.current?.showModal();
  }, [selected]);
  const item = selected === null ? null : c.work.cases[selected];
  return (
    <section id="work" className="work-section section container">
      <SectionLabel>{l.work}</SectionLabel>
      <div className="section-heading">
        <h2>{c.work.heading}</h2>
        <p>{l.workIntro}</p>
      </div>
      <div className="case-grid">
        {c.work.cases.map((project, i) => (
          <article className="case-card" key={project.id} data-reveal>
            <div className="case-visual">
              <div className={"case-art art-" + i} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </div>
              <strong dir="ltr">{project.metric}</strong>
              <span className="metric-caption">{project.metricLabel}</span>
              <span className="case-category">{project.category}</span>
            </div>
            <div className="case-body">
              <p className="eyebrow">{project.industry}</p>
              <h3>{project.title || project.headline}</h3>
              <p>{project.summary}</p>
              <p>{project.secondaryMetric}</p>
              <p className="case-fine">
                {project.disclaimer || project.finePrint}
              </p>
              <button
                className="text-link case-cta"
                onClick={(event) => choose(event, i)}
              >
                <span>{l.caseDetail}</span>
                <span className="case-cta-icon">
                  <Arrow diagonal />
                </span>
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog
        className="case-dialog"
        ref={dialog}
        aria-labelledby="case-title"
        onCancel={close}
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
      >
        <div className="dialog-content">
          <button className="dialog-close" aria-label={l.close} onClick={close}>
            ×
          </button>
          {item && (
            <>
              <p className="eyebrow">{item.category}</p>
              <h2 id="case-title">{item.title || item.headline}</h2>
              <div className="dialog-result">
                <strong dir="ltr">{item.metric}</strong>
                <p>
                  {item.metricLabel}
                  <br />
                  {item.secondaryMetric}
                </p>
              </div>
              <h3>{l.challengeTitle}</h3>
              <p>{item.challenge}</p>
              <h3>{l.contribution}</h3>
              <p>{item.solution}</p>
              <h3>{l.context}</h3>
              <p>{item.context}</p>
              {item.proofs?.length > 0 && (
                <>
                  <h3>{l.proofTitle}</h3>
                  <div className="proof-gallery">
                    {item.proofs.map((proof) => (
                      <ProofFigure key={proof.src} proof={proof} l={l} />
                    ))}
                  </div>
                </>
              )}
              <p className="fine-print">{l.evidence}</p>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
const platformIcons = {
  "meta-ads": ["meta.svg", "Meta Ads"],
  "google-ads": ["google-ads.webp", "Google Ads"],
  "snapchat-ads": ["snapchat.svg", "Snapchat Ads"],
};
function PlatformIcon({ slug }) {
  return (
    <span className={"platform-icon platform-icon-" + slug} aria-hidden="true">
      <img
        src={sitePath("brand/" + platformIcons[slug][0])}
        width="64"
        height="64"
        alt={platformIcons[slug][1]}
        loading="lazy"
      />
    </span>
  );
}
function offerHref(o, lang, from) {
  if (o.route === "automation") return routePath(lang, "automation");
  if (o.route === "service") return routePath(lang, "service", o.slug);
  if (o.anchor) return o.anchor;
  return whatsappURL(lang, { ...splitMessage(o.wa), from });
}
function Services({ c, l, lang, directory = false }) {
  const Heading = directory ? "h1" : "h2";
  const m = serviceMenu[lang];
  const byId = Object.fromEntries(m.offers.map((o) => [o.id, o]));
  const [featured, ...rest] = m.offers;
  const from = pageSource(lang, directory ? "services" : "home");
  const waAI = whatsappURL(lang, { ...splitMessage(featured.wa), from });
  return (
    <section id="services" className="services-section section container">
      <SectionLabel>{l.services}</SectionLabel>
      <div className="section-heading">
        <Heading>
          {directory ? servicePages.hub[lang].h1 : c.services.heading}
        </Heading>
        <p>{directory ? servicePages.hub[lang].intro : m.intro}</p>
      </div>
      {directory && <h2 className="offer-menu-title">{m.title}</h2>}
      <article className="offer-featured" data-reveal>
        <div className="offer-featured-copy">
          <span className="offer-badge">{m.newBadge}</span>
          <span className="eyebrow">{featured.tag}</span>
          <h3>{featured.name}</h3>
          <p>{featured.summary}</p>
          <p className="offer-fit">
            <strong>{m.bestFor}</strong> {featured.bestFor}
          </p>
        </div>
        <div className="offer-featured-side">
          <ul>
            {featured.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <a
            className="offer-featured-cta"
            href={offerHref(featured, lang, from)}
            onClick={() => track("click_service_card", "ai")}
          >
            {featured.cta}
            <Arrow />
          </a>
          <a
            className="offer-featured-wa"
            href={waAI}
            target="_blank"
            rel="noreferrer"
            onClick={() => track("click_whatsapp_cta", "services-ai")}
          >
            {featured.waLabel}
          </a>
        </div>
      </article>
      <div className="offer-grid">
        {rest.map((o) => {
          const external = !o.route && !o.anchor;
          return (
            <a
              className="offer-card"
              href={offerHref(o, lang, from)}
              key={o.id}
              data-reveal
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              onClick={() => track("click_service_card", o.id)}
            >
              <div className="platform-top">
                <span className="eyebrow" dir="ltr">
                  {o.tag}
                </span>
                {o.slug && <PlatformIcon slug={o.slug} />}
              </div>
              <h3>{o.name}</h3>
              <p>{o.summary}</p>
              <p className="offer-fit">
                <strong>{m.bestFor}</strong> {o.bestFor}
              </p>
              <ul>
                {o.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <span className="text-link">
                {o.cta}
                <Arrow />
              </span>
            </a>
          );
        })}
      </div>
      {directory && (
        <div className="offer-guide" aria-labelledby="offer-guide-title">
          <h2 id="offer-guide-title">{m.guideTitle}</h2>
          <ul>
            {m.guide.map(([problem, id]) => (
              <li key={problem}>
                <span>{problem}</span>
                <a
                  href={offerHref(byId[id], lang, from)}
                  {...(!byId[id].route && !byId[id].anchor
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <small>{m.guideGo}</small> {byId[id].name}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {!directory && (
        <a
          className="text-link services-all"
          href={routePath(lang, "services")}
        >
          {lang === "ar"
            ? "كل الخدمات وطريقة العمل"
            : "All services and how I work"}
          <Arrow />
        </a>
      )}
      {directory && <Button href="#contact">{l.serviceCTA}</Button>}
    </section>
  );
}
function ServiceLongform({ copy, lang }) {
  const read = (copy.read || [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter(Boolean);
  return (
    <>
      <section className="service-scope section container">
        <h2>{copy.forWhoTitle}</h2>
        <ul className="service-points">
          {copy.forWho.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="service-steps section container">
        <h2>{copy.stepsTitle}</h2>
        <ol>
          {copy.steps.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="service-fit container section">
        <h2>{copy.deliverTitle}</h2>
        <ul className="service-points">
          {copy.deliver.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      {copy.proof && (
        <section className="service-scope section container">
          <h2>{copy.proofTitle}</h2>
          <div>
            <ul className="service-points">
              {copy.proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="fine-print">
              {copy.proofNote}{" "}
              <a href={routePath(lang, "work")}>
                {lang === "ar" ? "شاهد الأعمال" : "See the work"}
              </a>
            </p>
          </div>
        </section>
      )}
      {copy.area && (
        <section className="service-scope section container">
          <h2>{copy.areaTitle}</h2>
          <p className="service-area">{copy.area}</p>
        </section>
      )}
      {lang === "ar" && read.length > 0 && (
        <section className="service-scope section container">
          <h2>{copy.readTitle}</h2>
          <ul className="service-points service-reads">
            {read.map((a) => (
              <li key={a.slug}>
                <a href={routePath("ar", "article", a.slug)}>{a.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section
        className="service-faq section container"
        aria-labelledby="service-faq-title"
      >
        <h2 id="service-faq-title">{copy.faqTitle}</h2>
        <div>
          {copy.faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
function Process({ c, l }) {
  return (
    <section id="approach" className="process-section section">
      <div className="container">
        <SectionLabel>{l.approach}</SectionLabel>
        <div className="section-heading">
          <h2>{c.approach.heading}</h2>
          <p>{l.processNote}</p>
        </div>
        <div className="process-grid">
          {c.approach.steps.map((step) => (
            <article className="process-step" key={step.title} data-reveal>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function About({ c, l, lang, asPage = false }) {
  const Heading = asPage ? "h1" : "h2";
  return (
    <section id="about" className="about-section section container">
      <div className="about-image" data-reveal>
        <div className="about-photo">
          <img
            src={sitePath("brand/saif-portrait-current.webp")}
            draggable={false}
            onContextMenu={(event) => event.preventDefault()}
            width="1122"
            height="1402"
            loading="lazy"
            alt={lang === "ar" ? "سيف الشرفا" : "Saif Shorfa"}
          />
        </div>
        <span className="photo-caption">
          SAIF SHORFA /{" "}
          {lang === "ar"
            ? "متخصص إعلانات ممولة"
            : "INDEPENDENT PAID MEDIA SPECIALIST"}
        </span>
      </div>
      <div className="about-copy">
        <SectionLabel>{l.about}</SectionLabel>
        <Heading>
          {asPage
            ? lang === "ar"
              ? "سيف الشرفا: متخصص Meta Ads وGoogle Ads"
              : "Saif Shorfa: Meta Ads & Google Ads Specialist"
            : c.about.heading}
        </Heading>
        <p>{l.aboutText}</p>
        <ul className="about-tags">
          {l.aboutTags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
function AboutDetails({ lang }) {
  const d = aboutDetails[lang];
  return (
    <>
      <section className="service-scope section container">
        <h2>{d.title}</h2>
        <ul className="service-points">
          {d.facts.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a className="text-link services-all" href={routePath(lang) + "#work"}>
          {d.caseLink}
          <Arrow />
        </a>
      </section>
      <section className="service-scope section container">
        <h2>{d.workTitle}</h2>
        <div>
          <p className="service-area">{d.work}</p>
          <a
            className="text-link services-all"
            href={routePath(lang, "services")}
          >
            {d.servicesLink}
            <Arrow />
          </a>
        </div>
      </section>
      <section className="service-scope section container">
        <h2>{d.credentialsTitle}</h2>
        <ul className="service-points service-reads">
          {d.credentials.map(([name, url]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer me">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
function Consultation({ lang, from }) {
  const t = consultation[lang];
  const url = whatsappURL(lang, { keyword: t.keyword, body: t.message, from });
  return (
    <section
      id="consultation"
      className="consultation-section section container"
      aria-labelledby="consultation-title"
    >
      <div>
        <SectionLabel>{t.eyebrow}</SectionLabel>
        <h2 id="consultation-title">{t.title}</h2>
        <p className="consultation-intro">{t.intro}</p>
        <a
          className="button"
          href={url}
          target="_blank"
          rel="noreferrer"
          onClick={() => track("click_consultation", "consultation")}
        >
          {t.cta}
          <Arrow diagonal />
        </a>
        <p className="fine-print">{t.note}</p>
      </div>
      <ul className="service-points">
        {t.points.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
function Contact({ c, l, lang, serviceSlug, wa }) {
  const [ready, setReady] = useState(false);
  const [messageURL, setMessageURL] = useState("");
  useEffect(() => setReady(true), []);
  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const challenge = String(data.get("challenge") || "").trim();
    if (!name || !challenge) {
      const field = !name ? form.elements.name : form.elements.challenge;
      field.setCustomValidity(
        lang === "ar" ? "يرجى كتابة نص واضح." : "Please enter a value.",
      );
      field.reportValidity();
      return;
    }
    const body = [
      lang === "ar"
        ? "أود مناقشة حملاتي الإعلانية."
        : "I’d like to discuss my paid campaigns.",
      `${l.name}: ${name}`,
      `${l.business}: ${String(data.get("business") || "").trim() || l.notProvided}`,
      `${l.platform}: ${data.get("platform")}`,
      `${l.budget}: ${data.get("budget")}`,
      `${l.challenge}: ${challenge}`,
    ].join("\n");
    const url = whatsappURL(lang, { body, from: wa.from + formSuffix[lang] });
    setMessageURL(url);
    track("contact_form_submit", "contact");
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionLabel>{c.nav[3]}</SectionLabel>
          <h2>{c.contact.heading}</h2>
          <p>{l.contactIntro}</p>
          <div className="contact-direct">
            <p>{l.direct}</p>
            <a
              href={"mailto:" + c.contacts.email}
              onClick={() => track("click_email", "contact")}
            >
              {c.contacts.email}
              <Arrow diagonal />
            </a>
            <a
              href={whatsappURL(lang, wa)}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("click_whatsapp_cta", "contact")}
            >
              <WhatsApp />
              {l.whatsapp}
              <Arrow diagonal />
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <fieldset disabled={!ready}>
            <div className="form-row">
              <label>
                {l.name}
                <span aria-hidden="true"> *</span>
                <input
                  name="name"
                  required
                  maxLength="100"
                  autoComplete="name"
                  onInput={(event) => event.currentTarget.setCustomValidity("")}
                />
              </label>
              <label>
                {l.business}
                <span className="optional"> ({l.optional})</span>
                <input
                  name="business"
                  maxLength="250"
                  autoComplete="organization"
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                {l.platform}
                <span aria-hidden="true"> *</span>
                <select
                  name="platform"
                  required
                  defaultValue={
                    serviceSlug
                      ? l.platforms[
                          ["meta-ads", "google-ads", "snapchat-ads"].indexOf(
                            serviceSlug,
                          )
                        ]
                      : ""
                  }
                >
                  <option value="" disabled>
                    {l.choose}
                  </option>
                  {l.platforms.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>
                {l.budget}
                <select name="budget" defaultValue={l.budgets[0]}>
                  {l.budgets.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              {l.challenge}
              <span aria-hidden="true"> *</span>
              <textarea
                name="challenge"
                required
                maxLength="2000"
                rows="4"
                onInput={(event) => event.currentTarget.setCustomValidity("")}
              />
            </label>
            <button className="button button-light" type="submit">
              {l.send}
              <Arrow diagonal />
            </button>
            <p className="form-privacy">{l.privacy}</p>
            <div role="status">
              {messageURL && (
                <p className="form-status">
                  {l.formReady}{" "}
                  <a href={messageURL} target="_blank" rel="noreferrer">
                    {l.continue}
                    <Arrow diagonal />
                  </a>
                </p>
              )}
            </div>
          </fieldset>
          <noscript>
            <p>
              {l.noscript} <a href={whatsappURL(lang, wa)}>{l.whatsapp}</a>
            </p>
          </noscript>
        </form>
      </div>
    </section>
  );
}
function Footer({ l, lang }) {
  return (
    <footer className="site-footer container">
      <div className="footer-top">
        <a href={routePath(lang)}>
          <Wordmark />
        </a>
        <p>{l.footerNote}</p>
        <a className="text-link" href="#top">
          {l.top}
          <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="footer-bottom">
        <span>{l.rights}</span>
        <span dir="ltr">Meta Ads · Google Ads · Growth</span>
        <div>
          <a href={routePath(lang, "services")}>{l.services}</a>
          <a href={routePath(lang, "service", "meta-ads")}>Meta Ads</a>
          <a href={routePath(lang, "service", "google-ads")}>Google Ads</a>
          <a href={routePath(lang, "service", "snapchat-ads")}>Snapchat Ads</a>
          {lang === "ar" && (
            <>
              <a href={routePath("ar", "city", "riyadh")}>تسويق في الرياض</a>
              <a href={routePath("ar", "city", "jeddah")}>تسويق في جدة</a>
              <a href={routePath("ar", "industry", "clinics")}>
                تسويق العيادات
              </a>
              <a href={routePath("ar", "industry", "salla-zid-stores")}>
                إعلانات متاجر سلة وزد
              </a>
              <a href={routePath("ar", "video")}>
                فيديوهات بالذكاء الاصطناعي وموشن
              </a>
            </>
          )}
          <a href={routePath(lang, "automation")}>
            {lang === "ar"
              ? "أتمتة التسويق بالذكاء الاصطناعي"
              : "AI marketing automation"}
          </a>
          <a href={routePath(lang, "about")}>
            {lang === "ar" ? "عن سيف" : "About"}
          </a>
          <a href={routePath("ar", "blog")} lang="ar">
            {blog.name}
          </a>
        </div>
      </div>
    </footer>
  );
}
function WorkPage({ c, l, lang }) {
  const copy = workPage[lang];
  const steps = ["g464", "g681", "g814"]
    .map((id) => c.results.items.find((item) => item.id === id))
    .filter(Boolean);
  return (
    <>
      <section className="service-hero container">
        <a className="text-link breadcrumb" href={routePath(lang)}>
          {l.home}
          <Arrow />
        </a>
        <div className="service-brand">
          <p className="eyebrow">{copy.eyebrow}</p>
        </div>
        <h1>{copy.h1}</h1>
        <div className="service-lead">
          <p>{copy.intro}</p>
          <Button href="#contact">{l.serviceCTA}</Button>
        </div>
      </section>
      <section className="work-page container">
        <article className="work-case" id="clinic-google">
          <p className="eyebrow">{copy.clinicEyebrow}</p>
          <h2>{copy.clinicTitle}</h2>
          <p>{copy.clinicIntro}</p>
          <div className="proof-gallery">
            {steps.map((item) => (
              <ProofFigure
                key={item.id}
                l={l}
                proof={{
                  src: item.src,
                  width: item.width,
                  height: item.height,
                  caption: [item.headline, item.period, item.spend]
                    .filter(Boolean)
                    .join(" · "),
                }}
              />
            ))}
          </div>
          {steps[2]?.note && <p className="case-fine">{steps[2].note}</p>}
          {copy.clinicArticle && (
            <a
              className="text-link"
              href={routePath(lang, "article", copy.clinicArticle)}
            >
              {copy.clinicRead}
              <Arrow diagonal />
            </a>
          )}
        </article>
        <h2 className="work-page-subtitle">{copy.casesTitle}</h2>
        {c.work.cases.map((item) => (
          <article className="work-case" key={item.id} id={item.id}>
            <p className="eyebrow">
              {item.category} · {item.industry}
            </p>
            <h3>{item.title || item.headline}</h3>
            <div className="dialog-result">
              <strong dir="ltr">{item.metric}</strong>
              <p>
                {item.metricLabel}
                <br />
                {item.secondaryMetric}
              </p>
            </div>
            <h4>{l.challengeTitle}</h4>
            <p>{item.challenge}</p>
            <h4>{l.contribution}</h4>
            <p>{item.solution}</p>
            <h4>{l.context}</h4>
            <p>{item.context}</p>
            {item.proofs?.length > 0 && (
              <div className="proof-gallery">
                {item.proofs.map((proof) => (
                  <ProofFigure key={proof.src} proof={proof} l={l} />
                ))}
              </div>
            )}
            <p className="case-fine">{item.disclaimer || item.finePrint}</p>
          </article>
        ))}
        <p className="fine-print">{l.evidence}</p>
      </section>
    </>
  );
}
function CityDetail({ copy, lang, l }) {
  return (
    <>
      <section className="service-hero container">
        <a className="text-link breadcrumb" href={routePath(lang)}>
          {l.home}
          <Arrow />
        </a>
        <div className="service-brand">
          <p className="eyebrow">{copy.eyebrow}</p>
        </div>
        <h1>{copy.h1}</h1>
        <p className="service-tagline">{copy.tagline}</p>
        <div className="service-lead">
          <p>{copy.intro}</p>
          <Button href="#contact">{l.serviceCTA}</Button>
        </div>
      </section>
      <ServiceLongform copy={copy} lang={lang} />
      <section className="related-service container">
        <p className="eyebrow">{l.related}</p>
        {platforms.map((item) => (
          <a key={item.slug} href={routePath(lang, "service", item.slug)}>
            {item.name}
            <Arrow diagonal />
          </a>
        ))}
      </section>
    </>
  );
}
function ServiceDetail({ platform: p, lang, l }) {
  return (
    <>
      <section className="service-hero container">
        <a className="text-link breadcrumb" href={routePath(lang)}>
          {l.home}
          <Arrow />
        </a>
        <div className="service-brand">
          <PlatformIcon slug={p.slug} />
          <p className="eyebrow">
            {p.name} · {l.serviceEyebrow}
          </p>
        </div>
        <h1>{servicePages[p.slug][lang].h1}</h1>
        <p className="service-tagline">{p[lang].headline}</p>
        <div className="service-lead">
          <p>{servicePages[p.slug][lang].intro}</p>
          <Button href="#contact">{l.serviceCTA}</Button>
        </div>
        <span className="service-watermark" aria-hidden="true">
          {p.name}
        </span>
      </section>
      <section className="service-scope section container">
        <div>
          <SectionLabel>{p.name}</SectionLabel>
          <h2>{l.deliverables}</h2>
        </div>
        <ol>
          {p[lang].items.map((item) => (
            <li key={item}>
              {item}
              <Arrow diagonal />
            </li>
          ))}
        </ol>
      </section>
      <section className="service-fit container section">
        <h2>{l.fit}</h2>
        <p>{p[lang].fit}</p>
      </section>
      <ServiceLongform copy={servicePages[p.slug][lang]} lang={lang} />
      <section className="related-service container">
        <p className="eyebrow">{l.related}</p>
        {platforms
          .filter((item) => item.slug !== p.slug)
          .map((item) => (
            <a key={item.slug} href={routePath(lang, "service", item.slug)}>
              {item.name}
              <Arrow diagonal />
            </a>
          ))}
        <a href={routePath(lang, "services")}>
          {lang === "ar" ? "كل الخدمات" : "All services"}
          <Arrow diagonal />
        </a>
      </section>
    </>
  );
}
function ArticleCard({ article, headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <li className="article-card">
      <p className="eyebrow">
        {categoryBySlug[article.category].name} · {article.readMinutes} دقائق
        قراءة
      </p>
      <Heading className="article-card-title">
        <a href={routePath("ar", "article", article.slug)}>{article.title}</a>
      </Heading>
      <p>{article.description}</p>
      <time dateTime={article.published}>{formatDate(article.published)}</time>
    </li>
  );
}
function CategoryNav({ current = "" }) {
  return (
    <nav className="category-nav" aria-label="تصنيفات المقالات">
      <a
        href={routePath("ar", "blog")}
        aria-current={!current ? "page" : undefined}
      >
        كل المقالات
      </a>
      {categories.map((c) => (
        <a
          key={c.slug}
          href={routePath("ar", "category", c.slug)}
          aria-current={current === c.slug ? "page" : undefined}
        >
          {c.name}
        </a>
      ))}
    </nav>
  );
}
function BlogIndex({ category = "" }) {
  const cat = categoryBySlug[category];
  const list = cat ? articles.filter((a) => a.category === category) : articles;
  return (
    <>
      <section className="service-hero blog-hero container">
        <nav className="article-breadcrumb" aria-label="مسار التنقل">
          <a href={routePath("ar")}>الرئيسية</a>
          <span aria-hidden="true">›</span>
          {cat ? (
            <a href={routePath("ar", "blog")}>{blog.name}</a>
          ) : (
            <span aria-current="page">{blog.name}</span>
          )}
          {cat && (
            <>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{cat.name}</span>
            </>
          )}
        </nav>
        <p className="eyebrow">{blog.name}</p>
        <h1>{cat ? cat.title : blog.title}</h1>
        <div className="service-lead">
          <p>{cat ? cat.intro : blog.description}</p>
        </div>
      </section>
      <section className="section container blog-list">
        <CategoryNav current={category} />
        <ul className="article-list">
          {list.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </ul>
      </section>
    </>
  );
}
// Related articles rotate through the category: each article links to the
// ones that follow it (wrapping around), so every article receives links from
// the articles before it instead of the newest few collecting all the links.
// The fourth card comes from another category on the same service.
function relatedArticles(article, count = 4) {
  const same = articles.filter((a) => a.category === article.category);
  const at = same.findIndex((a) => a.slug === article.slug);
  const picked = [];
  for (let i = 1; i < same.length && picked.length < count - 1; i++)
    picked.push(same[(at + i) % same.length]);
  const cross = articles.filter(
    (a) =>
      a.slug !== article.slug &&
      a.category !== article.category &&
      a.service === article.service,
  );
  const fill = cross.length
    ? cross
    : articles.filter((a) => a.category !== article.category);
  const index = articles.findIndex((a) => a.slug === article.slug);
  for (let i = 0; i < fill.length && picked.length < count; i++) {
    const next = fill[(index + i) % fill.length];
    if (!picked.includes(next)) picked.push(next);
  }
  return picked;
}
function Article({ article, html }) {
  const cat = categoryBySlug[article.category];
  return (
    <article className="article container">
      <nav className="article-breadcrumb" aria-label="مسار التنقل">
        <a href={routePath("ar")}>الرئيسية</a>
        <span aria-hidden="true">›</span>
        <a href={routePath("ar", "blog")}>{blog.name}</a>
        <span aria-hidden="true">›</span>
        <a href={routePath("ar", "category", cat.slug)}>{cat.name}</a>
      </nav>
      <header className="article-header">
        <h1>{article.title}</h1>
        <div className="article-byline">
          <img
            src={sitePath("brand/saif-portrait-current.webp")}
            width="48"
            height="60"
            alt="سيف الشرفا"
          />
          <p>
            <a href={routePath("ar", "about")}>{blog.author}</a>،{" "}
            {blog.authorRole}
            <br />
            <span>
              نُشر{" "}
              <time dateTime={article.published}>
                {formatDate(article.published)}
              </time>
              {article.updated && article.updated !== article.published && (
                <>
                  {" "}
                  · آخر تحديث{" "}
                  <time dateTime={article.updated}>
                    {formatDate(article.updated)}
                  </time>
                </>
              )}{" "}
              · {article.readMinutes} دقائق قراءة
            </span>
          </p>
        </div>
      </header>
      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <section className="article-related" aria-labelledby="related-title">
        <h2 id="related-title">مقالات ذات صلة</h2>
        <ul className="article-list">
          {relatedArticles(article).map((a) => (
            <ArticleCard key={a.slug} article={a} headingLevel="h3" />
          ))}
        </ul>
      </section>
    </article>
  );
}
function ArticleTeasers({ service = "", title, lang }) {
  if (lang !== "ar") return null;
  const list = (
    service ? articles.filter((a) => a.service === service) : articles
  ).slice(0, 3);
  if (!list.length) return null;
  return (
    <section className="article-teasers section container">
      <div className="section-heading">
        <h2>{title}</h2>
        <a className="text-link" href={routePath("ar", "blog")}>
          كل مقالات {blog.name}
          <Arrow />
        </a>
      </div>
      <ul className="article-list">
        {list.map((a) => (
          <ArticleCard key={a.slug} article={a} headingLevel="h3" />
        ))}
      </ul>
    </section>
  );
}
export default function Portfolio({
  lang = "ar",
  page = "home",
  serviceSlug = "",
  articleHtml = "",
}) {
  const c = content[lang],
    l = labels[lang];
  const platform = platforms.find((item) => item.slug === serviceSlug);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("reveal-ready");
        observer.observe(el);
      }
    });
    return () => {
      observer.disconnect();
      document
        .querySelectorAll(".reveal-ready")
        .forEach((el) => el.classList.remove("reveal-ready"));
    };
  }, []);
  const article =
    page === "article" ? articles.find((a) => a.slug === serviceSlug) : null;
  const from = pageSource(
    lang,
    page,
    page === "service" ? platform?.name || "" : "",
  );
  const wa = {
    from,
    body:
      page === "service" && platform
        ? lang === "ar"
          ? `أبغى أعرف أكثر عن إدارة حملات ${platform.name}.`
          : `I'd like to know more about your ${platform.name} management.`
        : "",
  };
  const missing =
    page === "notfound" ||
    (page === "service" && !platform) ||
    (page === "city" && !cityPages[serviceSlug]?.[lang]) ||
    (page === "industry" && !industryPages[serviceSlug]?.[lang]) ||
    (page === "article" && !article) ||
    (page === "video" && lang !== "ar") ||
    (page === "category" && !categoryBySlug[serviceSlug]);
  return (
    <div
      className="editorial-site"
      id="top"
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <a className="skip-link" href="#main-content">
        {l.skip}
      </a>
      <Header {...{ lang, page, serviceSlug, l }} />
      <main id="main-content" tabIndex="-1">
        {page === "home" ? (
          <>
            <Hero {...{ c, l, lang }} />
            <ProofStrip c={c} />
            <Results c={c} />
            <Work {...{ c, l }} />
            <Measurement {...{ c, l }} />
            <Services {...{ c, l, lang }} />
            <Process {...{ c, l }} />
            <About {...{ c, l, lang }} />
            <ArticleTeasers
              lang={lang}
              title={"أحدث المقالات من " + blog.name}
            />
          </>
        ) : page === "about" ? (
          <>
            <About {...{ c, l, lang }} asPage />
            <AboutDetails lang={lang} />
            <ProofStrip c={c} />
            <Process {...{ c, l }} />
            <ArticleTeasers
              lang={lang}
              title={"مقالات كتبتها في " + blog.name}
            />
          </>
        ) : page === "blog" ? (
          <BlogIndex />
        ) : page === "category" && categoryBySlug[serviceSlug] ? (
          <BlogIndex category={serviceSlug} />
        ) : page === "article" && article ? (
          <Article article={article} html={articleHtml} />
        ) : page === "automation" ? (
          <AutomationPage lang={lang} />
        ) : page === "video" && lang === "ar" ? (
          <VideoServicePage />
        ) : page === "services" ? (
          <>
            <Services {...{ c, l, lang }} directory />
            <ServiceLongform copy={servicePages.hub[lang]} lang={lang} />
            <ArticleTeasers lang={lang} title={"أحدث الأدلة من " + blog.name} />
          </>
        ) : page === "work" ? (
          <WorkPage {...{ c, l, lang }} />
        ) : page === "city" && !missing ? (
          <CityDetail copy={cityPages[serviceSlug][lang]} lang={lang} l={l} />
        ) : page === "industry" && !missing ? (
          <CityDetail
            copy={industryPages[serviceSlug][lang]}
            lang={lang}
            l={l}
          />
        ) : !missing ? (
          <>
            <ServiceDetail {...{ platform, lang, l }} />
            <ArticleTeasers
              lang={lang}
              service={platform.slug}
              title={"أدلة ومقالات عن " + platform.name}
            />
          </>
        ) : (
          <section className="container section notfound">
            <h1>{l.notfound}</h1>
            <Button href={routePath(lang)}>{l.home}</Button>
          </section>
        )}
        {page !== "automation" && page !== "video" && (
          <Consultation lang={lang} from={from} />
        )}
        <Contact {...{ c, l, lang, serviceSlug, wa }} />
      </main>
      <Footer {...{ l, lang }} />
      <a
        className="floating-whatsapp"
        href={whatsappURL(lang, wa)}
        aria-label={l.whatsapp}
        target="_blank"
        rel="noreferrer"
        onClick={() => track("click_whatsapp_cta", "floating")}
      >
        <WhatsApp />
      </a>
    </div>
  );
}
