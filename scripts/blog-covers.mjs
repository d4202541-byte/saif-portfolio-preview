import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { articles, categoryBySlug } from "../src/editorial/articles.meta.js";
import { renderEditorialCover } from "./blog-cover-design.mjs";

// Self-contained covers: no preview server, remote fonts, or image tools needed.
// node scripts/blog-covers.mjs <slug> [<slug> ...]
// --check verifies selected assets; --force explicitly replaces existing ones.
// Without slugs, only missing cover/share-image pairs are generated.
const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
for (const flag of flags)
  if (!["--check", "--force"].includes(flag))
    throw new Error(`Unknown option: ${flag}`);
const slugs = args.filter((arg) => !arg.startsWith("--"));
for (const slug of slugs)
  if (!articles.some((article) => article.slug === slug))
    throw new Error(`Unknown article: ${slug}`);
const selected = articles.filter(
  (article) => !slugs.length || slugs.includes(article.slug),
);
const assets = (slug) => ({
  webp: path.resolve("public-editorial/blog/covers", `${slug}.webp`),
  jpeg: path.resolve("public-editorial/blog/og", `${slug}.jpg`),
});
const exists = (slug) =>
  Object.values(assets(slug)).every((file) => fs.existsSync(file));

if (flags.has("--check")) {
  const missing = selected.filter((article) => !exists(article.slug));
  if (missing.length)
    throw new Error(
      `Missing cover or share image: ${missing.map((article) => article.slug).join(", ")}`,
    );
  console.log(`Verified ${selected.length} cover/share-image pairs.`);
} else {
  const pending = selected.filter(
    (article) => flags.has("--force") || !exists(article.slug),
  );
  if (!pending.length) {
    console.log(
      "All selected cover/share-image pairs already exist; nothing changed.",
    );
  } else {
    const escape = (value) =>
      String(value).replace(
        /[&<>"']/g,
        (char) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[char],
      );
    const faces = fs
      .readFileSync("src/editorial/font-faces.css", "utf8")
      .replace(
        /url\(\/fonts\/([^)]+)\)/g,
        (_, file) =>
          `url(data:font/woff2;base64,${fs.readFileSync(path.resolve("public-editorial/fonts", file)).toString("base64")})`,
      );
    const logo = fs
      .readFileSync("public-editorial/brand/logo-integrated.svg")
      .toString("base64");
    const accent = {
      "meta-ads": "#1f4fd1",
      "google-ads": "#1a7f45",
      tracking: "#b5651d",
      strategy: "#101010",
    };
    const browser = await chromium.launch(
      process.env.CHROME_PATH
        ? { executablePath: process.env.CHROME_PATH }
        : process.platform === "win32"
          ? { channel: "msedge" }
          : {},
    );
    try {
      const context = await browser.newContext({
        viewport: { width: 1200, height: 630 },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      const encode = (dataURL) =>
        page.evaluate(async (source) => {
          const image = new Image();
          image.src = source;
          await image.decode();
          if (image.naturalWidth !== 1200 || image.naturalHeight !== 630)
            throw new Error("Cover must be 1200x630 pixels.");
          const canvas = document.createElement("canvas");
          canvas.width = 1200;
          canvas.height = 630;
          canvas.getContext("2d").drawImage(image, 0, 0);
          return {
            webp: canvas.toDataURL("image/webp", 0.86).split(",")[1],
            jpeg: canvas.toDataURL("image/jpeg", 0.9).split(",")[1],
          };
        }, dataURL);
      for (const article of pending) {
        const output = assets(article.slug);
        // Recover a missing format from the existing artwork, without redesigning it.
        if (
          !flags.has("--force") &&
          Object.values(output).some((file) => fs.existsSync(file))
        ) {
          const sourceFormat = fs.existsSync(output.webp) ? "webp" : "jpeg";
          const missingFormat = sourceFormat === "webp" ? "jpeg" : "webp";
          const source = fs
            .readFileSync(output[sourceFormat])
            .toString("base64");
          const encoded = await encode(
            `data:image/${sourceFormat};base64,${source}`,
          );
          fs.mkdirSync(path.dirname(output[missingFormat]), {
            recursive: true,
          });
          fs.writeFileSync(
            output[missingFormat],
            Buffer.from(encoded[missingFormat], "base64"),
          );
          console.log(
            `Restored ${article.slug}: ${missingFormat} from existing artwork.`,
          );
          continue;
        }
        const stat = article.coverStat
          ? `<div class="s"><b>${escape(article.coverStat.value)}</b><span>${escape(article.coverStat.label)}</span></div>`
          : "";
        const title = escape(article.coverTitle || article.title).replace(
          /\n/g,
          "<br>",
        );
        const legacyHTML = `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
${faces}
*{box-sizing:border-box}
body{margin:0;width:1200px;height:630px;background:#f7f5f0;font-family:'IBM Plex Sans Arabic',sans-serif;color:#101010;position:relative;overflow:hidden}
.k{position:absolute;top:64px;right:80px;font-size:26px;color:#5e5c58;font-weight:600}
h1{position:absolute;right:80px;left:80px;top:150px;font-size:${article.coverTitle ? 88 : 66}px;line-height:1.3;font-weight:600;margin:0;overflow-wrap:break-word}
.f{position:absolute;bottom:56px;right:80px;left:80px;display:flex;justify-content:space-between;align-items:center;border-top:2px solid #101010;padding-top:28px;font-size:26px}
.f img{height:44px}
.bar{position:absolute;top:0;left:0;width:22px;height:630px;background:${accent[article.category]}}
.s{position:absolute;left:80px;top:150px;width:386px;border:2px solid #101010;padding:26px 28px;background:#fffdf8}
.s b{display:block;font-size:64px;line-height:1.1;font-weight:700;direction:ltr;text-align:right;unicode-bidi:plaintext}
.s span{display:block;margin-top:12px;font-size:24px;color:#5e5c58}
body.has-s h1{left:500px;font-size:56px}
</style></head><body class="${stat ? "has-s" : ""}"><div class="bar"></div>${stat}<div class="k">مختبر النمو · ${escape(categoryBySlug[article.category].name)}</div><h1>${title}</h1><div class="f"><span>بقلم سيف الشرفا</span><img src="data:image/svg+xml;base64,${logo}"></div></body></html>`;
        await page.setContent(
          article.coverStyle === "editorial-v2"
            ? renderEditorialCover({
                article,
                category: categoryBySlug[article.category].name,
                faces,
                logo,
              })
            : legacyHTML,
        );
        await page.evaluate(() => document.fonts.ready);
        const fits = await page.evaluate(() => {
          const heading = document.querySelector("h1");
          const limit = document.querySelector(".support") ? 380 : 470;
          let size = parseFloat(getComputedStyle(heading).fontSize);
          while (heading.getBoundingClientRect().bottom > limit && size > 36) {
            size -= 2;
            heading.style.fontSize = `${size}px`;
          }
          return (
            heading.getBoundingClientRect().bottom <= limit &&
            heading.scrollWidth <= heading.clientWidth &&
            (!document.querySelector(".support") ||
              document.querySelector(".support").getBoundingClientRect()
                .bottom <= 480)
          );
        });
        if (!fits)
          throw new Error(`Cover heading does not fit: ${article.slug}`);
        const png = await page.screenshot({ type: "png" });
        const encoded = await encode(
          `data:image/png;base64,${png.toString("base64")}`,
        );
        for (const format of ["webp", "jpeg"]) {
          // Preserve an existing half of a pair unless replacement was requested.
          if (!flags.has("--force") && fs.existsSync(output[format])) continue;
          fs.mkdirSync(path.dirname(output[format]), { recursive: true });
          fs.writeFileSync(
            output[format],
            Buffer.from(encoded[format], "base64"),
          );
        }
        console.log(
          `Generated ${article.slug}: WebP cover + JPEG share image (1200x630).`,
        );
      }
    } finally {
      await browser.close();
    }
  }
}
