// Sends every URL in dist/sitemap.xml to IndexNow (Bing, Yandex, Naver, Seznam)
// after a deploy, so new and updated pages reach Bing (and ChatGPT search) fast.
import { readFile } from "node:fs/promises";

const KEY = "07d4bd14832b9fb2f165dc8ce0c6af97";
const HOST = "saif-growth.com";

const xml = await readFile(
  new URL("../dist/sitemap.xml", import.meta.url),
  "utf8",
);
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => new URL(u).hostname === HOST);

if (!urlList.length) {
  console.log("IndexNow: no URLs found in sitemap");
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urlList.slice(0, 10000),
  }),
});
console.log(`IndexNow: sent ${urlList.length} URLs, status ${res.status}`);
