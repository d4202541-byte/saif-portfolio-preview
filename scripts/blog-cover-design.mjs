// Editable design system for article covers. Colors vary; typography and branding stay fixed.
export const coverThemes = {
  ink: {
    background: "#101010",
    text: "#fffdf8",
    accent: "#90adff",
    muted: "#b2b6bf",
    border: "#41434a",
    panel: "#1b2d5a",
    icon: "#90adff",
    invertLogo: true,
  },
  cobalt: {
    background: "#1f4fd1",
    text: "#fffdf8",
    accent: "#ffe2a2",
    muted: "#e0e7fc",
    border: "#7394ee",
    panel: "#f7f5f0",
    icon: "#1f4fd1",
    invertLogo: true,
  },
  paper: {
    background: "#f7f5f0",
    text: "#101010",
    accent: "#1f4fd1",
    muted: "#5d626a",
    border: "#c8c8c3",
    panel: "#1f4fd1",
    icon: "#fffdf8",
    invertLogo: false,
  },
  sand: {
    background: "#f3dfc8",
    text: "#2c201a",
    accent: "#874013",
    muted: "#665146",
    border: "#c5a88c",
    panel: "#a64c26",
    icon: "#fff8eb",
    invertLogo: false,
  },
};

const icons = {
  device: `<rect x="77" y="29" width="110" height="205" rx="18"/><path d="M107 48h49M96 192h72M113 216h37M200 94h24v48h-24m12-48V81m0 61v20M96 77h71v87H96V77Z"/>`,
  experiment: `<rect x="28" y="42" width="91" height="128" rx="9"/><rect x="145" y="95" width="91" height="128" rx="9"/><path d="M47 133h51M164 185h51M133 49h43v25m0 0-12-12m12 12 12-12M132 215H92v-23m0 0-12 12m12-12 12 12"/><text x="73" y="105" text-anchor="middle" fill="currentColor" stroke="none" font-size="40" font-weight="600">A</text><text x="190" y="159" text-anchor="middle" fill="currentColor" stroke="none" font-size="40" font-weight="600">B</text>`,
  wallet: `<path d="M49 102V84c0-10 8-18 18-18h132v36M49 102h157v111H67c-10 0-18-8-18-18v-93Z"/><path d="M172 136h42v43h-42c-11 0-20-10-20-21s9-22 20-22Z"/><circle cx="176" cy="157" r="4" fill="currentColor" stroke="none"/><circle cx="103" cy="67" r="23" fill="var(--panel)"/><path d="m93 67 7 7 13-14M228 75V46m0 0-13 13m13-13 13 13M80 179h37"/>`,
  basket: `<path d="m54 100 26 106h123l22-106H54ZM87 100l28-48m77 48-28-48M42 100h194M101 128v48m39-48v48m39-48v48"/><circle cx="110" cy="62" r="5" fill="currentColor" stroke="none"/><circle cx="168" cy="62" r="5" fill="currentColor" stroke="none"/>`,
  message: `<path d="M50 63h164v118h-83l-42 34v-34H50V63ZM79 99h106M79 128h74"/><path d="M174 205h45v-40m0 0-15 15m15-15 15 15"/>`,
  clock: `<circle cx="130" cy="132" r="77"/><path d="M130 86v49l33 22M81 51l-21 19m137-19 21 19M98 231h63M130 41v-12M104 29h52"/><circle cx="130" cy="134" r="5" fill="currentColor" stroke="none"/>`,
  page: `<path d="M62 40h121l25 25v159H62V40ZM183 40v25h25M84 82h75M84 110h41M84 139h41M84 168h35"/><path d="m150 128 68 43-35 6-16 31-17-80Z" fill="var(--panel)"/>`,
  sofa: `<path d="M61 131V82c0-12 9-21 21-21h99c12 0 21 9 21 21v49M132 63v69M48 125h37v47h94v-47h37v84H48v-84ZM62 209v18m141-18v18M86 148h92"/>`,
  gift: `<path d="M51 99h161v43H51V99ZM63 142v77h137v-77M130 101v118"/><path d="M130 99c-48 2-60-19-48-34 14-18 40 4 48 34Zm0 0c48 2 60-19 48-34-14-18-40 4-48 34Z"/>`,
  shirt: `<path d="m96 49-48 31-24 48 37 23 16-21v90h111v-90l16 21 37-23-24-48-48-31c-6 30-62 30-73 0Z"/><path d="M96 49c9 46 62 46 73 0M105 116h53"/>`,
  coffee: `<path d="M57 112h126v68c0 29-26 44-63 44s-63-15-63-44v-68ZM183 129h13c33 0 34 46 0 46h-13M47 231h159M85 87c-17-21 17-27 0-50m36 50c-17-21 17-27 0-50m36 50c-17-21 17-27 0-50"/>`,
};

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );

export function renderEditorialCover({ article, category, faces, logo }) {
  const theme = coverThemes[article.coverTheme || "ink"];
  if (!theme) throw new Error(`Unknown cover theme: ${article.coverTheme}`);
  const icon = icons[article.coverIcon || "page"];
  if (!icon) throw new Error(`Unknown cover icon: ${article.coverIcon}`);
  const lines = (article.coverTitle || article.title).split("\n");
  const heading = lines
    .map(
      (line, index) =>
        `<span${index ? ' class="accent"' : ""}>${escape(line)}</span>`,
    )
    .join("");
  const subtitle = escape(
    article.coverSubtitle || "خطوات عملية لقرار إعلاني أوضح",
  );
  return `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
${faces}
*{box-sizing:border-box}
body{--panel:${theme.panel};margin:0;width:1200px;height:630px;background:${theme.background};color:${theme.text};font-family:'IBM Plex Sans Arabic',sans-serif;position:relative;overflow:hidden}
.masthead{position:absolute;top:48px;right:64px;left:64px;display:flex;align-items:center;justify-content:space-between}
.publication{font-size:27px;font-weight:600;display:flex;align-items:center;gap:12px}
.publication:before{content:'';width:8px;height:23px;background:${theme.accent}}
.category{font-size:20px;color:${theme.muted};border:1px solid ${theme.border};border-radius:30px;padding:8px 17px 10px}
h1{position:absolute;right:64px;top:178px;width:690px;font-size:77px;line-height:1.22;font-weight:600;letter-spacing:-1px;margin:0;overflow-wrap:break-word}
h1 span{display:block}.accent{color:${theme.accent}}
.support{position:absolute;right:68px;top:408px;width:680px;margin:0;font-size:24px;line-height:1.45;color:${theme.muted}}
.visual{position:absolute;left:64px;top:155px;width:302px;height:324px;background:${theme.panel};color:${theme.icon};border-radius:${article.coverTheme === "ink" ? "90px 24px 24px 24px" : "24px"};display:grid;place-items:center}
.visual svg{width:264px;height:264px}
.footer{position:absolute;right:64px;left:64px;bottom:39px;padding-top:20px;border-top:1px solid ${theme.border};display:flex;align-items:center;justify-content:space-between}
.footer img{height:32px;max-width:260px;${theme.invertLogo ? "filter:invert(1)" : ""}}
.footer span{font-size:20px;color:${theme.muted}}
</style></head><body><header class="masthead"><div class="publication">مختبر النمو</div><div class="category">${escape(category)} · السعودية</div></header><h1>${heading}</h1><p class="support">${subtitle}</p><div class="visual"><svg viewBox="0 0 264 264" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg></div><footer class="footer"><span>بقلم سيف الشرفا · إعلانات ونمو</span><img src="data:image/svg+xml;base64,${logo}" alt="سيف الشرفا"></footer></body></html>`;
}
