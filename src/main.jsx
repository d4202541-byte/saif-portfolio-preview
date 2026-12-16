import React from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./editorial/style.css";
import "./editorial/font-faces.css";

import { resolveRoute } from "./paths";

const route = resolveRoute(window.location.pathname);
const { lang } = route;
document.documentElement.lang = lang;
document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
const root = document.getElementById("root");
// Article bodies are server-rendered only; reuse the rendered HTML.
route.articleHtml = root.querySelector(".article-content")?.innerHTML || "";
const missing =
  route.page === "notfound" ||
  (route.page === "service" &&
    !["meta-ads", "google-ads", "snapchat-ads"].includes(route.serviceSlug)) ||
  (route.page === "article" && !route.articleHtml);
if (root.childElementCount && !missing) hydrateRoot(root, <App {...route} />);
else createRoot(root).render(<App {...route} />);

// Pinterest examples in articles use the official embed widget, so images
// stay on Pinterest with their owners' credit.
if (route.articleHtml.includes("data-pin-do")) {
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://assets.pinterest.com/js/pinit.js";
  document.body.appendChild(s);
}
