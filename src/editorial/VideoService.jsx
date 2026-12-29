import { useEffect, useRef, useState } from "react";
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

// Download protection (code only, no watermark): the page HTML carries no
// video URL; the file is fetched on first play and handed to the player as a
// blob: URL, so "open/save video" and copy-link don't lead to the file. The
// browser's download button, picture-in-picture, casting, right-click and
// dragging are switched off. No protection is 100%, but casual saving is gone.
const blobs = new Map();
async function loadBlob(file) {
  if (!blobs.has(file))
    blobs.set(
      file,
      fetch(mediaURL(file + ".mp4"), { credentials: "same-origin" })
        .then((r) => {
          if (!r.ok) throw new Error("video " + r.status);
          return r.blob();
        })
        .then((b) => URL.createObjectURL(b))
        .catch((e) => {
          blobs.delete(file);
          throw e;
        }),
    );
  return blobs.get(file);
}
const block = (e) => e.preventDefault();

function Clip({ item, wide = false }) {
  const video = useRef(null);
  const [state, setState] = useState("idle");
  const start = async () => {
    if (state === "loading") return;
    setState("loading");
    try {
      const url = await loadBlob(item.file);
      const v = video.current;
      if (!v) return;
      if (v.src !== url) v.src = url;
      setState("ready");
      track("play_service_video", "video-" + item.file);
      await v.play().catch(() => {});
    } catch {
      setState("error");
    }
  };
  return (
    <figure className={"vid-clip" + (wide ? " is-wide" : "")}>
      <div
        className={"vid-frame is-" + state}
        onContextMenu={block}
        onDragStart={block}
      >
        <video
          ref={video}
          controls={state === "ready"}
          playsInline
          preload="none"
          poster={mediaURL(item.file + ".jpg")}
          aria-label={item.title}
          controlsList="nodownload noremoteplayback noplaybackrate"
          disablePictureInPicture
          disableRemotePlayback
          onContextMenu={block}
        />
        {state !== "ready" && (
          <button
            type="button"
            className="vid-play"
            onClick={start}
            aria-label={"تشغيل: " + item.title}
          >
            {state === "loading" ? (
              <span className="vid-spinner" aria-hidden="true" />
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            )}
            {state === "error" && <em>تعذّر التشغيل، حاول مرة ثانية</em>}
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
