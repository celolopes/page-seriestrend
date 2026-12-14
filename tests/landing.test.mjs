// Run with node --test tests/landing.test.mjs against a local Next server.
import assert from "node:assert/strict";
import test from "node:test";

const host = `http://127.0.0.1:${process.env.PORT || 3000}`;
const site = "https://page-seriestrend.vercel.app";

for (const [prefix, lang] of [["", "pt-BR"], ["/en", "en"], ["/es", "es"], ["/zh", "zh-Hant"]]) {
  test(`Landing page in ${lang}`, async () => {
    const response = await fetch(host + prefix);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(`lang="${lang}"`));
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert.match(html, /<button [^>]*aria-controls="app-tour"/);
    assert.match(html, /<dialog [^>]*id="app-tour"/);
    const locale = prefix.slice(1) || "pt";
    const tabs = [...html.matchAll(/<img [^>]*data-screen="([^"]+)"[^>]*src="([^"]+)"/g)];
    assert.deepEqual(tabs.map(([, name]) => name), ["home", "busca", "rank", "wide"]);
    for (const [, screen, src] of tabs) {
      assert.equal(src, `/images/landing/${locale}-${screen}.webp`);
    }
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).href, new URL(prefix, site).href);
    assert.ok(html.includes(`property="og:image" content="${site}/images/landing/share.jpg"`));
    assert.match(html, /href="https:\/\/apps\.apple\.com\/[^"]*id6746804882"/);
    assert.match(html, /href="https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.celolopes\.seriestrend"/);

    for (const path of ["/terms", "/privacy-policy", prefix ? "/contact" : "/contato"]) {
      assert.ok(html.includes(`href="${prefix}${path}"`), path);
    }
    for (const [, id] of html.matchAll(/href="#([^"]*)"/g)) {
      assert.ok(id && html.includes(`id="${id}"`), `Broken anchor #${id}`);
    }
    const images = new Set([`/images/landing/${locale}-op.webp`, `/images/landing/${locale}-grade.webp`]);
    for (const [, src] of html.matchAll(/<img [^>]*src="(\/images\/landing\/[^"]+)"/g)) {
      images.add(src);
    }
    for (const src of images) {
      const image = await fetch(host + src, { method: "HEAD" });
      assert.equal(image.status, 200, src);
      assert.match(image.headers.get("content-type"), /^image\//, src);
    }
  });
}
