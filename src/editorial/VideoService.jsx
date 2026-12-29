import { useEffect, useRef } from "react";
import { mediaURL, videoPage } from "./video-content.js";
import { pageSource, whatsappURL } from "./whatsapp.js";
import "./video-service.css";

function track(name, source) {
  (window.dataLayer = window.dataLayer || []).push({
    event: name,
    event_source: source,
  });
}

const t = videoPage;
const waHref = () =>
  whatsappURL("ar", {
    keyword: t.keyword,
    body: t.waBody,
    from: pageSource("ar", "video"),
  });

function Clip({ item, wide = false }) {
  return (
    <figure className={"vid-clip" + (wide ? " is-wide" : "")}>
      <div className="vid-frame">
        <video
          controls
          playsInline
          preload="none"
          poster={mediaURL(item.file + ".jpg")}
          aria-label={item.title}
          onPlay={() => track("play_service_video", "video-" + item.file)}
        >
          <source src={mediaURL(item.file + ".mp4")} type="video/mp4" />
        </video>
      </div>
      <figcaption>
        <span className="vid-meta">{item.meta}</span>
        <strong>{item.title}</strong>
        <p>{item.story}</p>
      </figcaption>
    </figure>
  );
}

export function VideoServicePage() {
  const root = useRef(null);
  // One video plays at a time.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onPlay = (e) =>
      el.querySelectorAll("video").forEach((v) => {
        if (v !== e.target) v.pause();
      });
    el.addEventListener("play", onPlay, true);
    return () => el.removeEventListener("play", onPlay, true);
  }, []);
  return (
    <div className="vid-page" dir="rtl" ref={root}>
      <section className="vid-hero">
        <div className="vid-wrap vid-hero-grid">
          <div className="vid-hero-copy">
            <p className="vid-eyebrow">{t.eyebrow}</p>
            <h1>{t.h1}</h1>
            <p className="vid-lead">{t.lead}</p>
            <div className="vid-actions">
              <a
                className="vid-btn"
                href={waHref()}
                target="_blank"
                rel="noreferrer"
                onClick={() => track("click_whatsapp_cta", "video-hero")}
              >
                {t.cta}
              </a>
              <a className="vid-btn is-ghost" href="#work">
                {t.ctaSecondary}
              </a>
            </div>
            <dl className="vid-stats">
              {t.stats.map(([a, b]) => (
                <div key={a}>
                  <dt>{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Clip item={t.featured} />
        </div>
      </section>

      <div id="work">
        {t.groups.map((g) => (
          <section className="vid-group" id={g.id} key={g.id}>
            <div className="vid-wrap">
              <header className="vid-group-head">
                <p className="vid-kicker">{g.kicker}</p>
                <h2>{g.title}</h2>
                <p>{g.text}</p>
              </header>
              <div className="vid-grid">
                {g.items.map((item) => (
                  <Clip item={item} key={item.file} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="vid-band">
        <div className="vid-wrap">
          <h2>{t.stepsTitle}</h2>
          <ol className="vid-steps">
            {t.steps.map(([title, text], i) => (
              <li key={title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="vid-deliver">
            <h2>{t.deliverTitle}</h2>
            <ul>
              {t.deliver.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="vid-faq">
        <div className="vid-wrap">
          <h2>{t.faqTitle}</h2>
          {t.faqs.map(([q, a]) => (
            <div className="vid-qa" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="vid-final">
        <div className="vid-wrap">
          <h2>{t.finalTitle}</h2>
          <p>{t.finalText}</p>
          <a
            className="vid-btn"
            href={waHref()}
            target="_blank"
            rel="noreferrer"
            onClick={() => track("click_whatsapp_cta", "video-final")}
          >
            {t.cta}
          </a>
        </div>
      </section>
    </div>
  );
}
