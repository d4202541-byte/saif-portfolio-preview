import { useState } from "react";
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

// The page loads only a poster per video. YouTube's player is added when the
// visitor presses play, so the page stays light and the video streams.
// Only YouTube's own embed options trim the player (no control bar, no
// captions or annotations, related videos from this channel only); nothing
// covers or hides YouTube's own branding, which its terms forbid.
const ytSrc = (id) =>
  "https://www.youtube-nocookie.com/embed/" +
  id +
  "?autoplay=1&controls=0&rel=0&playsinline=1&modestbranding=1" +
  "&iv_load_policy=3&cc_load_policy=0&fs=0&disablekb=1";

function Clip({ item, wide = false }) {
  const [playing, setPlaying] = useState(false);
  const start = () => {
    setPlaying(true);
    track("play_service_video", "video-" + item.file);
  };
  return (
    <figure className={"vid-clip" + (wide ? " is-wide" : "")}>
      <div className="vid-frame">
        {playing ? (
          <iframe
            src={ytSrc(item.youtube)}
            title={item.title}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            className="vid-play"
            onClick={start}
            aria-label={"تشغيل: " + item.title}
          >
            <img
              src={mediaURL(item.file + ".jpg")}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </button>
        )}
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
  return (
    <div className="vid-page" dir="rtl">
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
