// Writes the finished HTML, robots.txt and sitemap into dist/, so
// search engines and link previews see the content without running JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const { renderApp, renderHead, SITE_URL } = await import(
  "../dist-ssr/entry-server.js"
);

const fill = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`index.html lacks ${pattern}`);
  return html.replace(pattern, () => value);
};

let html = readFileSync("dist/index.html", "utf8");
html = fill(html, /<!--head-->[\s\S]*<!--\/head-->/, renderHead());
html = fill(html, /<div id="root"><\/div>/, `<div id="root">${renderApp()}</div>`);
writeFileSync("dist/index.html", html);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_URL}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`
);
rmSync("dist-ssr", { recursive: true });
